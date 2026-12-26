<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
</script>

<Composer.Root value="Compare the two implementation options." onSubmit={() => {}}>
    <Composer.Card>
        <Composer.Input aria-label="Idle prompt" />
        <Composer.Toolbar>
            <Composer.Actions />
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
</Composer.Root>
