<script lang="ts">
    import Pencil from '@lucide/svelte/icons/pencil';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import type { QuestionOtherProps } from '.';
    import { getQuestionContext } from './context.svelte';

    let {
        placeholder = 'Something else',
        'aria-label': ariaLabel,
        disabled = false,
        element = $bindable(),
        class: className,
        oninput,
        onfocus,
        ...rest
    }: QuestionOtherProps = $props();

    const context = getQuestionContext();
    const selected = $derived(context.other.trim() !== '');
    const isDisabled = $derived(context.disabled || context.busy || disabled);
    let draft = $state(untrack(() => context.other));
    const text = $derived(context.other || draft);

    function write(next: string) {
        draft = next;
        context.setOther(next);
    }
</script>

{#if context.type !== 'text'}
    <label
        data-ui="question-other"
        data-state={selected ? 'checked' : 'unchecked'}
        data-disabled={isDisabled || undefined}
        class={cn(
            className,
            isDisabled && 'cursor-not-allowed',
            isDisabled && !selected && 'opacity-[var(--opacity-disabled)]',
            'group flex cursor-text items-center gap-3 rounded-[var(--radius-md)] px-2.5 transition-[background-color,box-shadow,opacity] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] motion-reduce:transition-none has-[:focus-visible]:shadow-[var(--focus-ring)] data-[state=checked]:bg-[color-mix(in_srgb,var(--color-primary)_11%,transparent)] [&[data-state=unchecked]:not([data-disabled]):hover]:bg-foreground/5'
        )}
    >
        <span
            aria-hidden="true"
            class="grid size-6 shrink-0 place-items-center text-foreground-muted transition-colors [transition-duration:var(--motion-duration-press)] group-data-[state=checked]:text-primary motion-reduce:transition-none"
        >
            <Pencil size={15} strokeWidth={1.75} />
        </span>
        <input
            bind:this={element}
            {...rest}
            data-question-control
            data-ui="question-other-input"
            type="text"
            name={selected ? context.name : undefined}
            autocomplete="off"
            {placeholder}
            aria-label={ariaLabel ?? placeholder}
            value={text}
            disabled={isDisabled}
            oninput={(event) => {
                write(event.currentTarget.value);
                oninput?.(event);
            }}
            onfocus={(event) => {
                if (draft.trim() !== '' && !selected) {
                    write(draft);
                }
                onfocus?.(event);
            }}
            class="min-w-0 flex-1 bg-transparent py-2.75 leading-6 text-foreground outline-none [font-size:var(--font-size-body)] [font-weight:var(--font-weight-body)] placeholder:text-foreground-muted disabled:cursor-not-allowed"
        />
    </label>
{/if}
