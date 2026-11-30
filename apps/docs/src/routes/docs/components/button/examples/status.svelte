<script lang="ts">
    import { Button, type ButtonStatus } from '@sivir-ui/svelte/components/button';

    let status = $state<ButtonStatus>('idle');

    function wait(ms: number) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async function publish() {
        status = 'loading';
        await wait(1100);
        status = 'success';
        await wait(1200);
        status = 'idle';
    }
</script>

<Button {status} loadingLabel="Publishing…" successLabel="Published" onclick={publish}>
    Publish
</Button>
