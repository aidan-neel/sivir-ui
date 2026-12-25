<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy } from 'svelte';
    import type { QuestionOptionProps } from '.';
    import { getQuestionContext } from './context.svelte';

    let {
        value,
        label,
        description,
        disabled = false,
        element = $bindable(),
        class: className,
        onchange,
        ...rest
    }: QuestionOptionProps = $props();

    const context = getQuestionContext();
    const selected = $derived(context.isSelected(value));
    const isDisabled = $derived(context.disabled || context.busy || disabled);
    const multiple = $derived(context.type === 'multiple');
    const inputType = $derived(multiple ? 'checkbox' : 'radio');

    onDestroy(context.register(() => value));

    function handleChange(event: Event & { currentTarget: HTMLInputElement }) {
        context.select(value);
        onchange?.(event);
    }
</script>

{#if context.type !== 'text'}
    <label
        data-ui="question-option"
        data-state={selected ? 'checked' : 'unchecked'}
        data-disabled={isDisabled || undefined}
        class={cn(
            className,
            isDisabled && 'cursor-not-allowed',
            isDisabled && !(selected && context.busy) && 'opacity-[var(--opacity-disabled)]',
            'group relative flex cursor-[var(--ui-cursor-interactive)] items-start gap-3 rounded-[var(--radius-md)] px-2.5 py-2.75 text-start transition-[background-color,box-shadow,opacity] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] [counter-increment:question-option] motion-reduce:transition-none has-[:focus-visible]:shadow-[var(--focus-ring)] data-[state=checked]:bg-[color-mix(in_srgb,var(--color-primary)_11%,transparent)] [&[data-state=unchecked]:not([data-disabled]):hover]:bg-foreground/5'
        )}
    >
        <input
            bind:this={element}
            {...rest}
            data-question-control
            data-ui="question-option-input"
            type={inputType}
            name={context.name}
            {value}
            checked={selected}
            disabled={isDisabled}
            required={context.required && context.type === 'single'}
            aria-invalid={Boolean(context.validationMessage)}
            onchange={handleChange}
            class="peer sr-only"
        />
        <span
            aria-hidden="true"
            class="relative grid size-6 shrink-0 select-none place-items-center rounded-[var(--radius-sm)] bg-foreground/8 text-[length:var(--font-size-badge)] leading-none tabular-nums text-foreground-muted transition-[background-color,color] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-press)] [font-weight:var(--font-weight-label)] group-data-[state=checked]:bg-primary group-data-[state=checked]:text-[var(--color-on-primary)] motion-reduce:transition-none"
        >
            <span
                class={cn(
                    multiple && selected && 'scale-[0.25] opacity-0 blur-[var(--motion-swap-blur)]',
                    'transition-[opacity,scale,filter] [transition-duration:var(--motion-duration-press)] [grid-area:1/1] before:content-[counter(question-option)] motion-reduce:transition-none'
                )}
            ></span>
            {#if multiple}
                <Check
                    size={14}
                    strokeWidth={2.5}
                    class={cn(
                        !selected && 'scale-[0.25] opacity-0 blur-[var(--motion-swap-blur)]',
                        'transition-[opacity,scale,filter] [transition-duration:var(--motion-duration-press)] [grid-area:1/1] motion-reduce:transition-none'
                    )}
                />
            {/if}
        </span>
        <span
            class="flex min-w-0 flex-1 flex-col gap-x-3 leading-6 @sm:flex-row @sm:flex-wrap [font-size:var(--font-size-body)]"
        >
            <span
                class="[font-weight:var(--font-weight-body)] text-foreground group-data-[state=checked]:[font-weight:var(--font-weight-label)]"
            >
                {label}
            </span>
            {#if description}
                <span
                    class="text-[length:var(--font-size-label)] [font-weight:var(--font-weight-body)] text-foreground-muted"
                >
                    {description}
                </span>
            {/if}
        </span>
    </label>
{/if}
