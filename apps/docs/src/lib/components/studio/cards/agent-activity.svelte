<script lang="ts">
    import Pencil from '@lucide/svelte/icons/pencil';
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import * as Typography from '@sivir-ui/svelte/components/typography';
</script>

{#snippet pencil()}
    <Pencil />
{/snippet}

{#snippet terminal()}
    <Terminal />
{/snippet}

<Card.Root>
    <Card.Header>
        <Card.Title>Fix the flaky checkout test</Card.Title>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <Reasoning.Root duration={6} open>
            <Reasoning.Trigger />
            <Reasoning.Content>
                <Reasoning.Steps>
                    <Reasoning.Step title="Ran the suite 20 times">
                        Two runs failed, both on the same assertion.
                    </Reasoning.Step>
                    <Reasoning.Step title="Compared the failing runs">
                        The clock moved past midnight between two reads.
                    </Reasoning.Step>
                </Reasoning.Steps>
            </Reasoning.Content>
        </Reasoning.Root>
        <Tool.Root duration={32} value="edit">
            <Tool.Strip>
                <Tool.Call value="edit" action="Edited" target="checkout.test.ts" icon={pencil} />
                <Tool.Call action="Ran" target="bun test checkout" icon={terminal} />
                <Tool.Time />
            </Tool.Strip>
        </Tool.Root>
        <Typography.Text>
            The test now reads the time once. It passed 50 runs in a row.
        </Typography.Text>
    </Card.Content>
</Card.Root>
