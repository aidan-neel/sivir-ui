<script lang="ts">
    let {
        label,
        value,
        min,
        max,
        step,
        format = String,
        onChange
    }: {
        label: string;
        value: number;
        min: number;
        max: number;
        step: number;
        /** Spells the value with its unit for assistive technology. */
        format?: (value: number) => string;
        onChange: (value: number) => void;
    } = $props();

    const progress = $derived(
        max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0
    );
    const text = $derived(String(Number(value.toFixed(3))));

    function commit(next: number) {
        if (Number.isFinite(next)) {
            onChange(Math.min(max, Math.max(min, Number(next.toFixed(4)))));
        }
    }

    function commitText(input: HTMLInputElement) {
        commit(Number.parseFloat(input.value));
        input.value = text;
    }

    function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
        if (event.key === 'Enter') {
            commitText(event.currentTarget);
            event.currentTarget.select();
            return;
        }

        if (event.key === 'Escape') {
            event.stopPropagation();
            event.currentTarget.value = text;
            event.currentTarget.blur();
            return;
        }

        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            const direction = event.key === 'ArrowUp' ? 1 : -1;

            commit(value + direction * step * (event.shiftKey ? 10 : 1));
        }
    }
</script>

<span class="grid min-w-0 grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-2">
    <input
        type="range"
        aria-label={label}
        aria-valuetext={format(value)}
        {min}
        {max}
        {step}
        {value}
        style:--fill={`calc(7px + (100% - 14px) * ${progress})`}
        class="peer h-6 w-full min-w-0 cursor-[var(--ui-cursor-interactive)] appearance-none bg-transparent focus-visible:outline-none [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.16),0_1px_2px_rgb(0_0_0/0.18)] [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[linear-gradient(to_right,var(--color-foreground)_var(--fill),color-mix(in_oklab,var(--color-foreground)_13%,transparent)_var(--fill))] [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-foreground)_var(--fill),color-mix(in_oklab,var(--color-foreground)_13%,transparent)_var(--fill))] [&::-webkit-slider-thumb]:mt-[-5px] [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.16),0_1px_2px_rgb(0_0_0/0.18)] focus-visible:[&::-moz-range-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.3),0_0_0_4px_color-mix(in_oklab,var(--color-foreground)_24%,transparent)] focus-visible:[&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.3),0_0_0_4px_color-mix(in_oklab,var(--color-foreground)_24%,transparent)]"
        oninput={(event) => {
            commit(event.currentTarget.valueAsNumber);
        }}
    />
    <input
        type="text"
        inputmode="decimal"
        aria-label={`${label} value`}
        value={text}
        class="h-7 w-full min-w-0 rounded-lg bg-transparent px-1.5 text-right tabular-nums transition-colors duration-100 hover:bg-foreground/[0.05] focus:bg-foreground/[0.07] focus:outline-none"
        onfocus={(event) => {
            event.currentTarget.select();
        }}
        onchange={(event) => {
            commitText(event.currentTarget);
        }}
        onkeydown={handleKeydown}
    />
</span>
