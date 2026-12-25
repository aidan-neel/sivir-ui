<script lang="ts">
    import * as Message from '@sivir-ui/svelte/components/message';

    let {
        value = '',
        onSubmit,
        onCancel
    }: {
        value?: string;
        onSubmit?: (value: string) => void;
        onCancel?: () => void;
    } = $props();
</script>

<Message.Root from="user">
    <Message.Editor {value} {onSubmit} {onCancel} />
</Message.Root>
