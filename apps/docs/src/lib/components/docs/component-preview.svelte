<script lang="ts">
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import CodeIcon from '@lucide/svelte/icons/code';
    import Maximize2 from '@lucide/svelte/icons/maximize-2';
    import RefreshCw from '@lucide/svelte/icons/refresh-cw';
    import X from '@lucide/svelte/icons/x';
    import Button from '@sivir-ui/svelte/components/button';
    import * as CodeBlock from '@sivir-ui/svelte/components/code-block';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy, onMount, type Snippet, tick, untrack } from 'svelte';
    import PreviewActions from './preview-actions.svelte';
    import PreviewDock from './preview-dock.svelte';
    import { PreviewFullscreen } from './preview-fullscreen.svelte';

    let {
        children,
        examples,
        controls,
        props,
        changed = 0,
        code,
        lang = 'svelte',
        class: classProp,
        refreshable = false,
        fill = false,
        swapKey
    }: {
        children?: Snippet;
        examples?: Snippet;
        controls?: Snippet;
        props?: Snippet;
        changed?: number;
        code: string;
        lang?: string;
        class?: string;
        refreshable?: boolean;
        fill?: boolean;
        swapKey?: string;
    } = $props();

    const COLLAPSED_LINES = 12;
    const SWAP_DURATION = 240;
    const SWAP_EASING = 'cubic-bezier(0.25, 1, 0.5, 1)';
    const COLLAPSED_HEIGHT = `calc(var(--code-block-line-height) * var(--font-size-label) * ${COLLAPSED_LINES} + var(--code-block-padding-y) * 2)`;
    const codeId = $props.id();
    const sectionId = `${codeId}-section`;

    const lineCount = $derived(code.replace(/\n$/, '').split('\n').length);
    const collapsible = $derived(lineCount > COLLAPSED_LINES + 2);

    let previewBody = $state<HTMLElement>();
    let previewVersion = $state(0);
    let refreshVersion = $state(0);
    let card = $state<HTMLDivElement>();
    let codeShown = $state(false);
    let sectionContentHeight = $state(0);
    let codeResizing = $state(false);
    let codeViewport = $state<HTMLDivElement>();
    let codeExpanded = $state(false);
    let codeHeight = $state<string | undefined>(
        untrack(() => {
            return collapsible ? COLLAPSED_HEIGHT : undefined;
        })
    );

    const fullscreen = new PreviewFullscreen({
        demo: () => {
            return fill ? demoElement() : undefined;
        },
        radius: () => {
            const source = fill ? demoElement() : card;
            const radius = source ? getComputedStyle(source).borderTopLeftRadius : '0px';

            return codeShown && !fill ? `${radius} ${radius} 0 0` : radius;
        },
        onStuckModal: () => {
            previewVersion += 1;
        }
    });
    const sectionHeight = $derived(`${codeShown ? sectionContentHeight : 0}px`);

    let swapFrom: number | undefined;
    let swapReady = false;

    $effect.pre(() => {
        void swapKey;

        untrack(() => {
            swapFrom = previewBody?.offsetHeight;
        });
    });

    $effect(() => {
        void swapKey;

        untrack(() => {
            playSwap();
        });
    });

    $effect.pre(() => {
        void code;
        const nextCollapsible = collapsible;

        untrack(() => {
            codeExpanded = false;
            codeHeight = nextCollapsible ? COLLAPSED_HEIGHT : undefined;
        });
    });

    function hasTransition(node: HTMLElement) {
        const durations = getComputedStyle(node).transitionDuration.split(',');

        return durations.some((duration) => {
            return Number.parseFloat(duration) > 0;
        });
    }

    function playSwap() {
        if (!swapReady) {
            swapReady = true;

            return;
        }

        if (!previewBody || matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        const to = previewBody.offsetHeight;

        if (swapFrom !== undefined && swapFrom !== to && !fullscreen.active) {
            previewBody.animate([{ height: `${swapFrom}px` }, { height: `${to}px` }], {
                duration: SWAP_DURATION,
                easing: SWAP_EASING
            });
        }

        previewBody.firstElementChild?.animate(
            [
                {
                    opacity: 0,
                    filter: 'blur(2px)',
                    transform: 'scale(0.98)'
                },
                {
                    opacity: 1,
                    filter: 'blur(0)',
                    transform: 'scale(1)'
                }
            ],
            {
                duration: SWAP_DURATION,
                easing: SWAP_EASING
            }
        );
    }

    function toggleSection() {
        codeShown = !codeShown;
    }

    async function toggleCode() {
        if (!codeViewport) {
            return;
        }
        const from = codeViewport.offsetHeight;
        const next = !codeExpanded;

        codeResizing = true;
        codeExpanded = next;
        codeHeight = `${from}px`;
        await tick();
        void codeViewport.offsetHeight;

        if (next) {
            const cap = Number.parseFloat(getComputedStyle(codeViewport).maxHeight);
            const target = Math.min(codeViewport.scrollHeight, cap);

            codeHeight = `${target}px`;
        } else {
            codeViewport.scrollTop = 0;
            codeHeight = COLLAPSED_HEIGHT;
        }

        if (!hasTransition(codeViewport)) {
            codeResizing = false;

            if (next) {
                codeHeight = undefined;
            }
        }
    }

    function releaseCodeHeight(event: TransitionEvent) {
        if (event.target !== event.currentTarget || event.propertyName !== 'height') {
            return;
        }
        codeResizing = false;

        if (codeExpanded) {
            codeHeight = undefined;
        }
    }

    function portal(node: HTMLElement) {
        document.body.appendChild(node);

        return {
            destroy() {
                node.remove();
            }
        };
    }

    function demoElement() {
        const demo = previewBody?.firstElementChild;

        return demo instanceof HTMLElement ? demo : undefined;
    }

    function refreshPreview() {
        previewVersion += 1;
        refreshVersion += 1;
    }

    onMount(() => {
        // Drop initial focus into the first preview on the page so the user can
        // Tab straight into the demo instead of walking through the chrome first.
        if (
            previewBody &&
            previewBody.closest('[data-component-preview]') ===
                document.querySelector('[data-component-preview]')
        ) {
            previewBody.focus({ preventScroll: true });
        }
    });

    onDestroy(fullscreen.destroy);
</script>

<div data-component-preview class={cn(classProp, 'flex w-full flex-col gap-2')}>
    <div
        bind:this={card}
        class="flex w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border-[length:var(--border-size)] border-border bg-background"
    >
        <div
            style:height={fullscreen.slotHeight === undefined
                ? undefined
                : `${fullscreen.slotHeight}px`}
        >
            <div
                bind:this={fullscreen.surface}
                role={fullscreen.active ? 'dialog' : undefined}
                aria-modal={fullscreen.active ? 'true' : undefined}
                aria-label={fullscreen.active ? 'Full screen preview' : undefined}
                class={fullscreen.active
                    ? 'fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-background'
                    : undefined}
            >
                <div
                    class={cn(
                        'relative flex w-full flex-col overflow-hidden bg-background',
                        fullscreen.active
                            ? 'h-full max-h-none'
                            : 'max-h-[40rem] rounded-t-[calc(var(--radius-xl)-var(--border-size))]'
                    )}
                >
                    {#if !fullscreen.active}
                        <div
                            bind:this={fullscreen.chrome}
                            class="pointer-events-none absolute inset-x-2 top-2 z-10 flex items-start justify-between gap-2 [&>*]:pointer-events-auto"
                        >
                            <PreviewDock {examples} {controls} {props} {changed} />
                            <div class="ml-auto max-w-full">
                                <PreviewActions>
                                    {#if refreshable}
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            class="size-7 shrink-0 rounded-md"
                                            aria-label="Replay preview"
                                            onclick={refreshPreview}
                                        >
                                            {#key refreshVersion}
                                                <RefreshCw
                                                    size={14}
                                                    aria-hidden="true"
                                                    class={refreshVersion > 0 ? 'sivir-preview-refresh' : undefined}
                                                />
                                            {/key}
                                        </Button>
                                    {/if}
                                    <Button
                                        bind:element={fullscreen.trigger}
                                        size="icon"
                                        variant="ghost"
                                        class="size-7 shrink-0 rounded-md"
                                        aria-label="Open preview full screen"
                                        onclick={fullscreen.open}
                                    >
                                        <Maximize2 size={14} aria-hidden="true" />
                                    </Button>
                                    <Button
                                        size="icon"
                                        variant={codeShown ? 'secondary' : 'ghost'}
                                        class="size-7 shrink-0 rounded-md"
                                        aria-label={codeShown ? 'Hide code' : 'Show code'}
                                        aria-expanded={codeShown}
                                        aria-controls={sectionId}
                                        onclick={toggleSection}
                                    >
                                        <CodeIcon size={14} aria-hidden="true" />
                                    </Button>
                                </PreviewActions>
                            </div>
                        </div>
                    {/if}
                    <div
                        bind:this={previewBody}
                        tabindex="-1"
                        class={cn(
                            fullscreen.active
                                ? fill
                                    ? 'min-h-0 flex-1 items-stretch overflow-hidden p-0 [&>*]:!h-full [&>*]:!max-h-none [&>*]:!rounded-none [&>*]:!border-transparent'
                                    : 'min-h-0 flex-1 items-center-safe overflow-auto overscroll-contain px-9 py-16 sm:px-10'
                                : 'min-h-[16rem] overflow-hidden px-6 py-16 sm:px-10',
                            'flex w-full items-center justify-center focus:outline-none'
                        )}
                    >
                        {#key previewVersion}
                            {@render children?.()}
                        {/key}
                    </div>
                </div>
                {#if fullscreen.active}
                    <div use:portal data-overlay-root>
                        <Button
                            bind:element={fullscreen.closeButton}
                            size="icon"
                            variant="ghost"
                            class={fill
                                ? 'fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[150] size-11 rounded-md border border-border bg-card shadow-[var(--elevation-1)] sm:size-9'
                                : 'fixed top-3 right-3 z-[150] size-10 rounded-md sm:size-8'}
                            aria-label="Close full screen preview"
                            onclick={fullscreen.close}
                        >
                            <X size={18} aria-hidden="true" />
                        </Button>
                    </div>
                {/if}
            </div>
        </div>

        <div
            id={sectionId}
            inert={!codeShown}
            style:height={sectionHeight}
            class={cn(
                'overflow-hidden transition-[height] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
                codeShown
                    ? '[transition-duration:var(--motion-duration-sheet)]'
                    : '[transition-duration:var(--motion-duration-sheet-out)]',
                codeResizing && 'transition-none'
            )}
        >
            <div
                bind:offsetHeight={sectionContentHeight}
                class={cn(
                    'relative transition-[opacity,translate,filter] ease-[var(--ease-out)] [--code-block-line-height:1.7] [--code-block-max-height:none] [--code-block-padding-x:1.1rem] [--code-block-padding-y:0.9rem] motion-reduce:transition-none',
                    codeShown
                        ? 'translate-y-0 opacity-100 blur-none [transition-delay:80ms] [transition-duration:var(--motion-duration-sheet)]'
                        : '-translate-y-1.5 opacity-0 blur-[2px] [transition-duration:var(--motion-duration-panel-out)]'
                )}
            >
                <div
                    class="relative flex flex-col border-t-[length:var(--border-size)] border-border bg-card"
                >
                    <CopyButton
                        text={code}
                        label="Copy code"
                        class="absolute top-2 right-2 z-10 bg-card text-foreground-muted"
                    />
                    <div
                        bind:this={codeViewport}
                        id={codeId}
                        ontransitionend={releaseCodeHeight}
                        style:height={codeHeight}
                        class={cn(
                        'relative max-h-[40rem] transition-[height] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none',
                        codeExpanded
                            ? 'overflow-y-auto [transition-duration:var(--motion-duration-sheet)]'
                            : 'overflow-hidden [transition-duration:var(--motion-duration-sheet-out)]',
                        collapsible && 'pb-12'
                    )}
                    >
                        <CodeBlock.Content {code} {lang} class="rounded-none bg-transparent" />
                        {#if collapsible}
                            <div
                                aria-hidden="true"
                                class={cn(
                                'pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-card to-transparent transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none',
                                codeExpanded ? 'opacity-0' : 'opacity-100'
                            )}
                            ></div>
                        {/if}
                    </div>
                    {#if collapsible}
                        <Button
                            variant="outline"
                            class="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 gap-1.5 bg-card"
                            aria-expanded={codeExpanded}
                            aria-controls={codeId}
                            onclick={toggleCode}
                        >
                            {codeExpanded ? 'Collapse code' : 'Expand code'}
                            <ChevronDown
                                size={14}
                                aria-hidden="true"
                                class={cn(
                                'transition-transform [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none',
                                codeExpanded && 'rotate-180'
                            )}
                            />
                        </Button>
                    {/if}
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    @media (prefers-reduced-motion: no-preference) {
        :global(.sivir-preview-refresh) {
            animation: sivir-preview-refresh 360ms var(--ease-out) both;
        }
    }

    @keyframes sivir-preview-refresh {
        to {
            rotate: 360deg;
        }
    }
</style>
