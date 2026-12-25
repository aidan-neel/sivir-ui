<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import * as Typography from '@sivir-ui/svelte/components/typography';
</script>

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
        <Tool.Root>
            <Tool.Trigger summary="Edited 1 file, ran tests" />
            <Tool.Content>
                <Tool.Call action="Edited" target="checkout.test.ts" />
                <Tool.Call action="Ran" target="bun test checkout" />
            </Tool.Content>
        </Tool.Root>
        <Typography.Text>
            The test now reads the time once. It passed 50 runs in a row.
        </Typography.Text>
    </Card.Content>
</Card.Root>
