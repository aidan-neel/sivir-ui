<script lang="ts">
    import type { QuestionAnswer } from '@sivir-ui/svelte/components/question';
    import * as Question from '@sivir-ui/svelte/components/question';

    let answer = $state<QuestionAnswer>('We kept WELCOME15 because it saves you more.');

    async function save() {
        await new Promise((resolve) => {
            setTimeout(resolve, 900);
        });
    }
</script>

<Question.Root type="text" bind:value={answer} onSubmit={save}>
    <Question.Content>
        <Question.Title>What should the message say?</Question.Title>
        <Question.Input placeholder="Write the message shoppers will see" />
    </Question.Content>
    <Question.Actions>
        <Question.Submit />
    </Question.Actions>
</Question.Root>
