<script lang="ts">
    import type { QuestionAnswer } from '@sivir-ui/svelte/components/question';
    import * as Question from '@sivir-ui/svelte/components/question';

    let answer = $state<QuestionAnswer>('quarter');

    async function exportOrders() {
        await new Promise((resolve) => {
            setTimeout(resolve, 900);
        });
    }
</script>

<div>
    <Question.Root bind:value={answer} required onSubmit={exportOrders}>
        <Question.Content>
            <Question.Title>Which orders should the export include?</Question.Title>
            <Question.Options>
                <Question.Option value="month" label="Last 30 days" description="12,400 orders" />
                <Question.Option value="quarter" label="This quarter" description="41,000 orders" />
                <Question.Option value="all" label="All orders" description="184,000 orders" />
            </Question.Options>
        </Question.Content>
        <Question.Actions>
            <Question.Cancel>Skip</Question.Cancel>
            <Question.Submit label="Export" />
        </Question.Actions>
    </Question.Root>
</div>
