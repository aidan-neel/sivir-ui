import type { QuestionStatus } from '@sivir-ui/svelte/components/question';

export type QuestionSettings = {
    status: QuestionStatus;
    disabled: boolean;
};

export const questionDefaults: QuestionSettings = {
    status: 'idle',
    disabled: false
};

function rootProps(settings: QuestionSettings) {
    const props = ['type={types[step]}', 'bind:value={answers[step]}'];

    if (settings.status !== 'idle') {
        props.push(`status="${settings.status}"`);
    }
    if (settings.disabled) {
        props.push('disabled');
    }
    props.push('onSubmit={next}', 'onCancel={skip}');

    return props
        .map((prop) => {
            return `        ${prop}`;
        })
        .join('\n');
}

export function questionCode(settings: QuestionSettings) {
    return `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import type { QuestionAnswer } from '@sivir-ui/svelte/components/question';
    import * as Question from '@sivir-ui/svelte/components/question';

    const labels = ['Two codes', 'Shown in', 'Message'];

    let step = $state(0);
    let answers = $state<QuestionAnswer[]>(['more', [], '']);
    let sent = $state(false);

    const options = [
        {
            value: 'more',
            label: 'The one that saves more',
            description: 'Best for shoppers'
        },
        {
            value: 'guest',
            label: 'The guest code',
            description: 'It was typed last'
        },
        {
            value: 'saved',
            label: 'The saved code',
            description: 'Nothing changes for them'
        }
    ];
    const places = ['Cart summary', 'Checkout', 'Order email'];
    const types = ['single', 'multiple', 'text'] as const;

    const items = $derived(
        answers
            .map((answer, index) => {
                const option = options.find((candidate) => {
                    return candidate.value === answer;
                });

                return {
                    label: labels[index],
                    answer: option?.label ?? answer
                };
            })
            .filter(({ answer }) => {
                return answer.length > 0;
            })
    );

    function next() {
        if (step === types.length - 1) {
            sent = true;
            return;
        }

        step += 1;
    }

    function skip() {
        answers[step] = types[step] === 'multiple' ? [] : '';
        next();
    }

    function restart() {
        step = 0;
        sent = false;
    }
</script>

{#if sent}
    <div class="flex flex-col items-end gap-1">
        <Message.Root from="user">
            <Message.Content>
                <Question.Answers {items} />
            </Message.Content>
        </Message.Root>
        <Button variant="quiet" size="sm" onclick={restart}>Ask again</Button>
    </div>
{:else}
    <Question.Root
${rootProps(settings)}
    >
        <Question.Progress value={step + 1} max={types.length} />
        <Question.Content {step}>
            {#if step === 0}
                <Question.Title>
                    Which code should win when the saved cart already has one?
                </Question.Title>
                <Question.Options>
                    {#each options as option (option.value)}
                        <Question.Option {...option} />
                    {/each}
                    <Question.Other />
                </Question.Options>
            {:else if step === 1}
                <Question.Title>Where should shoppers see which code was kept?</Question.Title>
                <Question.Options>
                    {#each places as place (place)}
                        <Question.Option value={place} label={place} />
                    {/each}
                </Question.Options>
            {:else}
                <Question.Title>What should the message say?</Question.Title>
                <Question.Input placeholder="We kept WELCOME15 because it saves you more." />
            {/if}
        </Question.Content>
        <Question.Actions>
            <Question.Cancel />
            {#if step > 0}
                <Button variant="quiet" size="sm" onclick={() => (step -= 1)}>Back</Button>
            {/if}
            <Question.Submit label={step === types.length - 1 ? 'Send' : 'Next'} />
        </Question.Actions>
    </Question.Root>
{/if}
`;
}

export function changedQuestionProps(settings: QuestionSettings) {
    const keys: (keyof QuestionSettings)[] = ['status', 'disabled'];

    return keys.filter((key) => {
        return settings[key] !== questionDefaults[key];
    }).length;
}
