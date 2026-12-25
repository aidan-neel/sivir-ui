<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Select from '@sivir-ui/svelte/components/select';
    import { Textarea } from '@sivir-ui/svelte/components/textarea';

    let issueArea = $state('billing');
    let issueSeverity = $state('medium');
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Report an issue</Card.Title>
        <Card.Description>What area are you having problems with?</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <div class="grid grid-cols-2 gap-2">
            <Select.Root bind:value={issueArea}>
                <Select.Trigger variant="outline" aria-label="Area">
                    {issueArea === 'billing' ? 'Billing' : 'Account'}
                </Select.Trigger>
                <Select.Content>
                    <Select.Item value="billing" label="Billing">Billing</Select.Item>
                    <Select.Item value="account" label="Account">Account</Select.Item>
                </Select.Content>
            </Select.Root>
            <Select.Root bind:value={issueSeverity}>
                <Select.Trigger variant="outline" aria-label="Severity">
                    {issueSeverity === 'high' ? 'High' : issueSeverity === 'low' ? 'Low' : 'Medium'}
                </Select.Trigger>
                <Select.Content>
                    <Select.Item value="low" label="Low">Low</Select.Item>
                    <Select.Item value="medium" label="Medium">Medium</Select.Item>
                    <Select.Item value="high" label="High">High</Select.Item>
                </Select.Content>
            </Select.Root>
        </div>
        <Input label="Subject" placeholder="I need help with…" />
        <Textarea
            label="Description"
            placeholder="Include steps to reproduce, if any."
            autoresize
        />
    </Card.Content>
    <Card.Footer class="justify-between">
        <Button variant="ghost">Cancel</Button>
        <Button>Submit</Button>
    </Card.Footer>
</Card.Root>
