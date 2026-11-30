<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        VariantPreview
    } from '#lib/components/docs/index.js';

    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import TitleOnly from './examples/title-only.svelte';
    import TitleOnlySrc from './examples/title-only.svelte?raw';
    import VariantError from './examples/variant-error.svelte';
    import VariantErrorSrc from './examples/variant-error.svelte?raw';
    import VariantInfo from './examples/variant-info.svelte';
    import VariantInfoSrc from './examples/variant-info.svelte?raw';
    import VariantSuccess from './examples/variant-success.svelte';
    import VariantSuccessSrc from './examples/variant-success.svelte?raw';
    import VariantWarning from './examples/variant-warning.svelte';
    import VariantWarningSrc from './examples/variant-warning.svelte?raw';
    import Variants from './examples/variants.svelte';
    import VariantsSrc from './examples/variants.svelte?raw';

    const meta = getComponentDocMeta('alert');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Alert from '@sivir-ui/svelte/components/alert';
<\/script>

<Alert.Root variant="warning">
    <Alert.Title>Card expires soon</Alert.Title>
    <Alert.Description>Update your payment method before May 1.</Alert.Description>
</Alert.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <!-- ─── Header ────────────────────────────────────────────────── -->
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                The surface stays neutral in every variant; only the icon and its color change.
                Alert.Root has role="alert", so screen readers announce it when it appears.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <VariantPreview
            hero={{ component: Hero, code: HeroSrc }}
            variants={[
                {
                    value: 'variant-info',
                    label: 'Info',
                    default: true,
                    component: VariantInfo,
                    code: VariantInfoSrc
                },
                {
                    value: 'variant-success',
                    label: 'Success',
                    component: VariantSuccess,
                    code: VariantSuccessSrc
                },
                {
                    value: 'variant-warning',
                    label: 'Warning',
                    component: VariantWarning,
                    code: VariantWarningSrc
                },
                {
                    value: 'variant-error',
                    label: 'Error',
                    component: VariantError,
                    code: VariantErrorSrc
                }
            ]}
        />
    </section>

    <!-- ─── Installation ──────────────────────────────────────────── -->
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <!-- ─── Usage ─────────────────────────────────────────────────── -->
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            variant defaults to info. Alert.Root draws the icon; you supply the title and
            description.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="variants" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Variants</Typography.H3>
            <Typography.Text variant="supporting">
                Pick <Typography.InlineCode>info</Typography.InlineCode>,
                <Typography.InlineCode>success</Typography.InlineCode>,
                <Typography.InlineCode>warning</Typography.InlineCode>, or
                <Typography.InlineCode>error</Typography.InlineCode>; only the icon and its color
                change.
            </Typography.Text>
            <ComponentPreview code={VariantsSrc}>
                <div class="w-full max-w-md">
                    <Variants />
                </div>
            </ComponentPreview>
        </div>

        <div id="title-only" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Title only</Typography.H3>
            <Typography.Text variant="supporting">
                Leave out Alert.Description for a one-line notice.
            </Typography.Text>
            <ComponentPreview code={TitleOnlySrc}>
                <div class="w-full max-w-md">
                    <TitleOnly />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
