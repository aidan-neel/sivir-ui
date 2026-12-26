<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionTitleProps } from '.';

    let { class: className, children, ...rest }: QuestionTitleProps = $props();
</script>

<legend
    {...rest}
    data-ui="question-title"
    class={cn(
        className,
        'float-none w-full px-4.5 pt-4 text-pretty leading-6 text-foreground [font-size:var(--font-size-body)] [font-weight:var(--font-weight-label)] [letter-spacing:var(--tracking-label)] group-has-[[data-ui=question-progress]]/question:pe-34'
    )}
>
    {@render children?.()}
</legend>
