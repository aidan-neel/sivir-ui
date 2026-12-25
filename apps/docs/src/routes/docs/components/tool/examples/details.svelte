<script lang="ts">
    import Globe from '@lucide/svelte/icons/globe';
    import Search from '@lucide/svelte/icons/search';
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    const request = JSON.stringify(
        {
            service: 'checkout',
            window: '6h',
            groupBy: 'span'
        },
        null,
        2
    );
    const traces = [
        'span                 p50     p95',
        'address.verify      188ms   612ms',
        'payments.charge     204ms   388ms',
        'db.orders.insert     12ms    31ms'
    ].join('\n');
    const commits = [
        'a41c9e2 Validate addresses before charge',
        '7d02b18 Bump address client to 3.2.0'
    ].join('\n');

    let selected = $state<string | undefined>('traces');
</script>

{#snippet globe()}
    <Globe />
{/snippet}

{#snippet search()}
    <Search />
{/snippet}

{#snippet terminal()}
    <Terminal />
{/snippet}

<Tool.Root duration={12} bind:value={selected} class="w-full max-w-xl">
    <Tool.Strip>
        <Tool.Call value="traces" action="Queried" target="checkout traces" icon={globe} />
        <Tool.Call action="Searched" target="verifyAddress(" icon={search} />
        <Tool.Call value="log" action="Ran" target="git log --oneline -2" icon={terminal} />
        <Tool.Time />
    </Tool.Strip>
    <Tool.Detail value="traces">
        <Tool.Input label="Input">{request}</Tool.Input>
        <Tool.Output label="Output">
            <pre class="font-mono text-xs leading-5">{traces}</pre>
        </Tool.Output>
    </Tool.Detail>
    <Tool.Detail value="log">
        <Tool.Output>
            <pre class="font-mono text-xs leading-5">{commits}</pre>
        </Tool.Output>
    </Tool.Detail>
</Tool.Root>
