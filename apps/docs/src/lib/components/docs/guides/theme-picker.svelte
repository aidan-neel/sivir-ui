<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import { Label } from '@sivir-ui/svelte/components/label';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import { Switch } from '@sivir-ui/svelte/components/switch';
    import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';

    let { slug = $bindable('sivir') }: { slug?: string } = $props();

    const SPENT = 640;
    const DEFAULT_LIMIT = '1000';

    const id = $props.id();

    let limit = $state(DEFAULT_LIMIT);
    let savedLimit = $state(Number(DEFAULT_LIMIT));
    let alerts = $state(true);
    let confirmed = $state(false);

    const parsedLimit = $derived(Number(limit));
    const validLimit = $derived(limit.trim() !== '' && parsedLimit >= SPENT);
    const hint = $derived.by(() => {
        if (!validLimit) {
            return `Enter ${dollars(SPENT)} or more, the amount already spent`;
        }

        return confirmed ? 'Saved' : 'Resets on the first of each month';
    });

    function dollars(value: number) {
        return `$${value.toLocaleString('en-US')}`;
    }

    function save(event: SubmitEvent) {
        event.preventDefault();

        if (validLimit) {
            savedLimit = parsedLimit;
            confirmed = true;
        }
    }

    function cancel() {
        limit = String(savedLimit);
        confirmed = false;
    }
</script>

<div class="grid gap-5 md:grid-cols-[168px_minmax(0,1fr)] md:gap-6">
    <fieldset
        class="m-0 grid min-w-0 grid-cols-2 content-start gap-x-2 gap-y-0.5 border-0 p-0 md:grid-cols-1"
    >
        <legend class="sr-only">Preset</legend>
        {#each builtInThemePresets as preset (preset.slug)}
            <label
                class="flex cursor-pointer items-center gap-3 rounded-[12px] p-1.5 text-[14px] text-foreground-muted transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground has-checked:bg-secondary/70 has-checked:text-foreground has-focus-visible:shadow-[var(--focus-ring)] motion-reduce:transition-none"
            >
                <input
                    type="radio"
                    name={`${id}-preset`}
                    value={preset.slug}
                    bind:group={slug}
                    class="sr-only"
                />
                <span
                    aria-hidden="true"
                    data-theme-stage={preset.slug}
                    class="grid size-[30px] shrink-0 place-items-center rounded-[7px] bg-primary font-sans text-[13px] leading-none [font-weight:600] text-[var(--color-on-primary)]"
                    >Aa</span
                >
                <span class="[font-weight:500]">{preset.name}</span>
            </label>
        {/each}
    </fieldset>

    <div
        data-theme-stage={slug}
        class="grid min-h-[400px] place-items-center rounded-[18px] border border-border bg-background p-4 font-sans text-sm leading-[var(--leading-body)] [font-weight:var(--font-weight-body)] text-foreground sm:p-8"
    >
        <form
            onsubmit={save}
            aria-label="Spending limit example"
            class="flex w-full max-w-[380px] flex-col gap-6 rounded-[var(--radius-xl)] border-[length:var(--border-size)] border-border bg-card p-6 shadow-[var(--elevation-1)]"
        >
            <div class="flex flex-col gap-3">
                <div class="flex items-baseline justify-between gap-4">
                    <p
                        class="m-0 font-header text-header [font-weight:var(--font-weight-header)] [letter-spacing:var(--tracking-header)]"
                    >
                        Spending limit
                    </p>
                    <p class="m-0 text-foreground-muted tabular-nums">
                        {dollars(SPENT)}
                        of {dollars(savedLimit)}
                    </p>
                </div>
                <div role="group" aria-label="Spent this month">
                    <Progress value={SPENT} max={savedLimit} />
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <Label for={`${id}-limit`}>Monthly limit</Label>
                <Input
                    id={`${id}-limit`}
                    type="text"
                    inputmode="numeric"
                    autocomplete="off"
                    bind:value={limit}
                    aria-invalid={!validLimit}
                    aria-describedby={`${id}-limit-hint`}
                    oninput={() => {
                        confirmed = false;
                    }}
                >
                    {#snippet leading()}
                        $
                    {/snippet}
                </Input>
                <p
                    id={`${id}-limit-hint`}
                    aria-live="polite"
                    class="m-0 text-label text-foreground-muted"
                >
                    {hint}
                </p>
            </div>

            <Switch bind:checked={alerts} label="Email me at 80%" />

            <div class="flex justify-end gap-2">
                <Button type="button" variant="outline" onclick={cancel}>Cancel</Button>
                <Button type="submit" disabled={!validLimit}>Save</Button>
            </div>
        </form>
    </div>
</div>
