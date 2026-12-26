<script lang="ts">
    import CircleAlert from '@lucide/svelte/icons/circle-alert';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionErrorProps } from '.';
    import { getQuestionContext } from './context.svelte';

    let { class: className, children, ...rest }: QuestionErrorProps = $props();

    const context = getQuestionContext();
    const failed = $derived(context.status === 'error');
    const visible = $derived(failed || context.validationMessage !== '');

    context.errorPlaced = true;
</script>

<div
    data-state={visible ? 'error' : 'idle'}
    class="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-[state=error]:grid-rows-[1fr] data-[state=error]:opacity-100"
>
    <div class="min-h-0 overflow-hidden">
        <div
            {...rest}
            data-ui="question-error"
            role={failed && !context.validationMessage ? 'alert' : undefined}
            aria-hidden={!visible}
            class={cn(
                className,
                'flex items-start gap-2 px-4.5 pt-0.5 pb-2.5 text-[length:var(--font-size-label)] leading-5 text-error'
            )}
        >
            <span class="grid h-5 shrink-0 place-items-center" aria-hidden="true">
                <CircleAlert size={15} strokeWidth={2} />
            </span>
            <span class="min-w-0">
                {#if children}
                    {@render children(context.errorMessage)}
                {:else}
                    {context.errorMessage}
                {/if}
            </span>
        </div>
    </div>
</div>
