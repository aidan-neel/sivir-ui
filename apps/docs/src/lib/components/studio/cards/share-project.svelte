<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as TagInput from '@sivir-ui/svelte/components/tag-input';

    const link = 'https://example.com/p/spring-launch';
    const accessLevels = ['Can view', 'Can comment', 'Can edit'];

    let people = $state(['maya@example.com', 'theo@example.com']);
    let access = $state('Can edit');

    function isEmail(value: string) {
        return /^\S+@\S+\.\S+$/.test(value) || 'Enter a full email address.';
    }
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Share project</Card.Title>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <TagInput.Root bind:tags={people} label="People" validate={isEmail}>
            <TagInput.List />
            <TagInput.Input placeholder="Add an email…" />
        </TagInput.Root>
        <div class="flex items-center justify-between gap-2">
            <Select.Root bind:value={access}>
                <Select.Trigger variant="outline" aria-label="Access">{access}</Select.Trigger>
                <Select.Content>
                    {#each accessLevels as level (level)}
                        <Select.Item value={level} label={level}>{level}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
            <Button disabled={people.length === 0}>Send invites</Button>
        </div>
        <div class="flex items-center gap-1">
            <Input value={link} readonly aria-label="Project link" class="min-w-0 flex-1" />
            <CopyButton text={link} label="Copy project link" />
        </div>
    </Card.Content>
</Card.Root>
