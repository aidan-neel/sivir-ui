<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { QuestionStatus } from '@sivir-ui/svelte/components/question';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewOptions,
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
    import {
        changedQuestionProps,
        type QuestionSettings,
        type QuestionVariant,
        questionCode,
        questionDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('question');

    const variantOptions: {
        value: QuestionVariant;
        label: string;
    }[] = [
        {
            value: 'default',
            label: 'Default'
        },
        {
            value: 'inset',
            label: 'Inset'
        }
    ];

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
    let outcome = $state('Waiting for an answer');

    function deploy(environment: Question.QuestionAnswer) {
        outcome = \`Deploying to \${environment}\`;
    }

    function skip() {
        outcome = 'Question skipped';
    }
<\/script>

<Question.Root variant="inset" bind:value={answer} onSubmit={deploy} onCancel={skip}>
    <Question.Content>
        <Question.Title>Which environment should I deploy to?</Question.Title>
        <Question.Description>Production deploys need a second reviewer.</Question.Description>
        <Question.Options>
            <Question.Option value="preview" label="Preview" />
            <Question.Option value="production" label="Production" />
        </Question.Options>
    </Question.Content>
    <Question.Actions>
        <Question.Cancel>Skip question</Question.Cancel>
        <Question.Submit />
    </Question.Actions>
</Question.Root>

<p role="status">{outcome}</p>`;

    const compositionCode = `<script lang="ts">
    import * as Question from '@sivir-ui/svelte/components/question';

    const questions = [
        {
            title: 'Which framework does the project use?',
            options: [
                { value: 'svelte', label: 'Svelte' },
                { value: 'react', label: 'React' }
            ]
        },
        {
            title: 'Which package manager should I use?',
            options: [
                { value: 'bun', label: 'Bun' },
                { value: 'pnpm', label: 'pnpm' }
            ]
        }
    ];

    let index = $state(0);
    let answers = $state<Question.QuestionAnswer[]>(['', '']);
    const question = $derived(questions[index]);

    function next() {
        if (index < questions.length - 1) {
            index += 1;
        }
    }

    function back(event: MouseEvent) {
        event.preventDefault();
        index -= 1;
    }
<\/script>

<Question.Root variant="inset" bind:value={answers[index]} onSubmit={next}>
    <Question.Content step={index}>
        <Question.Title>{question.title}</Question.Title>
        <Question.Options>
            {#each question.options as option (option.value)}
                <Question.Option {...option} />
            {/each}
        </Question.Options>
    </Question.Content>
    <Question.Actions class="justify-between">
        <Question.Cancel disabled={index === 0} onclick={back}>Back</Question.Cancel>
        <Question.Submit label={index === questions.length - 1 ? 'Finish' : 'Next'} />
    </Question.Actions>
</Question.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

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

<div data-docs-page class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                The question, its answer controls, and the cancel and submit buttons render inside a
                Card. Ask one question, or step through several in the same card.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} controls={heroControls} props={heroProps} {changed}>
            <div class="w-full max-w-xl">
                <Hero
                    variant={settings.variant}
                    status={settings.status}
                    disabled={settings.disabled}
                />
            </div>
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            <Typography.InlineCode>onSubmit</Typography.InlineCode>
            is required and receives the answer.
            <Typography.InlineCode>onCancel</Typography.InlineCode>
            runs when
            <Typography.InlineCode>Question.Cancel</Typography.InlineCode>
            is pressed. <Typography.InlineCode>type</Typography.InlineCode> defaults to
            <Typography.InlineCode>"single"</Typography.InlineCode>
            and answers with a string; use
            <Typography.InlineCode>"multiple"</Typography.InlineCode>
            for a string array or
            <Typography.InlineCode>"text"</Typography.InlineCode>
            with
            <Typography.InlineCode>Question.Input</Typography.InlineCode>. An answer is required
            unless you pass <Typography.InlineCode>{'required={false}'}</Typography.InlineCode>,
            async handlers are awaited, and keys 1 through 9 pick options.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <section id="composition" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Composition</Typography.H2>
        <Typography.Text variant="supporting">
            <Typography.InlineCode>variant="inset"</Typography.InlineCode>
            on
            <Typography.InlineCode>Question.Root</Typography.InlineCode>
            places the content on a recessed surface inside the Card frame. The default variant is a
            plain Card. Place
            <Typography.InlineCode>Question.Actions</Typography.InlineCode>
            after
            <Typography.InlineCode>Question.Content</Typography.InlineCode>
            to keep the buttons in the footer.
            <Typography.InlineCode>Question.Description</Typography.InlineCode>
            and
            <Typography.InlineCode>Question.Actions</Typography.InlineCode>
            are optional.
        </Typography.Text>
        <CodeBlock code={compositionCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Pass the current index as <Typography.InlineCode>step</Typography.InlineCode> on
            <Typography.InlineCode>Question.Content</Typography.InlineCode>
            to slide between questions in the direction of travel; the motion follows the theme's
            step tokens and turns off under reduced motion. Content does not store answers, so keep
            the index and each answer in the parent. When Cancel acts as Back, call
            <Typography.InlineCode>event.preventDefault()</Typography.InlineCode>
            so the Root's
            <Typography.InlineCode>onCancel</Typography.InlineCode>
            does not run, and key the Root per question if you mix answer types.
        </Typography.Text>
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="multiple-choice" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Multiple choice</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>type="multiple"</Typography.InlineCode> to let the user
                pick more than one option.
            </Typography.Text>
            <ComponentPreview code={MultipleChoiceSrc}>
                <div class="w-full max-w-2xl">
                    <MultipleChoice />
                </div>
            </ComponentPreview>
        </div>

        <div id="free-text" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Free text</Typography.H3>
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
        </div>

        <div id="composer-takeover" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Conversation takeover</Typography.H3>
            <Typography.Text variant="supporting">
                Render the question in place of the composer, keeping the draft in the parent so it
                survives the swap.
            </Typography.Text>
            <ComponentPreview code={ComposerTakeoverSrc}>
                <div class="w-full max-w-3xl">
                    <ComposerTakeover />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
