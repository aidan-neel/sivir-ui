<script lang="ts">
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    const error = [
        'src/lib/refunds.ts:42:18',
        "Type 'string | undefined' is not assignable to type 'string'."
    ].join('\n');
</script>

{#snippet terminal()}
    <Terminal />
{/snippet}

<Tool.Root duration={9} value="build" class="w-full max-w-xl">
    <Tool.Strip>
        <Tool.Call action="Ran" target="bun run lint" icon={terminal} />
        <Tool.Call
            value="build"
            action="Ran"
            target="bun run build"
            state="error"
            icon={terminal}
        />
        <Tool.Time />
    </Tool.Strip>
    <Tool.Detail value="build">
        <Tool.Output>
            <pre class="font-mono text-xs leading-5 whitespace-pre-wrap">{error}</pre>
        </Tool.Output>
    </Tool.Detail>
</Tool.Root>
