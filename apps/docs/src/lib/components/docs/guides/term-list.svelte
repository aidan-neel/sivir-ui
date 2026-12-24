<script lang="ts">
    let {
        items
    }: {
        items: readonly {
            term: string;
            text: string;
        }[];
    } = $props();
</script>

<dl
    class="m-0 grid text-[14px] leading-[22px] sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:gap-x-6"
>
    {#each items as item (item.term)}
        <dt class="pt-2 sm:pb-2">
            <code class="font-mono text-[13px] text-foreground">{item.term}</code>
        </dt>
        <dd class="m-0 text-foreground-muted max-sm:pb-2 sm:py-2">
            {item.text}
        </dd>
    {/each}
</dl>
