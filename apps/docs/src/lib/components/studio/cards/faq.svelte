<script lang="ts">
    import * as Accordion from '@sivir-ui/svelte/components/accordion';
    import * as Card from '@sivir-ui/svelte/components/card';

    const questions = [
        {
            value: 'shipping',
            title: 'When will my order arrive?',
            answer: 'Orders ship within one business day and arrive in five to seven days.'
        },
        {
            value: 'returns',
            title: 'Can I return an item?',
            answer: 'Send it back within 30 days in its original packaging for a full refund.'
        },
        {
            value: 'warranty',
            title: 'Is there a warranty?',
            answer: 'Every order is covered for two years against defects.'
        }
    ];

    let open = $state('shipping');
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Orders and returns</Card.Title>
    </Card.Header>
    <Card.Content>
        <Accordion.Root type="single" bind:value={open}>
            {#each questions as question (question.value)}
                <Accordion.Item value={question.value}>
                    <Accordion.Trigger>{question.title}</Accordion.Trigger>
                    <Accordion.Content>{question.answer}</Accordion.Content>
                </Accordion.Item>
            {/each}
        </Accordion.Root>
    </Card.Content>
</Card.Root>
