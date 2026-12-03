<script lang="ts">
    import * as Alert from '@sivir-ui/svelte/components/alert';
</script>

<div class="flex flex-col gap-3">
    <Alert.Root variant="info">
        <Alert.Title>Read-only access</Alert.Title>
        <Alert.Description
            >You can view this project but not change its settings.</Alert.Description
        >
    </Alert.Root>
    <Alert.Root variant="success">
        <Alert.Title>Domain verified</Alert.Title>
        <Alert.Description>docs.example.com now points to this project.</Alert.Description>
    </Alert.Root>
    <Alert.Root variant="warning">
        <Alert.Title>Storage almost full</Alert.Title>
        <Alert.Description>You have used 9.2 GB of your 10 GB limit.</Alert.Description>
    </Alert.Root>
    <Alert.Root variant="error">
        <Alert.Title>Connection lost</Alert.Title>
        <Alert.Description
            >Unable to reach the server. Check your network connection.</Alert.Description
        >
    </Alert.Root>
</div>
