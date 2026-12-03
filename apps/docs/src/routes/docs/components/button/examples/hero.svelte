<script lang="ts">
    import { Button, type ButtonVariant } from '@sivir-ui/svelte/components/button';
    import type { PlaygroundSize } from '../playground/playground';

    let {
        variant = 'primary',
        size = 'md'
    }: {
        variant?: ButtonVariant;
        size?: PlaygroundSize;
    } = $props();
</script>

<Button {variant} {size}>Get started</Button>
