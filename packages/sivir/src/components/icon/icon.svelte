<script lang="ts">
    import type { IconData, IconProps } from '.';

    type Shape = {
        tag: string;
        attributes: Record<string, string | number>;
    };

    let { icon, size = 24, strokeWidth, ...rest }: IconProps = $props();

    const labelled = $derived(
        rest['aria-label'] !== undefined ||
            rest['aria-labelledby'] !== undefined ||
            rest.role !== undefined
    );
    const shapes = $derived(toShapes(icon, strokeWidth));

    function toShapes(data: IconData, stroke: number | string | undefined): Shape[] {
        return data.map(([tag, source]) => {
            const attributes: Record<string, string | number> = {};

            for (const [name, value] of Object.entries(source)) {
                if (name === 'key') {
                    continue;
                }
                attributes[kebabCase(name)] = value;
            }
            if (stroke !== undefined && 'stroke-width' in attributes) {
                attributes['stroke-width'] = stroke;
            }

            return {
                tag,
                attributes
            };
        });
    }

    function kebabCase(name: string): string {
        return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    }
</script>

<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    data-ui="icon"
    aria-hidden={labelled ? undefined : 'true'}
    {...rest}
    width={size}
    height={size}
>
    {#each shapes as shape, index (index)}
        <svelte:element this={shape.tag} {...shape.attributes} />
    {/each}
</svg>
