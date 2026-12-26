<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionAnswer, QuestionAnswersProps } from '.';

    let { items, class: className, children, ...rest }: QuestionAnswersProps = $props();

    function describe(answer: QuestionAnswer) {
        return Array.isArray(answer) ? answer.join(', ') : answer;
    }
</script>

<dl
    {...rest}
    data-ui="question-answers"
    class={cn(
        className,
        'm-0 grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 whitespace-normal [font-size:var(--font-size-body)] leading-relaxed'
    )}
>
    {#each items as item (item.label)}
        <dt class="text-foreground-muted [font-weight:var(--font-weight-body)]">{item.label}</dt>
        <dd class="m-0 min-w-0 break-words text-foreground">
            {#if children}
                {@render children(item)}
            {:else}
                {describe(item.answer)}
            {/if}
        </dd>
    {/each}
</dl>
