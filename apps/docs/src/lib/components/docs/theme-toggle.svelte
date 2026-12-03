<script lang="ts">
    import MoonIcon from '@hugeicons/core-free-icons/MoonIcon';
    import Sun03Icon from '@hugeicons/core-free-icons/Sun03Icon';
    import { Button, type ButtonVariant } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { mode, toggleMode } from 'mode-watcher';

    let {
        class: className = '',
        variant = 'outline',
        iconSize = 16
    }: {
        class?: string;
        variant?: ButtonVariant;
        iconSize?: number;
    } = $props();

    const dark = $derived(mode.current === 'dark');
    const iconBase =
        'absolute inset-0 transition-[filter,opacity,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none';
    const iconHidden = 'scale-[0.25] opacity-0 blur-[4px]';
</script>

<Button
    class={className}
    {variant}
    size="icon"
    onclick={() => {
        toggleMode();
    }}
    aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
>
    <span
        class="relative block"
        style:width="{iconSize}px"
        style:height="{iconSize}px"
        aria-hidden="true"
    >
        <Icon
            icon={Sun03Icon}
            size={iconSize}
            class={dark ? `${iconBase} ${iconHidden}` : iconBase}
        />
        <Icon
            icon={MoonIcon}
            size={iconSize}
            class={dark ? iconBase : `${iconBase} ${iconHidden}`}
        />
    </span>
</Button>
