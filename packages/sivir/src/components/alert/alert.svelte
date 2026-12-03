<script lang="ts">
    import CircleCheckIcon from '@hugeicons/core-free-icons/CircleCheckIcon';
    import CircleXIcon from '@hugeicons/core-free-icons/CircleXIcon';
    import InfoIcon from '@hugeicons/core-free-icons/InfoIcon';
    import TriangleAlertIcon from '@hugeicons/core-free-icons/TriangleAlertIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AlertProps } from '.';
    import { alert, alertIcon } from './variants';

    let { variant = 'info', children, class: classProp, ...rest }: AlertProps = $props();

    const glyph = $derived(
        variant === 'success'
            ? CircleCheckIcon
            : variant === 'error'
              ? CircleXIcon
              : variant === 'warning'
                ? TriangleAlertIcon
                : InfoIcon
    );
</script>

<div role="alert" {...rest} class={cn(classProp, alert())}>
    <Icon
        icon={glyph}
        class={alertIcon({ variant })}
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
    />
    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        {@render children?.()}
    </div>
</div>
