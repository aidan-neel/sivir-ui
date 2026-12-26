<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
</script>

<Composer.Root
    value="Check the deployment plan for missing rollbacks."
    status="submitting"
    onSubmit={() => {}}
    onStop={() => {}}
>
    <Composer.Card>
        <Composer.Input aria-label="Submitting prompt" />
        <Composer.Toolbar>
            <Composer.Actions />
            <Composer.Submit />
        </Composer.Toolbar>
    </Composer.Card>
</Composer.Root>
