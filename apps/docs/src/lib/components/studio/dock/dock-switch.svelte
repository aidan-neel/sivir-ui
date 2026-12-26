<script lang="ts">
    import { Switch } from '@sivir-ui/svelte/components/switch';

    let {
        label,
        checked,
        onChange
    }: {
        label: string;
        checked: boolean;
        onChange: (checked: boolean) => void;
    } = $props();
</script>

<span class="flex items-center [&>*]:items-center">
    <Switch
        aria-label={label}
        bind:checked={
            () => checked,
            (next) => {
                onChange(next);
            }
        }
    />
</span>
