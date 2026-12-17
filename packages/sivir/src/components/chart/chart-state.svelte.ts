import {
    CHART_PALETTE_VARS,
    formatNumber,
    formatXValue,
    isLocalMidnightSeries,
    resolveSeriesColor,
    summarizeValues
} from './engine/format';
import type {
    ChartCurve,
    ChartReadout,
    ChartReadoutItem,
    ChartRootProps,
    ChartSeries,
    ChartSeriesType,
    ChartValueProps,
    ChartX
} from './types';

export type ChartStateOptions<Datum> = Pick<
    ChartRootProps<unknown>,
    | 'label'
    | 'type'
    | 'curve'
    | 'stack'
    | 'format'
    | 'formatX'
    | 'locale'
    | 'selectable'
    | 'interactive'
    | 'activeIndex'
    | 'activeSeries'
    | 'selectedIndex'
    | 'hiddenKeys'
    | 'onActiveIndexChange'
    | 'onSelectedIndexChange'
> & {
    data: readonly Datum[];
    x?: (keyof Datum & string) | ((datum: Datum, index: number) => ChartX);
    series?: readonly ChartSeries<Datum>[];
    setActiveIndex?: (index: number | null) => void;
    setActiveSeries?: (key: string | null) => void;
    setSelectedIndex?: (index: number | null) => void;
    setHiddenKeys?: (keys: string[]) => void;
};

type Source = 'pointer' | 'touch' | 'keyboard';

