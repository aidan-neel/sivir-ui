<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as RadioGroup from '@sivir-ui/svelte/components/radio-group';
    import { Textarea } from '@sivir-ui/svelte/components/textarea';

    let plan = $state('starter');
    let agreeTerms = $state(false);
    let sendEmails = $state(true);
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Upgrade your subscription</Card.Title>
        <Card.Description>
            You are on the free plan. Upgrade to unlock every feature.
        </Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <div class="grid grid-cols-2 gap-2">
            <Input label="Name" placeholder="Sofia Davis" />
            <Input label="Email" type="email" placeholder="m@example.com" />
        </div>
        <Input label="Card number" placeholder="1234 1234 1234 1234" />
        <RadioGroup.Root bind:value={plan} name="studio-plan">
            <RadioGroup.Item
                value="starter"
                label="Starter plan"
                description="For small teams getting started."
            />
            <RadioGroup.Item
                value="pro"
                label="Pro plan"
                description="More seats, storage, and audit logs."
            />
        </RadioGroup.Root>
        <Textarea label="Notes" placeholder="Anything we should know?" />
        <div class="flex flex-col gap-2">
            <Checkbox bind:checked={agreeTerms} label="I agree to the terms and conditions" />
            <Checkbox bind:checked={sendEmails} label="Send me product updates" />
        </div>
    </Card.Content>
    <Card.Footer class="justify-between">
        <Button variant="ghost">Cancel</Button>
        <Button disabled={!agreeTerms}>Upgrade plan</Button>
    </Card.Footer>
</Card.Root>
