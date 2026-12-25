<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import { onMount } from 'svelte';

    let status = $state<'idle' | 'error'>('idle');

    onMount(() => {
        const frame = requestAnimationFrame(() => {
            status = 'error';
        });

        return () => cancelAnimationFrame(frame);
    });
</script>

<Composer.Root
    value="Summarize the incident timeline."
    {status}
    onSubmit={() => {}}
    onStop={() => {}}
>
    <Composer.Card>
        <Composer.Input aria-label="Error prompt" />
        <Composer.Toolbar>
            <Composer.Actions />
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
</Composer.Root>
