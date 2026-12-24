<script lang="ts">
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';
    import { getElementTokens } from '#lib/studio/element-tokens.svelte.js';
    import type { PreviewView } from '#lib/studio/studio-chrome.js';
    import Ledger from './ledger/ledger.svelte';
    import PreviewAgent from './preview-agent.svelte';
    import PreviewCards from './preview-cards.svelte';

    let {
        view
    }: {
        view: PreviewView;
    } = $props();

    const elements = getElementTokens();
</script>

<div
    bind:this={elements.frame}
    id="theme-preview"
    role="presentation"
    class={[
        'min-h-0 flex-1 bg-background font-sans text-foreground',
        elements.picking && 'cursor-crosshair! [&_*]:cursor-crosshair!'
    ]}
    onclickcapture={elements.pick}
    onpointerdowncapture={elements.suppressPointer}
    onmousedowncapture={elements.suppressPointer}
    onpointerovercapture={elements.trackHover}
    onpointerleave={elements.clearHover}
>
    {#if view === 'agent'}
        <div class="mx-auto h-full w-full max-w-3xl px-4 pt-4 pb-32 sm:px-6 sm:pb-24">
            <PreviewAgent />
        </div>
    {:else}
        <ScrollArea class="h-full min-h-0" showCues={false}>
            {#if view === 'cards'}
                <div class="mx-auto w-full max-w-[1560px] p-4 pb-40 sm:p-5 sm:pb-36">
                    <PreviewCards />
                </div>
            {:else}
                <div class="mx-auto w-full max-w-4xl px-4 pt-6 pb-40 sm:px-6 sm:pb-36">
                    <Ledger />
                </div>
            {/if}
        </ScrollArea>
    {/if}
</div>
