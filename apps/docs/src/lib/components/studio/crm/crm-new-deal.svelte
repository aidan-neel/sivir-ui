<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import { Label } from '@sivir-ui/svelte/components/label';
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import * as Select from '@sivir-ui/svelte/components/select';
    import { ME, OPEN_STAGES, OWNERS, STAGE_LABELS } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';
    import type { NewDeal } from './crm-types.js';
    import StageMark from './stage-mark.svelte';

    const formId = $props.id();
    const crm = getCrm();
    let values = $state(emptyDeal());

    function emptyDeal(): NewDeal {
        return {
            company: '',
            contactName: '',
            title: '',
            value: 0,
            stage: 'qualified',
            owner: ME,
            closes: '2026-12-18'
        };
    }

    function save(event: SubmitEvent) {
        event.preventDefault();

        if (crm.create(values)) {
            values = emptyDeal();
        }
    }
</script>

<Modal.Root bind:open={crm.newDealOpen}>
    <Modal.Content>
        <form id={formId} class="contents" onsubmit={save}>
            <Modal.Header>
                <Modal.Title>New deal</Modal.Title>
            </Modal.Header>
            <Modal.Body
                class="grid grid-cols-1 gap-4 [--size-control-md:calc(var(--size-button-md,var(--sivir-space-10))-var(--size-hairline))] sm:grid-cols-2"
            >
                <Input bind:value={values.company} label="Company" required autocomplete="off" />
                <Input bind:value={values.contactName} label="Contact" autocomplete="off" />
                <Input bind:value={values.title} label="Deal" autocomplete="off" />
                <Input
                    bind:value={
                        () => values.value || '',
                        (value) => {
                            values.value = Number(value) || 0;
                        }
                    }
                    type="number"
                    min={1}
                    step={1}
                    label="Value"
                    aria-label="Value"
                    required
                >
                    {#snippet leading()}
                        $
                    {/snippet}
                </Input>
                <div class="flex flex-col gap-1">
                    <Label>Stage</Label>
                    <Select.Root bind:value={values.stage}>
                        <Select.Trigger class="w-full">
                            <StageMark stage={values.stage} />
                            {STAGE_LABELS[values.stage]}
                        </Select.Trigger>
                        <Select.Content>
                            {#each OPEN_STAGES as stage (stage)}
                                <Select.Item value={stage} label={STAGE_LABELS[stage]}>
                                    <span class="flex items-center gap-2">
                                        <StageMark {stage} />
                                        {STAGE_LABELS[stage]}
                                    </span>
                                </Select.Item>
                            {/each}
                        </Select.Content>
                    </Select.Root>
                </div>
                <div class="flex flex-col gap-1">
                    <Label>Owner</Label>
                    <Select.Root bind:value={values.owner}>
                        <Select.Trigger class="w-full">{values.owner}</Select.Trigger>
                        <Select.Content>
                            {#each OWNERS as owner (owner)}
                                <Select.Item value={owner} label={owner}>{owner}</Select.Item>
                            {/each}
                        </Select.Content>
                    </Select.Root>
                </div>
                <Input bind:value={values.closes} type="date" label="Closes" required />
            </Modal.Body>
            <Modal.Footer>
                <Modal.Close type="button">Cancel</Modal.Close>
                <Button type="submit" form={formId}>Create deal</Button>
            </Modal.Footer>
        </form>
    </Modal.Content>
</Modal.Root>