export class ChartState<Datum = unknown> {
    #options: () => ChartStateOptions<Datum>;
    #props = $derived.by(() => {
        return this.#options();
    });
    #data = $derived(this.#props.data);
    #x = $derived(this.#props.x);
    #definitions = $derived(this.#props.series);
    #type = $derived<ChartSeriesType>(this.#props.type ?? 'line');
    #curve = $derived<ChartCurve>(this.#props.curve ?? 'linear');
    #stack = $derived(this.#props.stack ?? false);
    #formatX = $derived(this.#props.formatX);
    #slots = new Map<string, number>();

    label = $derived(this.#props.label);
    locale = $derived(this.#props.locale ?? 'en-US');
    format = $derived(this.#props.format);
    selectable = $derived(this.#props.selectable ?? false);
    interactive = $derived(this.#props.interactive);
    count = $derived(this.#data.length);

    xValues = $derived(
        this.#data.map((datum, index): ChartX => {
            if (typeof this.#x === 'function') {
                return this.#x(datum, index);
            }

            const x: unknown = this.#x == null ? index : datum[this.#x];

            return typeof x === 'string' || typeof x === 'number' || x instanceof Date ? x : index;
        })
    );

    xLabels = $derived(
        this.xValues.map((value, index) => {
            return formatXValue(value, index, this.#formatX, this.locale);
        })
    );

    #pieKeys = $derived.by(() => {
        const counts = new Map<string, number>();

        for (const label of this.xLabels) {
            counts.set(label, (counts.get(label) ?? 0) + 1);
        }

        const used = new Set<string>();

        return this.xLabels.map((label, index) => {
            let candidate = (counts.get(label) ?? 0) > 1 ? `${label}::${index}` : label;
            let suffix = 1;

            while (used.has(candidate)) {
                candidate = `${label}::${index}::${suffix}`;
                suffix++;
            }

            used.add(candidate);

            return candidate;
        });
    });

    pieSliceKey(index: number) {
        return this.#pieKeys[index] ?? this.xLabels[index] ?? String(index);
    }

    series = $derived(
        (this.#definitions ?? [undefined]).map((definition, slot) => {
            const key = definition?.key ?? 'value';
            const type = definition?.type ?? this.#type;
            const stackable = type === 'bar' || type === 'area';
            const values = this.#data.map((datum, index) => {
                let value: unknown = datum;

                if (definition?.value) {
                    value = definition.value(datum, index);
                } else if (definition) {
                    value = datum[definition.key];
                }

                return typeof value === 'number' && Number.isFinite(value) ? value : null;
            });

            const colors = this.#data.map((datum, index) => {
                const position = type === 'pie' ? this.#sliceSlot(this.pieSliceKey(index)) : slot;

                return resolveSeriesColor(definition?.color, position, datum, index);
            });

            return {
                key,
                label: definition ? (definition.label ?? key) : this.label,
                type,
                curve: definition?.curve ?? this.#curve,
                stack: stackable && (definition?.stack ?? this.#stack),
                dashed: definition?.dashed ?? false,
                format: definition?.format ?? this.format,
                values,
                colors,
                color: colors[0] ?? resolveSeriesColor(undefined, slot, undefined, 0),
                automaticColor: definition?.color == null
            };
        })
    );

    #pie = $derived(
        this.series.find((entry) => {
            return entry.type === 'pie';
        })
    );
    isPie = $derived(this.#pie != null);
    visibleSeries = $derived(
        this.series.filter((entry) => {
            return entry.type === 'pie' || !this.hiddenKeys.includes(entry.key);
        })
    );

    #localIndex = $state<number | null>(null);
    #localSeries = $state<string | null>(null);
    #selection = $state<number | null>(null);
    #boundKeys = $derived(this.#props.hiddenKeys);
    #hidden = $state.raw<string[]>([]);
    hoveredLegendKey = $state<string | null>(null);

    get activeIndex() {
        return this.#props.activeIndex === undefined ? this.#localIndex : this.#props.activeIndex;
    }

    set activeIndex(index: number | null) {
        if (this.activeIndex === index) {
            return;
        }

        this.#localIndex = index;
        this.#props.setActiveIndex?.(index);
        this.#props.onActiveIndexChange?.(index);
    }

    get activeSeries() {
        return this.#props.activeSeries === undefined
            ? this.#localSeries
            : this.#props.activeSeries;
    }

    set activeSeries(key: string | null) {
        if (key !== this.activeSeries) {
            this.#localSeries = key;
            this.#props.setActiveSeries?.(key);
        }
    }

    get selectedIndex() {
        return this.#props.selectedIndex === undefined
            ? this.#selection
            : this.#props.selectedIndex;
    }

    set selectedIndex(index: number | null) {
        if (index === this.selectedIndex) {
            return;
        }

        this.#selection = index;
        this.#props.setSelectedIndex?.(index);
        this.#props.onSelectedIndexChange?.(index);
    }

    get hiddenKeys() {
        return this.#boundKeys ?? this.#hidden;
    }

    set hiddenKeys(keys: string[]) {
        this.#hidden = keys;
        this.#props.setHiddenKeys?.(keys);
    }

    toggleKey(key: string) {
        this.hiddenKeys = this.hiddenKeys.includes(key)
            ? this.hiddenKeys.filter((item) => {
                  return item !== key;
              })
            : [...this.hiddenKeys, key];
    }

    #index = $derived(this.activeIndex);
    #owner = $state.raw<{ id: symbol; source: Source; index: number; pieSeries?: string }>();
    activeCanvasId = $derived(this.#owner?.index === this.#index ? this.#owner.id : null);
    activePieSeries = $derived(
        this.#owner?.index === this.#index ? this.#owner.pieSeries : undefined
    );
    interactionSource = $derived.by(() => {
        if (this.#index == null) {
            return null;
        }

        return this.#owner?.index === this.#index ? this.#owner.source : 'external';
    });

    inspect(id: symbol, source: Source, index: number, series: string | null, pieSeries?: string) {
        this.#owner = { id, source, index, pieSeries };
        this.activeIndex = index;
        this.activeSeries = series;
    }

    clearInspection() {
        this.#owner = undefined;
        this.activeIndex = null;
        this.activeSeries = null;
    }

    effectiveIndex = $derived.by(() => {
        const index = this.#index ?? this.selectedIndex;

        return index != null && Number.isInteger(index) && index >= 0 && index < this.count
            ? index
            : null;
    });

    constructor(options: () => ChartStateOptions<Datum>) {
        this.#options = options;

        $effect(() => {
            if (this.#owner && this.#owner.index !== this.#index) {
                this.#owner = undefined;
                this.activeSeries = null;
            }
        });

        if ((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) {
            let datesWarned = false;
            let colorsWarned = false;

            $effect(() => {
                if (!datesWarned && isLocalMidnightSeries(this.xValues)) {
                    datesWarned = true;
                    console.warn(
                        'Chart formats dates in UTC. Set formatX.timeZone for local midnight dates.'
                    );
                }

                const visible = this.#entries.filter((entry) => {
                    return !entry.hidden;
                });

                if (
                    !colorsWarned &&
                    visible.length > CHART_PALETTE_VARS.length &&
                    visible.some((entry) => {
                        return (
                            entry.automaticColor && entry.color === 'var(--color-foreground-muted)'
                        );
                    })
                ) {
                    colorsWarned = true;
                    console.warn(
                        'Chart has six palette colors. Set custom colors to distinguish additional entries.'
                    );
                }
            });
        }
    }

    #sliceSlot(label: string) {
        const slot = this.#slots.get(label) ?? this.#slots.size;
        this.#slots.set(label, slot);

        return slot;
    }

    isDimmed(key: string) {
        return this.hoveredLegendKey != null && this.hoveredLegendKey !== key;
    }

    #entries = $derived.by(() => {
        const pie = this.#pie;
        const entries = pie
            ? this.xLabels.map((label, index) => {
                  return { ...pie, label, key: this.pieSliceKey(index), color: pie.colors[index] };
              })
            : this.series;

        return entries.map(({ key, label, color, type, dashed, automaticColor }) => {
            return {
                key,
                label,
                color,
                type,
                dashed,
                automaticColor,
                hidden: this.hiddenKeys.includes(key),
                dimmed: this.isDimmed(key)
            };
        });
    });

    legendEntries = $derived(
        this.#entries.map(({ automaticColor, ...entry }) => {
            return entry;
        })
    );

    getKeyAppearance(name: string) {
        const entry =
            this.legendEntries.find((item) => {
                return item.key === name;
            }) ??
            this.series.find((item) => {
                return item.key === name;
            });

        return {
            color: entry?.color ?? 'var(--color-foreground-muted)',
            type: entry?.type ?? this.#type,
            dashed: entry?.dashed ?? false
        };
    }

    #pieReadout(index: number | null, seriesKey?: string): ChartReadout {
        const pie =
            (seriesKey
                ? this.series.find((entry) => {
                      return entry.type === 'pie' && entry.key === seriesKey;
                  })
                : undefined) ?? this.#pie;

        if (!pie) {
            return { index, label: null, items: [], total: null };
        }

        const raw = pie.values.flatMap((amount, i) => {
            const key = this.pieSliceKey(i);

            if (this.hiddenKeys.includes(key) || amount == null || amount <= 0) {
                return [];
            }

            return [
                {
                    index: i,
                    key,
                    label: this.xLabels[i],
                    value: amount,
                    color: pie.colors[i],
                    formatted: formatNumber(amount, pie.format, this.locale)
                }
            ];
        });
        const value = raw.reduce((sum, item) => {
            return sum + item.value;
        }, 0);
        const items = raw
            .filter((item) => {
                return index == null || index === item.index;
            })
            .map(({ key, label, color, formatted, value: amount }) => {
                return {
                    key,
                    label,
                    color,
                    formatted,
                    value: amount,
                    active: index != null,
                    share: value > 0 ? amount / value : null
                };
            });

        return {
            index,
            label: index == null ? null : this.xLabels[index],
            items,
            total: { value, formatted: formatNumber(value, pie.format, this.locale) }
        };
    }

    readoutFor(index: number | null, seriesKey?: string): ChartReadout {
        return this.#read(index, seriesKey);
    }

    readout = $derived(this.#read(this.effectiveIndex, this.activePieSeries));

    getSummaryReadout(seriesKey?: string, summary?: ChartValueProps['summary']): ChartReadout {
        if (this.effectiveIndex != null) {
            return seriesKey != null && this.isPie
                ? this.#pieReadout(this.effectiveIndex, seriesKey)
                : this.readout;
        }

        return this.#read(null, seriesKey, summary);
    }

    #read(
        index: number | null,
        seriesKey?: string,
        summary?: ChartValueProps['summary']
    ): ChartReadout {
        if (this.isPie) {
            return this.#pieReadout(index, seriesKey);
        }

        const series = this.visibleSeries.filter((entry) => {
            return seriesKey == null || entry.key === seriesKey;
        });
        const totals = new Map<string | boolean, number>();
        let net = 0;

        const items: ChartReadoutItem[] = series.map((entry) => {
            const { key, label, stack, format } = entry;
            const value =
                index == null ? summarizeValues(entry.values, summary) : entry.values[index];

            if (stack) {
                totals.set(stack, (totals.get(stack) ?? 0) + Math.abs(value ?? 0));
                net += value ?? 0;
            }

            return {
                key,
                label,
                value,
                color: index == null ? entry.color : entry.colors[index],
                formatted: formatNumber(value, format, this.locale),
                active: key === this.activeSeries,
                share: null
            };
        });

        if (totals.size) {
            for (const [i, item] of items.entries()) {
                const total = totals.get(series[i].stack);

                if (total && item.value != null) {
                    items[i] = { ...item, share: Math.abs(item.value) / total };
                }
            }

            items.reverse();
        }

        return {
            index,
            label: index == null ? null : this.xLabels[index],
            items,
            total: totals.size
                ? { value: net, formatted: formatNumber(net, this.format, this.locale) }
                : null
        };
    }
}
