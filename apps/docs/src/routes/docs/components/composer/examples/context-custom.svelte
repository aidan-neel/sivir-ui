<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';

    let value = $state('');
</script>

<Composer.Root
    bind:value
    onSubmit={() => {
        value = '';
    }}
>
    <Composer.Card>
        <Composer.Input aria-label="Prompt with a short context card" placeholder="Ask anything" />
        <Composer.Toolbar>
            <Composer.Actions />
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
    <Composer.Footer class="justify-end">
        <Composer.Context
            segments={[
                { label: 'Conversation', tokens: 310_000 },
                { label: 'Files', tokens: 120_000 }
            ]}
            limit={1_000_000}
        >
            <Composer.ContextTrigger />
            <Composer.ContextContent class="w-60">
                <div class="flex items-center justify-between gap-4">
                    <Composer.ContextTotal />
                    <Composer.ContextStatus />
                </div>
                <Composer.ContextBar class="mt-3" />
            </Composer.ContextContent>
        </Composer.Context>
    </Composer.Footer>
</Composer.Root>
