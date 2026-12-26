<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import { onDestroy } from 'svelte';

    let value = $state('Now update the checkout tests.');
    let conversation = $state(684_000);
    let compacting = $state(false);
    let timer: ReturnType<typeof setTimeout> | undefined;

    function compact() {
        compacting = true;
        timer = setTimeout(() => {
            conversation = 31_000;
            compacting = false;
        }, 2000);
    }

    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

<Composer.Root
    bind:value
    onSubmit={() => {
        value = '';
    }}
>
    <Composer.Card>
        <Composer.Input aria-label="Prompt with a full context" />
        <Composer.Toolbar>
            <Composer.Actions />
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
    <Composer.Footer>
        <Composer.Context
            variant="edge"
            segments={[
                { label: 'Conversation', tokens: conversation },
                { label: 'Files', tokens: 96_000 },
                { label: 'Tools', tokens: 42_000 }
            ]}
            limit={1_000_000}
            compactAt={800_000}
            {compacting}
            onCompact={compact}
        />
    </Composer.Footer>
</Composer.Root>
