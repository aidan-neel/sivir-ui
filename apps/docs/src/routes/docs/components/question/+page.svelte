<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { QuestionStatus } from '@sivir-ui/svelte/components/question';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import ComposerTakeover from './examples/composer-takeover.svelte';
    import ComposerTakeoverSrc from './examples/composer-takeover.svelte?raw';
    import FreeText from './examples/free-text.svelte';
    import FreeTextSrc from './examples/free-text.svelte?raw';
    import Hero from './examples/hero.svelte';
    import MultipleChoice from './examples/multiple-choice.svelte';
    import MultipleChoiceSrc from './examples/multiple-choice.svelte?raw';
    import Retry from './examples/retry.svelte';
    import RetrySrc from './examples/retry.svelte?raw';
    import {
        changedQuestionProps,
        type QuestionSettings,
        questionCode,
        questionDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('question');

    const statusOptions: {
        value: QuestionStatus;
        label: string;
    }[] = [
        {
            value: 'idle',
            label: 'Idle'
        },
        {
            value: 'submitting',
            label: 'Submitting'
        },
        {
            value: 'error',
            label: 'Error'
        }
    ];

    let settings = $state<QuestionSettings>({
        ...questionDefaults
    });

    const heroCode = $derived(questionCode(settings));
    const changed = $derived(changedQuestionProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Question from '@sivir-ui/svelte/components/question';

    let answer = $state<Question.QuestionAnswer>('');

    async function send(value: Question.QuestionAnswer) {
        await fetch('/api/answers', { method: 'POST', body: JSON.stringify(value) });
    }

    function skip() {
        answer = '';
    }
<\/script>

<Question.Root bind:value={answer} onSubmit={send} onCancel={skip}>
    <Question.Content>
        <Question.Title>Where should I deploy this?</Question.Title>
        <Question.Description>Production needs a second reviewer.</Question.Description>
        <Question.Options>
            <Question.Option value="preview" label="Preview" description="Only your team sees it" />
            <Question.Option value="production" label="Production" />
            <Question.Other />
        </Question.Options>
    </Question.Content>
    <Question.Error />
    <Question.Actions>
        <Question.Cancel />
        <Question.Submit />
    </Question.Actions>
</Question.Root>`;

    const compositionCode = `<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Question from '@sivir-ui/svelte/components/question';

    let step = $state(0);
    let answers = $state<Question.QuestionAnswer[]>(['', []]);
    let sent = $state(false);

    function next() {
        if (step === 0) {
            step = 1;
        } else {
            sent = true;
        }
    }
<\/script>

{#if sent}
    <Message.Root from="user">
        <Message.Content>
            <Question.Answers
                items={[
                    { label: 'Framework', answer: answers[0] },
                    { label: 'Checks', answer: answers[1] }
                ]}
            />
        </Message.Content>
    </Message.Root>
{:else}
    <Question.Root
        type={step === 0 ? 'single' : 'multiple'}
        bind:value={answers[step]}
        onSubmit={next}
    >
        <Question.Progress value={step + 1} max={2} />
        <Question.Content {step}>
            {#if step === 0}
                <Question.Title>Which framework does the project use?</Question.Title>
                <Question.Options>
                    <Question.Option value="Svelte" label="Svelte" />
                    <Question.Option value="React" label="React" />
                    <Question.Other />
                </Question.Options>
            {:else}
                <Question.Title>What should run before each commit?</Question.Title>
                <Question.Options>
                    <Question.Option value="Lint" label="Lint" />
                    <Question.Option value="Types" label="Types" />
                </Question.Options>
            {/if}
        </Question.Content>
        <Question.Actions>
            {#if step > 0}
                <Button variant="quiet" size="sm" onclick={() => (step -= 1)}>Back</Button>
            {/if}
            <Question.Submit label={step === 0 ? 'Next' : 'Send'} />
        </Question.Actions>
    </Question.Root>
{/if}`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="State">
        <PropRow label="Status">
            <PropSegmented
                label="Status"
                size="sm"
                options={statusOptions}
                bind:value={settings.status}
            />
        </PropRow>
        <PropSwitch label="Disabled" bind:checked={settings.disabled} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                A question from the agent takes the place of the composer until it is answered. Ask
                one, or step through several in the same card.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <div class="w-full max-w-2xl">
                    <Hero status={settings.status} disabled={settings.disabled} />
                </div>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>onSubmit</Typography.InlineCode>
            receives the answer. <Typography.InlineCode>type</Typography.InlineCode> is
            <Typography.InlineCode>"single"</Typography.InlineCode>
            by default and gives a string. Use
            <Typography.InlineCode>"multiple"</Typography.InlineCode>
            for a list, or <Typography.InlineCode>"text"</Typography.InlineCode> with
            <Typography.InlineCode>Question.Input</Typography.InlineCode>
            for a written answer. <Typography.InlineCode>Question.Other</Typography.InlineCode> adds
            a row for an answer that is not in the list, and its text arrives like any other answer.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Keys 1 to 9 pick a row, and Escape presses
            <Typography.InlineCode>Question.Cancel</Typography.InlineCode>, which calls
            <Typography.InlineCode>onCancel</Typography.InlineCode>. An answer is required unless
            you pass
            <Typography.InlineCode>{'required={false}'}</Typography.InlineCode>. If sending fails,
            set <Typography.InlineCode>status="error"</Typography.InlineCode>. The message shows
            above the buttons and Submit changes to “Try again”.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="composition" title="Composition">
        <Typography.Text variant="supporting">
            Pass the current index as <Typography.InlineCode>step</Typography.InlineCode> on
            <Typography.InlineCode>Question.Content</Typography.InlineCode>
            and the card slides to the next question. Keep the index and each answer in the parent,
            so Back restores what was chosen.
            <Typography.InlineCode>Question.Progress</Typography.InlineCode>
            marks the current question, and
            <Typography.InlineCode>Question.Answers</Typography.InlineCode>
            lists the answers inside the user's message.
        </Typography.Text>
        <CodeBlock code={compositionCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            The error message sits above
            <Typography.InlineCode>Question.Actions</Typography.InlineCode>. Place
            <Typography.InlineCode>Question.Error</Typography.InlineCode>
            yourself, before Actions, to move it or change its text.
        </Typography.Text>
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="multiple-choice" title="Multiple choice">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>type="multiple"</Typography.InlineCode> to let the user
                pick more than one. Chosen numbers turn into checks.
            </Typography.Text>
            <ComponentPreview code={MultipleChoiceSrc}>
                <div class="w-full max-w-2xl">
                    <MultipleChoice />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="free-text" title="Free text">
            <Typography.Text variant="supporting">
                Use <Typography.InlineCode>type="text"</Typography.InlineCode> with
                <Typography.InlineCode>Question.Input</Typography.InlineCode>
                for an open-ended answer.
            </Typography.Text>
            <ComponentPreview code={FreeTextSrc}>
                <div class="w-full max-w-2xl">
                    <FreeText />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="retry" title="Failed to send">
            <Typography.Text variant="supporting">
                The answer stays selected, so trying again takes one press.
            </Typography.Text>
            <ComponentPreview code={RetrySrc}>
                <div class="w-full max-w-2xl">
                    <Retry />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="composer-takeover" title="Conversation takeover">
            <Typography.Text variant="supporting">
                Render the question in place of
                <Typography.InlineCode>Composer.Card</Typography.InlineCode>
                and keep
                <Typography.InlineCode>Composer.Footer</Typography.InlineCode>
                where it is. The draft lives in the parent, so it survives the swap.
            </Typography.Text>
            <ComponentPreview code={ComposerTakeoverSrc}>
                <div class="w-full max-w-3xl">
                    <ComposerTakeover />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
