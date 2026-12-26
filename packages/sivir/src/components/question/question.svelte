<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import { SvelteSet } from 'svelte/reactivity';
    import type { QuestionAnswer, QuestionProps, QuestionStatus, QuestionType } from '.';
    import { setQuestionContext } from './context.svelte';

    let {
        type = 'single',
        value = $bindable(),
        status = 'idle',
        disabled = false,
        required = true,
        autofocus = false,
        name = 'answer',
        errorMessage = 'Your answer didn’t send.',
        onSubmit,
        onCancel,
        onkeydown,
        class: className,
        children,
        ...rest
    }: QuestionProps = $props();

    const initialType = untrack(() => type);
    value = normalizeAnswer(initialType, value);

    let form: HTMLFormElement | undefined;
    let pending = $state(false);
    let validationAttempt = $state<{ type: QuestionType; revision: number }>();
    let focused = false;
    let errorPlaced = false;
    let pressCancel: (() => void) | undefined;
    const optionValues = new SvelteSet<() => string>();
    let previousType = initialType;
    let previousValue = untrack(() => value);
    let modeRevision = 0;

    const effectiveStatus = $derived<QuestionStatus>(
        status === 'submitting' || pending ? 'submitting' : status
    );
    const answer = $derived.by<QuestionAnswer>(() => normalizeAnswer(type, value));
    const known = $derived(
        new Set(
            Array.from(optionValues, (read) => {
                return read();
            })
        )
    );
    const other = $derived.by(() => {
        if (type === 'text') {
            return '';
        }

        const answers = Array.isArray(answer) ? answer : [answer];

        return (
            answers.find((item) => {
                return !known.has(item);
            }) ?? ''
        );
    });
    const hasAnswer = $derived(
        Array.isArray(answer) ? answer.length > 0 : answer.trim().length > 0
    );
    const validationMessage = $derived(
        validationAttempt?.type === type &&
            validationAttempt.revision === modeRevision &&
            required &&
            !hasAnswer
            ? getValidationMessage(type)
            : ''
    );
    const displayStatus = $derived<QuestionStatus>(
        effectiveStatus === 'error' || validationMessage ? 'error' : effectiveStatus
    );
    const displayErrorMessage = $derived(validationMessage || errorMessage);
    const interactiveDisabled = $derived(disabled || effectiveStatus === 'submitting');

    const context = setQuestionContext({
        get type() {
            return type;
        },
        get answer() {
            return answer;
        },
        get status() {
            return effectiveStatus;
        },
        get disabled() {
            return disabled;
        },
        get busy() {
            return effectiveStatus === 'submitting';
        },
        get required() {
            return required;
        },
        get canSubmit() {
            return !required || hasAnswer;
        },
        get validationMessage() {
            return validationMessage;
        },
        get errorMessage() {
            return displayErrorMessage;
        },
        get other() {
            return other;
        },
        get errorPlaced() {
            return errorPlaced;
        },
        set errorPlaced(placed: boolean) {
            errorPlaced = placed;
        },
        register(read: () => string) {
            optionValues.add(read);

            return () => {
                optionValues.delete(read);
            };
        },
        registerCancel(press: () => void) {
            pressCancel = press;

            return () => {
                pressCancel = undefined;
            };
        },
        get name() {
            return name;
        },
        isSelected(optionValue: string) {
            return Array.isArray(answer) ? answer.includes(optionValue) : answer === optionValue;
        },
        select(optionValue: string) {
            if (disabled || effectiveStatus === 'submitting' || type === 'text') {
                return;
            }

            if (type === 'multiple') {
                const selected = Array.isArray(answer) ? answer : [];
                value = selected.includes(optionValue)
                    ? selected.filter((item) => item !== optionValue)
                    : [...selected, optionValue];
                validationAttempt = undefined;
                return;
            }

            value = optionValue;
            validationAttempt = undefined;
        },
        setText(nextValue: string) {
            if (!disabled && effectiveStatus !== 'submitting' && type === 'text') {
                value = nextValue;
                validationAttempt = undefined;
            }
        },
        setOther(text: string) {
            if (disabled || effectiveStatus === 'submitting' || type === 'text') {
                return;
            }

            if (Array.isArray(answer)) {
                const chosen = answer.filter((item) => {
                    return known.has(item);
                });

                value = text.trim() === '' ? chosen : [...chosen, text];
            } else {
                value = text;
            }
            validationAttempt = undefined;
        },
        submit() {
            if (!disabled && effectiveStatus !== 'submitting') {
                form?.requestSubmit();
            }
        },
        cancel(event: MouseEvent) {
            if (!disabled && effectiveStatus !== 'submitting') {
                onCancel?.(event);
            }
        }
    });

    $effect.pre(() => {
        const compatible = type === 'multiple' ? Array.isArray(value) : typeof value === 'string';

        if (type !== previousType) {
            const carriedOver = value === previousValue;

            previousType = type;
            modeRevision += 1;
            focused = false;
            if (carriedOver || !compatible) {
                value = type === 'multiple' ? [] : '';
            }
        } else if (!compatible) {
            value = type === 'multiple' ? [] : '';
        }
        previousValue = value;
    });

    $effect(() => {
        type;
        if (!autofocus) {
            focused = false;
            return;
        }

        if (!form || focused || interactiveDisabled) {
            return;
        }

        let observer: MutationObserver | undefined;
        const focusFirstControl = () => {
            const control = form?.querySelector<HTMLElement>(
                '[data-question-control]:not(:disabled)'
            );
            control?.focus();
            focused = document.activeElement === control;
            if (focused) {
                observer?.disconnect();
            }
        };

        focusFirstControl();
        if (focused) {
            return;
        }

        observer = new MutationObserver(focusFirstControl);
        observer.observe(form, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['disabled']
        });

        return () => observer.disconnect();
    });

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        if (context.disabled || context.busy) {
            return;
        }

        if (!context.canSubmit) {
            validationAttempt = {
                type,
                revision: modeRevision
            };
            queueMicrotask(() => {
                form?.querySelector<HTMLElement>('[data-question-control]:not(:disabled)')?.focus();
            });
            return;
        }

        validationAttempt = undefined;
        pending = true;
        try {
            await onSubmit(context.answer, event);
        } finally {
            pending = false;
        }
    }

    function handleKeydown(
        event: KeyboardEvent & { currentTarget: EventTarget & HTMLFormElement }
    ) {
        onkeydown?.(event);

        if (
            event.key === 'Escape' &&
            pressCancel &&
            !event.defaultPrevented &&
            !event.isComposing
        ) {
            event.preventDefault();
            event.stopPropagation();
            pressCancel();
            return;
        }

        const index = Number(event.key);
        const typing =
            event.target instanceof HTMLTextAreaElement ||
            (event.target instanceof HTMLInputElement &&
                event.target.dataset.ui !== 'question-option-input');

        if (
            event.defaultPrevented ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            typing ||
            !Number.isInteger(index) ||
            index < 1
        ) {
            return;
        }

        const control = event.currentTarget.querySelectorAll<HTMLInputElement>(
            '[data-ui="question-option-input"], [data-ui="question-other-input"]'
        )[index - 1];

        if (!control || control.disabled) {
            return;
        }

        event.preventDefault();
        control.focus();
        if (control.type !== 'text') {
            control.click();
        }
    }

    function normalizeAnswer(
        questionType: QuestionType,
        currentValue: QuestionAnswer | undefined
    ): QuestionAnswer {
        if (questionType === 'multiple') {
            return Array.isArray(currentValue) ? currentValue : [];
        }

        return typeof currentValue === 'string' ? currentValue : '';
    }

    function getValidationMessage(questionType: QuestionType) {
        if (questionType === 'multiple') {
            return 'Select at least one answer.';
        }

        return questionType === 'text' ? 'Enter an answer.' : 'Select an answer.';
    }
</script>

<div
    data-ui="question"
    data-type={type}
    data-state={displayStatus}
    data-disabled={disabled || undefined}
    aria-busy={effectiveStatus === 'submitting'}
    class="w-full"
>
    <form
        bind:this={form}
        {...rest}
        data-ui="question-form"
        data-type={type}
        data-state={displayStatus}
        data-disabled={disabled || undefined}
        aria-busy={effectiveStatus === 'submitting'}
        novalidate
        onsubmit={handleSubmit}
        onkeydown={handleKeydown}
        class={cn(
            className,
            'group/question relative w-full min-w-0 rounded-[calc(var(--radius-md)+var(--spacing)*2)] border-[length:var(--border-size)] border-border bg-card text-foreground'
        )}
    >
        <p
            data-ui="question-validation-announcement"
            role="status"
            aria-live="polite"
            class="sr-only"
        >
            {validationMessage}
        </p>
        <fieldset {disabled} class="m-0 flex min-w-0 flex-col border-0 p-0">
            {@render children?.()}
        </fieldset>
    </form>
</div>
