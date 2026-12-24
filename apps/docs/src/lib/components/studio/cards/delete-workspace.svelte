<script lang="ts">
    import * as AlertDialog from '@sivir-ui/svelte/components/alert-dialog';
    import * as Card from '@sivir-ui/svelte/components/card';
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Delete workspace</Card.Title>
        <Card.Description>Removes every project, comment, and export.</Card.Description>
    </Card.Header>
    <Card.Content>
        <div class="flex justify-end">
            <AlertDialog.Root error>
                <AlertDialog.Trigger variant="destructive">Delete workspace</AlertDialog.Trigger>
                <AlertDialog.Content>
                    <AlertDialog.Header>
                        <AlertDialog.Title>Delete this workspace?</AlertDialog.Title>
                        <AlertDialog.Description>
                            Every project, comment, and export will be removed. You can't undo this.
                        </AlertDialog.Description>
                    </AlertDialog.Header>
                    <AlertDialog.Footer>
                        <AlertDialog.Exit>Cancel</AlertDialog.Exit>
                        <AlertDialog.Confirm>Delete</AlertDialog.Confirm>
                    </AlertDialog.Footer>
                </AlertDialog.Content>
            </AlertDialog.Root>
        </div>
    </Card.Content>
</Card.Root>
