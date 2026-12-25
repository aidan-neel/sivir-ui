<script lang="ts">
    import * as Avatar from '@sivir-ui/svelte/components/avatar';
    import { ditherImage } from '#lib/studio/dither.js';

    let {
        name,
        size = 'md',
        shape = 'circle'
    }: {
        name: string;
        size?: 'sm' | 'md';
        shape?: 'circle' | 'square';
    } = $props();
</script>

<Avatar.Root {size} {shape}>
    <Avatar.Image src={ditherImage(name)} alt="" />
</Avatar.Root>
