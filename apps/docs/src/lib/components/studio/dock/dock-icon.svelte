<script lang="ts">
    import type { ClassValue } from 'svelte/elements';
    import { type DockIconName, dockIcons } from './dock-icons';

    let {
        name,
        size = 16,
        class: className
    }: {
        name: DockIconName;
        size?: number;
        class?: ClassValue;
    } = $props();
</script>

<svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    class={['shrink-0', className]}
>
    <path d={dockIcons[name]} />
</svg>
