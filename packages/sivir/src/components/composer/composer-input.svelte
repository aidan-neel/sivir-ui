<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerInputProps } from '.';
    import { getComposerContext } from './context.svelte';
    import { splitMentions } from './text';
    import { mentionTone } from './variants';

    let {
        submitOnEnter = true,
        placeholder = 'Message the agent...',
        'aria-label': ariaLabel = 'Message',
        rows = 1,
        mentions = [],
        disabled = false,
        readonly = false,
        class: className,
        element = $bindable(),
        oninput,
        onkeydown,
        oncompositionstart,
        oncompositionend,
        onselect,
        onkeyup,
        onpointerup,
        onfocus,
        onblur,
        onscroll,
        ...rest
    }: ComposerInputProps = $props();

    const context = getComposerContext();
    let composing = false;
    let stacked = $state(false);
    let field = $state<HTMLElement>();
    let mirror = $state<HTMLElement>();

    const voice = $derived(context.voice);
    const interim = $derived.by(() => {
        const text = voice?.interim ?? '';
        const joined = text === '' || context.value === '' || /\s$/.test(context.value);

        return joined ? text : ` ${text}`;
    });
    const segments = $derived(splitMentions(context.value, mentions));
    const highlighted = $derived(
        segments.some((segment) => {
            return segment.mention !== undefined;
        })
    );
    const mirrored = $derived(highlighted || interim !== '');
    const mirroredSegments = $derived.by(() => {
        const settled = segments.map((segment) => {
            return { ...segment, interim: false };
        });

        if (interim === '') {
            return settled;
        }

        return [
            ...settled,
            { text: interim, start: context.value.length, mention: undefined, interim: true }
        ];
    });
    const textClass = $derived(
        cn(
            className,
            'min-h-14 max-h-60 w-full bg-transparent px-4 pt-3.5 pb-2.5 [font-size:var(--font-size-body)] leading-relaxed [[data-ui=attachment-list]:not([hidden])+[data-ui=composer-field]:not([data-stacked])>&]:ps-2'
        )
    );

    function wrapsBesideAttachments(target: HTMLTextAreaElement) {
        const beside = field?.previousElementSibling?.matches(
            '[data-ui="attachment-list"]:not([hidden])'
        );

        if (!beside) {
            return false;
        }

        const style = getComputedStyle(target);
        const lineHeight = Number.parseFloat(style.lineHeight);
        const padding =
            Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom);

        target.style.minHeight = '0px';
        const contentHeight = target.scrollHeight - padding;
        target.style.minHeight = '';

        return contentHeight > lineHeight * 1.5;
    }

    function resize(target = element) {
        if (!target) {
            return;
        }
        target.style.height = 'auto';
        if (target.value === '') {
            stacked = false;
        } else if (!stacked && wrapsBesideAttachments(target)) {
            stacked = true;
        }
        const maxHeight = Number.parseFloat(getComputedStyle(target).maxHeight);
        const height = Number.isFinite(maxHeight)
            ? Math.min(target.scrollHeight, maxHeight)
            : target.scrollHeight;
        target.style.height = `${height}px`;
        target.style.overflowY = target.scrollHeight > height ? 'auto' : 'hidden';
        if (voice) {
            target.scrollTop = target.scrollHeight;
        }
        alignMirror(target);
    }

    function alignMirror(target: HTMLTextAreaElement) {
        if (!mirror) {
            return;
        }
        mirror.style.width = `${target.clientWidth}px`;
        mirror.scrollTop = target.scrollTop;
    }

    function trackCaret(target: HTMLTextAreaElement) {
        const collapsed = target.selectionStart === target.selectionEnd;

        context.caret = collapsed && !context.voice ? target.selectionStart : undefined;
    }

    function register(target: HTMLTextAreaElement) {
        context.input = target;

        return () => {
            context.input = undefined;
            context.caret = undefined;
        };
    }

    function selectAdjacentMention(target: HTMLTextAreaElement, key: string) {
        const caret = target.selectionStart;

        if (caret !== target.selectionEnd) {
            return;
        }

        const adjacent = segments.find((segment) => {
            const edge = key === 'Backspace' ? segment.start + segment.text.length : segment.start;

            return segment.mention !== undefined && edge === caret;
        });

        if (adjacent) {
            target.setSelectionRange(adjacent.start, adjacent.start + adjacent.text.length);
        }
    }

    function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLTextAreaElement }) {
        onkeydown?.(event);

        if (event.defaultPrevented || composing || event.isComposing || event.keyCode === 229) {
            return;
        }

        if (context.voice) {
            if (context.voice.handleKey(event)) {
                event.preventDefault();
                event.stopPropagation();
            }
            return;
        }

        const plain = !event.metaKey && !event.ctrlKey && !event.altKey;

        if (plain && context.menu?.handleKey(event)) {
            event.preventDefault();
            event.stopPropagation();
            return;
        }

        if (plain && !event.shiftKey && (event.key === 'Backspace' || event.key === 'Delete')) {
            selectAdjacentMention(event.currentTarget, event.key);
            return;
        }

        if (submitOnEnter && event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            context.submit();
        }
    }

    function observeSize(target: HTMLTextAreaElement) {
        let width = target.clientWidth;
        const observer = new ResizeObserver(() => {
            const nextWidth = target.clientWidth;
            if (nextWidth === width) {
                return;
            }
            width = nextWidth;
            resize(target);
        });
        observer.observe(target);
        return () => observer.disconnect();
    }

    $effect(() => {
        context.value;
        interim;
        mirror;
        resize();
    });
