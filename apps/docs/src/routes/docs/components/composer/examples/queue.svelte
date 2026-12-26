<script lang="ts">
    import CornerDownRight from '@lucide/svelte/icons/corner-down-right';
    import Pencil from '@lucide/svelte/icons/pencil';
    import Trash2 from '@lucide/svelte/icons/trash-2';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Composer from '@sivir-ui/svelte/components/composer';

    let value = $state('');
    let generating = $state(true);
    let queue = $state([
        { id: 1, text: 'Add a test for an expired discount' },
        { id: 2, text: 'Then update the changelog' }
    ]);
    let nextId = 3;

    function send(prompt: string) {
        value = '';
        if (!generating) {
            generating = true;
            return;
        }
        queue.push({ id: nextId, text: prompt });
        nextId += 1;
    }

    function remove(id: number) {
        queue = queue.filter((message) => {
            return message.id !== id;
        });
    }

    function edit(id: number, text: string) {
        value = text;
        remove(id);
    }
</script>

<div class="@container w-full max-w-2xl">
    <Composer.Root bind:value {generating} onSubmit={send} onStop={() => (generating = false)}>
        {#if queue.length > 0}
            <Composer.Shelf aria-label="Queued messages">
                <Composer.ShelfHeader>
                    <span class="font-label text-foreground">Queued</span>
                    <span class="tabular-nums">{queue.length}</span>
                    <span class="ml-auto">Runs after this turn</span>
                </Composer.ShelfHeader>
                {#each queue as message, index (message.id)}
                    <Composer.ShelfItem>
                        <span class="me-2 text-label text-foreground-muted tabular-nums">
                            {index + 1}
                        </span>
                        {message.text}
                        {#snippet actions()}
                            <Button variant="ghost" onclick={() => remove(message.id)}>
                                <CornerDownRight aria-hidden="true" />
                                <span class="@max-md:sr-only">Send now</span>
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Edit message"
                                onclick={() => edit(message.id, message.text)}
                            >
                                <Pencil aria-hidden="true" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Remove from queue"
                                onclick={() => remove(message.id)}
                            >
                                <Trash2 aria-hidden="true" />
                            </Button>
                        {/snippet}
                    </Composer.ShelfItem>
                {/each}
            </Composer.Shelf>
        {/if}
        <Composer.Card>
            <Composer.Input aria-label="Queued prompt" placeholder="Add to the queue" />
            <Composer.Toolbar>
                <Composer.Actions />
                <Composer.Submit />
            </Composer.Toolbar>
        </Composer.Card>
    </Composer.Root>
</div>
