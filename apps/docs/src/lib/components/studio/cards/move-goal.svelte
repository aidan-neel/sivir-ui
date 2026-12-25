<script lang="ts">
    import Minus from '@lucide/svelte/icons/minus';
    import Plus from '@lucide/svelte/icons/plus';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Typography from '@sivir-ui/svelte/components/typography';

    const goalBars = [62, 48, 34, 51, 39, 56, 44, 50, 63, 41, 55, 37, 68];

    let calorieGoal = $state(350);

    function adjustGoal(delta: number) {
        calorieGoal = Math.min(Math.max(calorieGoal + delta, 100), 900);
    }
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Move goal</Card.Title>
        <Card.Description>Set your daily activity goal.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-5">
        <div class="flex items-center justify-between gap-4">
            <Button
                variant="outline"
                size="icon"
                class="rounded-full"
                aria-label="Decrease goal"
                disabled={calorieGoal <= 100}
                onclick={() => {
                    adjustGoal(-10);
                }}
            >
                <Minus size={14} />
            </Button>
            <div class="flex flex-col items-center">
                <span class="text-4xl font-semibold tracking-tight tabular-nums">
                    {calorieGoal}
                </span>
                <Typography.Metadata>Calories per day</Typography.Metadata>
            </div>
            <Button
                variant="outline"
                size="icon"
                class="rounded-full"
                aria-label="Increase goal"
                disabled={calorieGoal >= 900}
                onclick={() => {
                    adjustGoal(10);
                }}
            >
                <Plus size={14} />
            </Button>
        </div>
        <div class="flex h-16 items-end gap-1" aria-hidden="true">
            {#each goalBars as bar, index (index)}
                <div
                    class="flex-1 rounded-[var(--radius-sm)] bg-primary/80"
                    style:height={`${bar + (calorieGoal - 350) / 12}%`}
                ></div>
            {/each}
        </div>
    </Card.Content>
    <Card.Footer>
        <Button variant="secondary" class="w-full">Set goal</Button>
    </Card.Footer>
</Card.Root>