</script>

<div
    bind:this={field}
    data-ui="composer-field"
    data-stacked={stacked || undefined}
    class="relative w-full min-w-0 [[data-ui=attachment-list]:not([hidden])+&:not([data-stacked])]:w-auto [[data-ui=attachment-list]:not([hidden])+&:not([data-stacked])]:min-w-48 [[data-ui=attachment-list]:not([hidden])+&:not([data-stacked])]:flex-1"
>
    {#if mirrored}
        <div
            bind:this={mirror}
            data-ui="composer-mentions"
            aria-hidden="true"
            class={cn(
                (context.disabled || disabled) && 'opacity-[var(--opacity-disabled)]',
                textClass,
                // token-lint-disable-next-line no-literal-length: matches the global 16px mobile textarea size
                'pointer-events-none absolute inset-y-0 start-0 max-h-none overflow-hidden whitespace-pre-wrap [overflow-wrap:break-word] after:inline-block after:content-[""] max-md:text-[16px]'
            )}
        >
            {#each mirroredSegments as segment}
                {#if segment.mention}
                    {@const Icon = segment.mention.icon}
                    <span
                        data-ui="composer-mention"
                        data-tone={segment.mention.tone ?? 'neutral'}
                        class={cn(
                            mentionTone({ tone: segment.mention.tone }),
                            '-mx-0.5 box-decoration-clone rounded-[var(--radius-sm)] px-0.5 py-0.5'
                        )}
                        >{#if Icon}
                            <span class="relative"
                                ><span class="opacity-0">{segment.text.slice(0, 1)}</span
                                ><span class="absolute inset-0 grid place-items-center"
                                    ><Icon size={13} /></span
                                ></span
                            >{segment.text.slice(1)}
                        {:else}
                            {segment.text}
                        {/if}</span
                    >
                {:else if segment.interim}
                    <span data-ui="composer-interim" class="text-foreground-muted"
                        >{segment.text}</span
                    >
                {:else}
                    {segment.text}
                {/if}
            {/each}
        </div>
    {/if}
    <textarea
        bind:this={element}
        {@attach observeSize}
        {@attach register}
        {...rest}
        data-ui="composer-input"
        data-state={context.status}
        value={context.value + interim}
        placeholder={voice?.message ?? placeholder}
        aria-label={ariaLabel}
        aria-busy={context.status === 'submitting'}
        aria-autocomplete={context.menu ? 'list' : undefined}
        aria-controls={context.menu?.id}
        aria-activedescendant={context.menu?.activeId}
        {rows}
        disabled={context.disabled || disabled}
        readonly={context.status === 'submitting' || voice !== undefined || readonly}
        oninput={(event) => {
            context.value = event.currentTarget.value;
            trackCaret(event.currentTarget);
            resize();
            oninput?.(event);
        }}
        onkeydown={handleKeydown}
        onkeyup={(event) => {
            trackCaret(event.currentTarget);
            onkeyup?.(event);
        }}
        onpointerup={(event) => {
            trackCaret(event.currentTarget);
            onpointerup?.(event);
        }}
        onselect={(event) => {
            trackCaret(event.currentTarget);
            onselect?.(event);
        }}
        onfocus={(event) => {
            trackCaret(event.currentTarget);
            onfocus?.(event);
        }}
        onblur={(event) => {
            context.caret = undefined;
            onblur?.(event);
        }}
        onscroll={(event) => {
            alignMirror(event.currentTarget);
            onscroll?.(event);
        }}
        oncompositionstart={(event) => {
            composing = true;
            oncompositionstart?.(event);
        }}
        oncompositionend={(event) => {
            composing = false;
            oncompositionend?.(event);
        }}
        class={cn(
            voice?.status === 'error' && 'placeholder:text-error',
            mirrored && 'text-transparent caret-foreground selection:bg-primary/25',
            textClass,
            'relative block resize-none [field-sizing:content] overflow-y-hidden text-foreground outline-none placeholder:text-foreground-muted disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)] read-only:cursor-default'
        )}
    ></textarea>
</div>
