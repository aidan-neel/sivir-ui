<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { ModalOrientation, ModalSize } from '@sivir-ui/svelte/components/modal';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Destructive from './examples/destructive.svelte';
    import DestructiveSrc from './examples/destructive.svelte?raw';
    import Hero from './examples/hero.svelte';
    import SignOut from './examples/sign-out.svelte';
    import SignOutSrc from './examples/sign-out.svelte?raw';
    import {
        type AlertDialogSettings,
        alertDialogCode,
        alertDialogDefaults,
        changedAlertDialogProps
    } from './playground/playground';

    const meta = getComponentDocMeta('alert-dialog');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as AlertDialog from '@sivir-ui/svelte/components/alert-dialog';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
<\/script>

<AlertDialog.Root error>
    <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
    <AlertDialog.Content>
        <AlertDialog.Header>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <AlertDialog.Description>
                Its deployments and history will be removed. This cannot be undone.
            </AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
            <AlertDialog.Exit>Cancel <Shortcut shortcut="esc" /></AlertDialog.Exit>
            <AlertDialog.Confirm>Delete <Shortcut shortcut="enter" /></AlertDialog.Confirm>
        </AlertDialog.Footer>
    </AlertDialog.Content>
</AlertDialog.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.

    const sizeOptions: {
        value: ModalSize;
        label: string;
    }[] = [
        {
            value: 'sm',
            label: 'Small'
        },
        {
            value: 'md',
            label: 'Medium'
        },
        {
            value: 'lg',
            label: 'Large'
        },
        {
            value: 'xl',
            label: 'XL'
        }
    ];

    const orientationOptions: {
        value: ModalOrientation;
        label: string;
    }[] = [
        {
            value: 'vertical',
            label: 'Vertical'
        },
        {
            value: 'horizontal',
            label: 'Horizontal'
        }
    ];

    let settings = $state<AlertDialogSettings>({
        ...alertDialogDefaults
    });

    const heroCode = $derived(alertDialogCode(settings));
    const changed = $derived(changedAlertDialogProps(settings));
</script>

{#snippet heroProps()}
    <PropGroup title="Appearance">
        <PropRow label="Size">
            <PropSegmented
                label="Size"
                size="sm"
                options={sizeOptions}
                bind:value={settings.size}
            />
        </PropRow>
        <PropRow label="Orientation">
            <PropSegmented
                label="Orientation"
                size="sm"
                options={orientationOptions}
                bind:value={settings.orientation}
            />
        </PropRow>
        <PropSwitch label="Error" bind:checked={settings.error} />
    </PropGroup>
    <PropGroup title="Behavior">
        <PropSwitch label="Allow Escape" bind:checked={settings.allowEscape} />
    </PropGroup>
{/snippet}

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
                Asks the user to confirm or cancel before a destructive or irreversible action.
                Clicking outside does not close it.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero
                error={settings.error}
                orientation={settings.orientation}
                size={settings.size}
                allowEscape={settings.allowEscape}
            />
        </ComponentPreview>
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
            Set <Typography.InlineCode>error</Typography.InlineCode> on
            <Typography.InlineCode>AlertDialog.Root</Typography.InlineCode>
            to give
            <Typography.InlineCode>AlertDialog.Confirm</Typography.InlineCode>
            the destructive style and turn supported browser chrome red while the dialog is open.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="destructive" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Destructive confirmation</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>error</Typography.InlineCode> on Root to give the confirm
                button the destructive style.
            </Typography.Text>
            <ComponentPreview code={DestructiveSrc}>
                <Destructive />
            </ComponentPreview>
        </div>

        <div id="sign-out" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Sign out confirmation</Typography.H3>
            <Typography.Text variant="supporting">
                Without <Typography.InlineCode>error</Typography.InlineCode>, the confirm button
                keeps the primary style for routine confirmations.
            </Typography.Text>
            <ComponentPreview code={SignOutSrc}>
                <SignOut />
            </ComponentPreview>
        </div>
    </section>
</div>
