import { onDestroy, untrack } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import type { ChartContext } from './context.svelte';
import { computePieSlices, hitTestPie } from './engine/arc';
import { evalCurveAtX } from './engine/curve';
import { findNearestSeries, hitTestCartesian } from './engine/hit-test';
import { computeXPositions, resolveDomain, valueToFraction } from './engine/scale';
import { computeStacks } from './engine/stack';
import { easeCubicOut, lerp, lerpNullable, planDataTransition } from './engine/tween';
import type { ChartCanvasProps, ChartSeriesType, ChartX } from './types';

type Frame = {
    domain: readonly [number, number];
    values: Map<string, (number | null)[]>;
};

type Options = Pick<ChartCanvasProps, 'series' | 'orientation' | 'domain'>;

export class CanvasState {
    readonly id = Symbol('chart-canvas');
    crosshairEl = $state.raw<HTMLElement>();
    tooltipEl = $state.raw<HTMLElement>();
    markerEls = new SvelteMap<string, HTMLElement>();
    #layers = $state(0);

    registerInteraction() {
        untrack(() => {
            this.#layers++;
        });

        onDestroy(() => {
            this.#layers--;
        });
    }

    isInteractive(defaults: boolean) {
        const automatic = defaults || this.chart.selectable || this.#layers > 0;

        return this.chart.count > 0 && (this.chart.interactive ?? automatic);
    }

    readonly chart!: ChartContext;
    #options!: () => Options;
    #keys = $derived(this.#options().series);
    #bounds = $derived(this.#options().domain);
    orientation = $derived(this.#options().orientation ?? 'vertical');
    horizontal = $derived(this.orientation === 'horizontal');
    duration = $state(240);
    reduced = $derived(this.duration === 0);
    tickCount = $state<number>();
    pieInner = $state(0);
    pieKey = $state<string>();
    fadeKey = $state(0);

    series = $derived(
        this.chart.visibleSeries.filter((entry) => {
            return !this.#keys || this.#keys.includes(entry.key);
        })
    );

    #types = $derived(
        new Set(
            this.series.map((entry) => {
                return entry.type;
            })
        )
    );
    isPie = $derived(this.#types.has('pie'));
    hasBars = $derived(this.#types.has('bar'));
    hasLines = $derived(this.#types.has('line'));
    hasAreas = $derived(this.#types.has('area'));
    hasStacks = $derived(
        this.series.some((entry) => {
            return Boolean(entry.stack);
        })
    );
    xMode = $derived(this.hasBars ? ('band' as const) : ('point' as const));
    xPositions = $derived(computeXPositions(this.chart.count, this.xMode));
    stacks = $derived(computeStacks(this.series, this.chart.count));
    domain = $derived(
        resolveDomain(this.stacks.extent, this.#bounds, this.hasBars || this.hasStacks, 4)
    );
    yTicks = $derived(this.ticks(this.tickCount));

    ticks(count?: number) {
        if (count == null) {
            return this.domain.ticks;
        }

        const { min, max } = this.domain;

        return resolveDomain([min, max], [min, max], false, count).ticks;
    }

    #target = $derived.by((): Frame => {
        const values: Frame['values'] = new Map();

        for (const entry of this.series) {
            values.set(entry.key, entry.values);
        }

        return { domain: [this.domain.min, this.domain.max], values };
    });

    #previous: readonly ChartX[] = [];
    #frame = $state.raw<Frame>();
    #tween?: { start: number; from: Frame; to: Frame };
    displayDomain = $derived(this.#frame?.domain ?? this.#target.domain);
    displayValues = $derived(this.#frame?.values ?? this.#target.values);
    displayedSeries = $derived(
        this.series.map((entry) => {
            return { ...entry, values: this.displayValues.get(entry.key) ?? entry.values };
        })
    );
    displayStacks = $derived(
        this.#frame ? computeStacks(this.displayedSeries, this.chart.count) : this.stacks
    );

    constructor(chart: ChartContext, options: () => Options) {
        this.chart = chart;
        this.#options = options;
    }

    trackData(wake: () => void) {
        let previous: Frame | undefined;

        $effect.pre(() => {
            const next = this.#target;
            const keys = this.chart.xValues;
            const reduced = this.reduced;

            untrack(() => {
                const mode = planDataTransition(
                    this.#previous,
                    keys,
                    next.values.size * keys.length,
                    reduced
                );
                const from = this.#frame ?? previous;
                this.#frame = undefined;
                this.#tween = undefined;

                if (mode === 'morph' && from) {
                    const rows = new Map(
                        this.#previous.map((x, i) => {
                            return [x.valueOf(), i];
                        })
                    );
                    const values: Frame['values'] = new Map();

                    for (const [key, target] of next.values) {
                        const old = from.values.get(key);
                        values.set(
                            key,
                            keys.map((x, index) => {
                                const prior = rows.get(x.valueOf());

                                return old && prior != null ? old[prior] : target[index];
                            })
                        );
                    }

                    this.#frame = { domain: from.domain, values };
                    this.#tween = { from: this.#frame, to: next, start: performance.now() };
                } else if (mode === 'crossfade') {
                    this.fadeKey++;
                }

                this.#previous = keys;
                previous = next;
                wake();
            });
        });
    }

    advance(now: number) {
        if (!this.#tween) {
            return false;
        }

        const { start, from, to } = this.#tween;

        if (now - start >= this.duration || this.reduced) {
            this.#frame = undefined;
            this.#tween = undefined;

            return false;
        }

        const progress = easeCubicOut(Math.max(0, (now - start) / this.duration));
        const values: Frame['values'] = new Map();

        for (const [key, target] of to.values) {
            const old = from.values.get(key) ?? target;
            values.set(
                key,
                target.map((value, i) => {
                    return lerpNullable(old[i], value, progress);
                })
            );
        }

        this.#frame = {
            domain: [
                lerp(from.domain[0], to.domain[0], progress),
                lerp(from.domain[1], to.domain[1], progress)
            ],
            values
        };

        return true;
    }

    fraction(value: number) {
        return valueToFraction(value, ...this.displayDomain);
    }

    #curves = $derived.by(() => {
        const result = new Map<string, { tops: (number | null)[]; bases: (number | null)[] }>();

        for (const [key, segments] of this.displayStacks.byKey) {
            const tops = segments.map((segment) => {
                return segment.value == null ? null : 1 - this.fraction(segment.top);
            });
            const bases = segments.map((segment) => {
                return segment.value == null ? null : 1 - this.fraction(segment.base);
            });
            result.set(key, { tops, bases });
        }

        return result;
    });

