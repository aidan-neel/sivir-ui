<script lang="ts">
    import type { QuestionAnswer } from '@sivir-ui/svelte/components/question';
    import * as Question from '@sivir-ui/svelte/components/question';

    let answer = $state<QuestionAnswer>(['Cart summary', 'Checkout']);

    async function save() {
        await new Promise((resolve) => {
            setTimeout(resolve, 900);
        });
    }
</script>

<Question.Root type="multiple" bind:value={answer} onSubmit={save}>
    <Question.Content>
        <Question.Title>Where should shoppers see which code was kept?</Question.Title>
        <Question.Options>
            <Question.Option value="Cart summary" label="Cart summary" />
            <Question.Option value="Checkout" label="Checkout" />
            <Question.Option value="Order email" label="Order email" />
            <Question.Other placeholder="Somewhere else" />
        </Question.Options>
    </Question.Content>
    <Question.Actions>
        <Question.Submit />
    </Question.Actions>
</Question.Root>
