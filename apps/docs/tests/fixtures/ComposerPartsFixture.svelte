<script lang="ts">
    import type { ComposerMention } from '@sivir-ui/svelte/components/composer';
    import * as Composer from '@sivir-ui/svelte/components/composer';

    let {
        value = $bindable(''),
        filter = true,
        insert = true,
        onSelect,
        onQueryChange
    }: {
        value?: string;
        filter?: boolean;
        insert?: boolean;
        onSelect?: (value: string) => void;
        onQueryChange?: (query: string) => void;
    } = $props();

    const mentions: ComposerMention[] = [{ text: '@cart.ts', tone: 'info' }];
    let submitCount = $state(0);

    function countSubmit() {
        submitCount += 1;
    }
</script>

<Composer.Root bind:value onSubmit={countSubmit}>
    <Composer.Shelf aria-label="Queued messages">
        <Composer.ShelfHeader>Queued</Composer.ShelfHeader>
        <Composer.ShelfItem>
            Update the changelog
            {#snippet actions()}
                <button type="button">Remove</button>
            {/snippet}
        </Composer.ShelfItem>
    </Composer.Shelf>
    <Composer.Menu {filter} {onQueryChange} aria-label="Files">
        <Composer.MenuItem value="cart.ts" keywords={['checkout']} {insert} {onSelect} />
        <Composer.MenuItem value="discounts.ts" keywords={['pricing']} {insert} {onSelect} />
    </Composer.Menu>
    <Composer.Card>
        <Composer.Input aria-label="Prompt" {mentions} />
        <Composer.Toolbar>
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
    <Composer.Footer>Sivir 3.1</Composer.Footer>
</Composer.Root>

<p data-testid="submit-count">{submitCount}</p>
