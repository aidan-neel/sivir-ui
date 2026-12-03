<script lang="ts">
    import AlertCircleIcon from '@hugeicons/core-free-icons/AlertCircleIcon';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import type { QuestionAnswer, QuestionProps, QuestionStatus, QuestionType } from '.';
    import { setQuestionContext } from './context.svelte';

    let {
        variant = 'default',
        type = 'single',
        value = $bindable(),
        status = 'idle',
        disabled = false,
        required = true,
        autofocus = false,
        name = 'answer',
        errorMessage = 'Answer could not be submitted.',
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
    let previousType = initialType;
    let modeRevision = 0;

    const effectiveStatus = $derived<QuestionStatus>(
        status === 'submitting' || pending ? 'submitting' : status
    );
    const answer = $derived.by<QuestionAnswer>(() => normalizeAnswer(type, value));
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
    const errorNoticeClass = 'sivir-error-notice';

    const context = setQuestionContext({
        get variant() {
            return variant;
        },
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
        if (type !== previousType) {
            previousType = type;
            modeRevision += 1;
            value = type === 'multiple' ? [] : '';
            focused = false;
            return;
        }

        if (type === 'multiple' && !Array.isArray(value)) {
            value = [];
        } else if (type !== 'multiple' && typeof value !== 'string') {
            value = '';
        }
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
            '[data-ui="question-option-input"]'
        )[index - 1];

        if (!control || control.disabled) {
            return;
        }

        event.preventDefault();
        control.focus();
        control.click();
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
    data-variant={variant}
    data-state={displayStatus}
    data-disabled={disabled || undefined}
    aria-busy={effectiveStatus === 'submitting'}
    class="w-full"
>
    <div
        data-state={displayStatus}
        class="max-h-0 overflow-hidden transition-[max-height] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-[state=error]:max-h-24"
    >
        <div
            data-ui="question-error"
            role={effectiveStatus === 'error' && !validationMessage ? 'alert' : undefined}
            aria-hidden={displayStatus !== 'error'}
            class={errorNoticeClass}
            data-state={displayStatus}
        >
            <Icon icon={AlertCircleIcon} size={14} aria-hidden="true" />
            <span>{displayErrorMessage}</span>
        </div>
    </div>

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
        class={cn(className, 'relative w-full min-w-0 text-foreground')}
    >
        <p
            data-ui="question-validation-announcement"
            role="status"
            aria-live="polite"
            class="sr-only"
        >
            {validationMessage}
        </p>
        <fieldset {disabled} class="m-0 min-w-0 border-0 p-0">
            <Card.Root
                {variant}
                data-state={displayStatus}
                class={cn(
                    variant === 'default' && 'p-0',
                    'w-full transition-[border-color,box-shadow] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-out)] motion-reduce:transition-none data-[state=error]:border-error data-[state=error]:shadow-[0_0_0_calc(var(--border-size)*2)_color-mix(in_srgb,var(--color-error)_25%,transparent)] [&>[data-ui=card-surface]]:p-0'
                )}
            >
                <fieldset class="m-0 flex min-w-0 flex-col border-0 p-0">
                    {@render children?.()}
                </fieldset>
            </Card.Root>
        </fieldset>
    </form>
</div>
