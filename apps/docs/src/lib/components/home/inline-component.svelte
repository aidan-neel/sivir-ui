<script lang="ts" module>
    import type { ComponentSlug } from '#lib/component-anatomy.js';

    const INLINE = [
        'avatar',
        'badge',
        'button',
        'checkbox',
        'color-picker',
        'gauge',
        'progress',
        'radio-group',
        'select',
        'shortcut',
        'skeleton',
        'slider',
        'spinner',
        'switch',
        'toggle-group'
    ] as const satisfies readonly ComponentSlug[];

    export type InlineSlug = (typeof INLINE)[number];

    export function isInlineSlug(slug: ComponentSlug): slug is InlineSlug {
        return INLINE.some((inline) => inline === slug);
    }
</script>

<script lang="ts">
    import * as Avatar from '@sivir-ui/svelte/components/avatar';
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import * as ColorPicker from '@sivir-ui/svelte/components/color-picker';
    import * as Gauge from '@sivir-ui/svelte/components/gauge';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import * as RadioGroup from '@sivir-ui/svelte/components/radio-group';
    import * as Select from '@sivir-ui/svelte/components/select';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
    import { Skeleton } from '@sivir-ui/svelte/components/skeleton';
    import { Slider } from '@sivir-ui/svelte/components/slider';
    import { Spinner } from '@sivir-ui/svelte/components/spinner';
    import { Switch } from '@sivir-ui/svelte/components/switch';
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';
    import { ditherAvatar } from './dither-avatar';

    let { slug }: { slug: InlineSlug } = $props();

    const avatars = [
        ditherAvatar(['#d92d4a', '#ff6b4a', '#ffd166']),
        ditherAvatar(['#0b5563', '#2a9d8f', '#b9e4c9']),
        ditherAvatar(['#3b2b8c', '#7b61ff', '#f3a6c8'])
    ];
    const cadences = ['Daily', 'Weekly', 'Monthly'];

    let published = $state(false);
    let checked = $state(true);
    let color = $state('#1c68ff');
    let radio = $state('one');
    let cadence = $state('Weekly');
    let volume = $state(60);
    let enabled = $state(true);
    let range = $state('week');
</script>

{#if slug === 'avatar'}
    <span class="flex -space-x-2.5" aria-hidden="true">
        {#each avatars as src (src)}
            <Avatar.Root class="size-[36px] border-2 border-background">
                <Avatar.Image {src} alt="" />
            </Avatar.Root>
        {/each}
    </span>
{:else if slug === 'badge'}
    <Badge variant="info">Beta</Badge>
{:else if slug === 'button'}
    <Button
        onclick={() => {
            published = !published;
        }}
    >
        {published ? 'Published' : 'Publish'}
    </Button>
{:else if slug === 'checkbox'}
    <Checkbox bind:checked aria-label="Example checkbox" class="items-center" />
{:else if slug === 'color-picker'}
    <ColorPicker.Root
        value={color}
        onValueChange={(value) => {
            color = value;
        }}
    >
        <ColorPicker.Trigger />
        <ColorPicker.Content />
    </ColorPicker.Root>
{:else if slug === 'gauge'}
    <Gauge.Root value={72} size="md" label="Example gauge" />
{:else if slug === 'progress'}
    <span aria-hidden="true">
        <Progress value={62} class="w-[120px]" />
    </span>
{:else if slug === 'radio-group'}
    <RadioGroup.Root
        bind:value={radio}
        name="index-radio"
        class="grid-flow-col [&_label]:items-center"
    >
        <RadioGroup.Item value="one" aria-label="First option" />
        <RadioGroup.Item value="two" aria-label="Second option" />
    </RadioGroup.Root>
{:else if slug === 'select'}
    <Select.Root bind:value={cadence}>
        <Select.Trigger class="w-[112px]" aria-label="Example select">{cadence}</Select.Trigger>
        <Select.Content>
            {#each cadences as option (option)}
                <Select.Item value={option}>{option}</Select.Item>
            {/each}
        </Select.Content>
    </Select.Root>
{:else if slug === 'shortcut'}
    <Shortcut shortcut="cmd+k" class="inline-flex" />
{:else if slug === 'skeleton'}
    <span class="flex flex-col gap-[7px]" aria-hidden="true">
        <Skeleton w={92} h={9} />
        <Skeleton w={60} h={9} />
    </span>
{:else if slug === 'slider'}
    <Slider bind:value={volume} label="Volume" class="w-[160px]" />
{:else if slug === 'spinner'}
    <Spinner size={24} aria-hidden="true" />
{:else if slug === 'switch'}
    <div class="[&>*]:items-center">
        <Switch bind:checked={enabled} aria-label="Example switch" />
    </div>
{:else if slug === 'toggle-group'}
    <div role="group" aria-label="Example range">
        <ToggleGroup.Root type="single" bind:value={range}>
            <ToggleGroup.Item value="day">Day</ToggleGroup.Item>
            <ToggleGroup.Item value="week">Week</ToggleGroup.Item>
        </ToggleGroup.Root>
    </div>
{/if}
