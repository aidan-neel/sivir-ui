<script lang="ts" generics="Value extends string">
    let {
        label,
        value,
        options,
        onChange,
        class: className
    }: {
        label: string;
        value: Value;
        options: readonly {
            value: Value;
            label: string;
        }[];
        onChange: (value: Value) => void;
        class?: string;
    } = $props();

    const name = $props.id();
</script>

<div
    role="radiogroup"
    aria-label={label}
    class={['inline-flex shrink-0 gap-0.5 rounded-[11px] bg-foreground/[0.06] p-0.5', className]}
>
    {#each options as option (option.value)}
        <label
            class="flex h-[30px] cursor-[var(--ui-cursor-interactive)] items-center justify-center rounded-[9px] px-3 font-medium text-foreground-muted transition-[background-color,color,box-shadow] duration-150 select-none hover:text-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.08)] has-focus-visible:shadow-[var(--focus-ring)] dark:has-checked:bg-white/[0.12]"
        >
            <input
                type="radio"
                {name}
                value={option.value}
                checked={option.value === value}
                class="sr-only"
                onchange={() => {
                    onChange(option.value);
                }}
            />
            {option.label}
        </label>
    {/each}
</div>
