<script lang="ts">
    import GitBranch from '@lucide/svelte/icons/git-branch';
    import Monitor from '@lucide/svelte/icons/monitor';
    import Shield from '@lucide/svelte/icons/shield';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import * as Message from '@sivir-ui/svelte/components/message';
    import type { QuestionAnswer } from '@sivir-ui/svelte/components/question';
    import * as Question from '@sivir-ui/svelte/components/question';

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

    let asking = $state(true);
    let answer = $state<QuestionAnswer>('more');
    let answered = $state('');
    let draft = $state('Add a test for it too');
    let prompts = $state<string[]>([]);

    function send(value: QuestionAnswer) {
        const option = options.find((candidate) => {
            return candidate.value === value;
        });

        answered = option?.label ?? String(value);
        asking = false;
    }

    function prompt(value: string) {
        prompts.push(value);
        draft = '';
    }
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<div class="flex h-[32rem] flex-col gap-3">
    <Conversation.Root class="min-h-0 flex-1">
        <Conversation.Content aria-label="Discount code fix">
            <Message.Root from="user">
                <Message.Content>
                    Guests lose their discount code when they sign in at checkout. Find out why and
                    fix it.
                </Message.Content>
            </Message.Root>
            <Message.Root from="assistant">
                <Message.Content>
                    The fix is simple, but it raises a question. Some shoppers will arrive with two
                    codes, and only one can apply.
                </Message.Content>
                <Message.Signature name="Ada" {avatar} />
            </Message.Root>
            {#if answered}
                <Message.Root from="user">
                    <Message.Content>
                        <Question.Answers items={[{ label: 'Two codes', answer: answered }]} />
                    </Message.Content>
                </Message.Root>
            {/if}
            {#each prompts as text, index (index)}
                <Message.Root from="user">
                    <Message.Content>{text}</Message.Content>
                </Message.Root>
            {/each}
        </Conversation.Content>
        <Conversation.ScrollButton />
    </Conversation.Root>

    <div>
        {#if asking}
            <Question.Root
                bind:value={answer}
                onSubmit={send}
                onCancel={() => {
                    asking = false;
                }}
            >
                <Question.Content>
                    <Question.Title>
                        Which code should win when the saved cart already has one?
                    </Question.Title>
                    <Question.Options>
                        {#each options as option (option.value)}
                            <Question.Option {...option} />
                        {/each}
                        <Question.Other />
                    </Question.Options>
                </Question.Content>
                <Question.Actions>
                    <Question.Cancel />
                    <Question.Submit />
                </Question.Actions>
            </Question.Root>
        {/if}
        <Composer.Root bind:value={draft} onSubmit={prompt}>
            {#if !asking}
                <Composer.Card>
                    <Composer.Input aria-label="Message Ada" placeholder="Message Ada" />
                    <Composer.Toolbar>
                        <Button
                            variant="quiet"
                            size="sm"
                            onclick={() => {
                                asking = true;
                                answered = '';
                            }}
                        >
                            Ask again
                        </Button>
                        <Composer.Submit />
                    </Composer.Toolbar>
                </Composer.Card>
            {/if}
            <Composer.Footer>
                <Button variant="ghost"><Monitor aria-hidden="true" />Local</Button>
                <Button variant="ghost"><GitBranch aria-hidden="true" />fix/guest-discount</Button>
                <Button variant="ghost" class="ms-auto">
                    <Shield aria-hidden="true" />Ask first
                </Button>
            </Composer.Footer>
        </Composer.Root>
    </div>
</div>
