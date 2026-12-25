<script lang="ts">
    import ComponentPreview from '../../src/lib/components/docs/component-preview.svelte';

    let {
        fill = false
    }: {
        fill?: boolean;
    } = $props();
</script>

<button type="button">Outside</button>
<ComponentPreview code="<Demo />" {fill}>
    <div class="h-24 w-64">
        <button type="button">Demo</button>
    </div>
</ComponentPreview>
