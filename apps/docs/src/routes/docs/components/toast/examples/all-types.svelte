<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { toast } from '@sivir-ui/svelte/components/toast';

    function copyLink() {
        toast({ title: 'Link copied', description: 'Paste it anywhere.' });
    }

    function save() {
        toast.success('Saved', { description: 'Your draft was saved automatically.' });
    }

    function upload() {
        toast.error('Upload failed', { description: 'The file is too large. Max 50 MB.' });
    }

    function warnTrial() {
        toast.warning('Trial ends soon', { description: 'Upgrade within 7 days to keep Pro.' });
    }

    function announce() {
        toast.info('New feature available', { description: 'Reload to see the latest updates.' });
    }
</script>

<div class="flex flex-wrap gap-2">
    <Button variant="outline" onclick={copyLink}>Default</Button>
    <Button variant="outline" onclick={save}>Success</Button>
    <Button variant="outline" onclick={upload}>Error</Button>
    <Button variant="outline" onclick={warnTrial}>Warning</Button>
    <Button variant="outline" onclick={announce}>Info</Button>
</div>
