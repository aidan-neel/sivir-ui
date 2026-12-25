<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { SvelteSet } from 'svelte/reactivity';
    import type { ToolRootProps } from '.';
    import { setToolContext } from './context.svelte';

    let {
        running = false,
        duration,
        value = $bindable(),
        onValueChange,
        children,
        class: className,
        ...rest
    }: ToolRootProps = $props();

    const id = $props.id();
    const details = new SvelteSet<string>();
    let elapsed = $state(0);
    const seconds = $derived(duration ?? elapsed);

    setToolContext({
        get value() {
            return value;
        },
        get running() {
            return running;
        },
        get seconds() {
            return seconds;
        },
        toggle(next) {
            value = value === next ? undefined : next;
            onValueChange?.(value);
        },
        callId(call) {
            return `tool-${id}-call-${encodeURIComponent(call)}`;
        },
        detailId(call) {
            return `tool-${id}-detail-${encodeURIComponent(call)}`;
        },
        hasDetail(call) {
            return details.has(call);
        },
        registerDetail(call) {
            details.add(call);

            return () => {
                details.delete(call);
            };
        }
    });

    $effect(() => {
        if (!running) {
            return;
        }

        const startedAt = performance.now();
        elapsed = 0;

        const timer = setInterval(() => {
            elapsed = Math.floor((performance.now() - startedAt) / 1000);
        }, 250);

        return () => {
            elapsed = Math.floor((performance.now() - startedAt) / 1000);
            clearInterval(timer);
        };
    });
</script>

<section
    {...rest}
    data-ui="tool"
    data-running={running}
    aria-busy={running}
    class={cn(className, 'flex w-full min-w-0 max-w-full flex-col text-sm text-foreground')}
>
    {@render children?.()}
</section>
