<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Question from '@sivir-ui/svelte/components/question';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    const options = [
        {
            value: 'last month',
            label: 'Last month',
            description: '12,400 orders'
        },
        {
            value: 'this quarter',
            label: 'This quarter',
            description: '41,000 orders, including refunds'
        },
        {
            value: 'all time',
            label: 'All time',
            description: '184,000 orders, exported in the background'
        }
    ];

    let answer = $state<Question.QuestionAnswer>('last month');
    let submitted = $state(false);

    const choice = $derived(options.find((option) => option.value === answer) ?? options[0]);
    const count = $derived(choice.description.split(' ')[0]);

    function submit() {
        submitted = true;
    }

    function reset() {
        submitted = false;
    }
</script>

<div class="flex min-h-[340px] flex-col gap-5">
    <Message.Root from="user">
        <Message.Content class="bg-card">Export our orders for the finance team.</Message.Content>
    </Message.Root>

    <Tool.Root duration={4}>
        <Tool.Trigger summary="Checked the orders table" />
        <Tool.Content>
            <Tool.Call action="Read" target="schema/orders.sql" />
            <Tool.Call action="Counted" target="orders by month" />
        </Tool.Content>
    </Tool.Root>

    {#if submitted}
        <Message.Root from="assistant">
            <Message.Content>
                Exporting {count} orders from {choice.label.toLowerCase()}. I’ll post the file here
                when it’s ready.
            </Message.Content>
        </Message.Root>
        <Button variant="outline" class="self-start" onclick={reset}>Change the range</Button>
    {:else}
        <Question.Root variant="inset" bind:value={answer} required onSubmit={submit}>
            <Question.Content>
                <Question.Title>Which orders should it include?</Question.Title>
                <Question.Options>
                    {#each options as option (option.value)}
                        <Question.Option {...option} />
                    {/each}
                </Question.Options>
            </Question.Content>
            <Question.Actions>
                <Question.Submit label="Export orders" />
            </Question.Actions>
        </Question.Root>
    {/if}
</div>
