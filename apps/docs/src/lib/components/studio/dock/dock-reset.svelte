<script lang="ts">
    import DockIcon from './dock-icon.svelte';

    let {
        label,
        onclick
    }: {
        label: string;
        onclick: () => void;
    } = $props();
</script>

<button
    type="button"
    aria-label={`Reset ${label}`}
    title="Reset"
    class="grid size-6 shrink-0 cursor-[var(--ui-cursor-interactive)] place-items-center rounded-lg text-foreground-muted transition-colors duration-100 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
    {onclick}
>
    <DockIcon name="reset" size={13} />
</button>
