<script lang="ts">
    import * as Tool from '@sivir-ui/svelte/components/tool';

    let {
        running = false,
        value = $bindable(),
        onValueChange,
        callState = 'complete',
        count,
        withDetail = false,
        duration = 6
    }: {
        running?: boolean;
        value?: string;
        onValueChange?: (value: string | undefined) => void;
        callState?: Tool.ToolState;
        count?: number;
        withDetail?: boolean;
        duration?: number;
    } = $props();
</script>

<Tool.Root {running} {duration} bind:value {onValueChange}>
    <Tool.Strip>
        <Tool.Call value="inspect" action="Ran" target="vercel inspect" state={callState} {count} />
        <Tool.Call value="read" action="Read" target="vercel.json" />
        <Tool.Time />
    </Tool.Strip>
    {#if withDetail}
        <Tool.Detail value="inspect">
            <Tool.Output>Ready</Tool.Output>
        </Tool.Detail>
    {/if}
</Tool.Root>
