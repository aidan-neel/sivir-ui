<script lang="ts">
    import type { FontOption } from '#lib/studio/studio-fonts.js';

    let {
        label,
        value,
        options,
        inherited,
        onChange
    }: {
        label: string;
        value: string;
        options: FontOption[];
        /** The body font, which the option that follows it is previewed in. */
        inherited: string;
        onChange: (value: string) => void;
    } = $props();

    const name = $props.id();
    let list = $state<HTMLElement>();

    $effect(() => {
        const checked = list?.querySelector<HTMLElement>('[data-checked]');

        if (!list || !checked) {
            return;
        }

        const start = checked.offsetLeft;
        const end = start + checked.offsetWidth;

        if (start < list.scrollLeft || end > list.scrollLeft + list.clientWidth) {
            list.scrollLeft = start - (list.clientWidth - checked.offsetWidth) / 2;
        }
    });

    function scrollSideways(event: WheelEvent & { currentTarget: HTMLElement }) {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
            return;
        }

        event.preventDefault();
        event.currentTarget.scrollLeft += event.deltaY;
    }
</script>

<div
    bind:this={list}
    role="radiogroup"
    aria-label={label}
    class="hide-scrollbar-all relative -mx-4 flex gap-2 overflow-x-auto scroll-smooth px-4 py-0.5 motion-reduce:scroll-auto"
    onwheel={scrollSideways}
>
    {#each options as option (option.value)}
        {@const checked = option.value === value}
        <label
            data-checked={checked ? '' : undefined}
            class="flex h-[88px] w-[104px] shrink-0 cursor-[var(--ui-cursor-interactive)] flex-col items-center justify-center gap-1.5 rounded-xl bg-foreground/[0.045] px-2 text-foreground/75 transition-[background-color,box-shadow] duration-100 hover:bg-foreground/[0.07] has-checked:bg-background has-checked:text-foreground has-checked:shadow-[inset_0_0_0_1.5px_var(--color-foreground)] has-focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-foreground),var(--focus-ring)]"
        >
            <input
                type="radio"
                {name}
                value={option.value}
                {checked}
                class="sr-only"
                onchange={() => {
                    onChange(option.value);
                }}
            />
            <span
                aria-hidden="true"
                class="text-[30px] leading-[34px] font-medium tracking-[-0.03em] text-foreground"
                style:font-family={option.value.startsWith('var(') ? inherited : option.value}
            >
                Ag
            </span>
            <span class="w-full truncate text-center text-xs">{option.label}</span>
        </label>
    {/each}
</div>
