<script lang="ts">
    import Pencil from '@lucide/svelte/icons/pencil';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';

    let prompt = $state('Summarize the incident report from last night.');
    let draft = $state('');
    let editing = $state(true);

    function edit() {
        draft = prompt;
        editing = true;
    }

    function save(value: string) {
        prompt = value;
        editing = false;
    }

    function cancel() {
        editing = false;
    }

    edit();
</script>

<Message.Root from="user">
    {#if editing}
        <Message.Editor bind:value={draft} onSubmit={save} onCancel={cancel} />
    {:else}
        <Message.Content>{prompt}</Message.Content>
        <Message.Actions>
            <CopyButton text={prompt} label="Copy message" />
            <Button variant="ghost" size="icon" aria-label="Edit message" onclick={edit}>
                <Pencil />
            </Button>
        </Message.Actions>
    {/if}
</Message.Root>
