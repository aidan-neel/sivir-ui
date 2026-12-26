<script lang="ts">
    import type { QuestionAnswer, QuestionStatus } from '@sivir-ui/svelte/components/question';
    import * as Question from '@sivir-ui/svelte/components/question';

    let answer = $state<QuestionAnswer>('more');
    let status = $state<QuestionStatus>('error');

    async function send() {
        const retry = status === 'error';

        await new Promise((resolve) => {
            setTimeout(resolve, 900);
        });
        status = retry ? 'idle' : 'error';
    }
</script>

<Question.Root bind:value={answer} {status} onSubmit={send}>
    <Question.Content>
        <Question.Title>Which code should win when the saved cart already has one?</Question.Title>
        <Question.Options>
            <Question.Option
                value="more"
                label="The one that saves more"
                description="Best for shoppers"
            />
            <Question.Option value="guest" label="The guest code" description="It was typed last" />
            <Question.Option
                value="saved"
                label="The saved code"
                description="Nothing changes for them"
            />
        </Question.Options>
    </Question.Content>
    <Question.Actions>
        <Question.Submit />
    </Question.Actions>
</Question.Root>