    marks(type: ChartSeriesType, keys?: string | readonly string[]) {
        return this.displayedSeries.filter((entry) => {
            if (keys == null) {
                return entry.type === type;
            }

            return typeof keys === 'string' ? entry.key === keys : keys.includes(entry.key);
        });
    }

    curves(type: 'line' | 'area', keys?: string | readonly string[]) {
        return this.marks(type, keys).map((entry) => {
            const curve = this.#curves.get(entry.key);

            return { ...entry, tops: curve?.tops ?? [], bases: curve?.bases ?? [] };
        });
    }

    evalSeriesYFraction(key: string, x: number) {
        const series = this.displayedSeries.find((entry) => {
            return entry.key === key;
        });
        const curve = this.#curves.get(key);

        return series && curve
            ? evalCurveAtX(this.xPositions.positions, curve.tops, series.curve, x)
            : null;
    }

    barGroups = $derived.by(() => {
        const groups = new Map<string, number>();
        const indices = new Map<string, number>();

        for (const entry of this.series) {
            if (entry.type !== 'bar') {
                continue;
            }

            const group = entry.stack
                ? `${typeof entry.stack}:${entry.stack}`
                : `series:${entry.key}`;
            const index = groups.get(group) ?? groups.size;
            groups.set(group, index);
            indices.set(entry.key, index);
        }

        return { indices, count: Math.max(1, groups.size) };
    });

    pieSeriesKey = $derived(this.marks('pie', this.pieKey)[0]?.key);
    pieSlices = $derived(this.slices(this.pieKey, this.pieInner));

    slices(key: string | undefined, inner: number) {
        const series = this.marks('pie', key)[0];
        const values =
            series?.values.map((value, index) => {
                return this.chart.hiddenKeys.includes(this.chart.pieSliceKey(index)) ? null : value;
            }) ?? [];

        return computePieSlices(values, { inner });
    }

    hit(x: number, y: number, rect: DOMRect) {
        if (this.isPie) {
            const radius = Math.min(rect.width, rect.height) / 2.08;

            return hitTestPie(
                x - rect.width / 2,
                y - rect.height / 2,
                radius,
                this.pieSlices,
                this.pieInner
            );
        }

        const index = hitTestCartesian({
            pointerPos: this.horizontal ? y : x,
            plotSize: this.horizontal ? rect.height : rect.width,
            positions: this.xPositions.positions,
            currentIndex: this.chart.activeCanvasId === this.id ? this.chart.activeIndex : null,
            mode: this.xMode
        });

        if (index == null) {
            return { kind: 'outside' as const };
        }

        const size = this.horizontal ? rect.width : rect.height;
        const pointerY = this.horizontal ? rect.width - x : y;
        const seriesYFractions = new Map<string, number | null>();

        const { count, indices } = this.barGroups;
        const span = this.horizontal ? rect.height : rect.width;
        const delta = (this.horizontal ? y : x) - this.xPositions.positions[index] * span;
        const slot = (span * this.xPositions.bandWidth * 0.8) / count;
        const barGap = count > 1 ? Math.min(2, slot * 0.2) : 0;
        const pitch = Math.max(1e-6, Math.min(24, slot - barGap) + barGap);
        const group = Math.max(0, Math.min(count - 1, Math.floor(delta / pitch + count / 2)));

        for (const [key, { tops, bases }] of this.#curves) {
            const top = tops[index];
            const base = bases[index];
            let fraction = top;

            if (top != null && base != null && indices.has(key)) {
                if (indices.get(key) !== group) {
                    continue;
                }

                const low = Math.min(base, top);
                const high = Math.max(base, top);
                fraction = Math.min(high, Math.max(low, pointerY / size));
            }

            seriesYFractions.set(key, fraction);
        }

        const key = findNearestSeries({
            pointerY,
            plotHeight: size,
            seriesYFractions,
            currentSeriesKey: this.chart.activeSeries
        });

        return { kind: 'datum' as const, index, key };
    }
}
