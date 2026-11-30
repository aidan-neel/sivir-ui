<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { ModalOrientation } from '@sivir-ui/svelte/components/modal';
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
    import Basic from './examples/basic.svelte';
    import BasicSrc from './examples/basic.svelte?raw';
    import DeeplyNested from './examples/deeply-nested.svelte';
    import DeeplyNestedSrc from './examples/deeply-nested.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Nested from './examples/nested.svelte';
    import NestedSrc from './examples/nested.svelte?raw';
    import Compact from './examples/size-compact.svelte';
    import CompactSrc from './examples/size-compact.svelte?raw';
    import Wide from './examples/size-wide.svelte';
    import WideSrc from './examples/size-wide.svelte?raw';
    import WithSelect from './examples/with-select.svelte';
    import WithSelectSrc from './examples/with-select.svelte?raw';
    import {
        changedModalProps,
        type ModalPlaygroundSize,
        type ModalSettings,
        modalCode,
        modalDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('modal');

    const orientationOptions: Option<ModalOrientation>[] = [
        {
            value: 'vertical',
            label: 'Vertical'
        },
        {
            value: 'horizontal',
            label: 'Horizontal'
        }
    ];
    const sizeOptions: Option<ModalPlaygroundSize>[] = [
        {
            value: 'auto',
            label: 'Auto'
        },
        {
            value: 'sm',
            label: 'sm'
        },
        {
            value: 'md',
            label: 'md'
        },
        {
            value: 'lg',
            label: 'lg'
        },
        {
            value: 'xl',
            label: 'xl'
        }
    ];

    let settings = $state<ModalSettings>({
        ...modalDefaults
    });

    const heroCode = $derived(modalCode(settings));
    const changed = $derived(changedModalProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let open = $state(false);
<\/script>

<Modal.Root bind:open>
    <Modal.Trigger>Rename project</Modal.Trigger>
    <Modal.Content>
        <Modal.Header>
            <Modal.Title>Rename project</Modal.Title>
            <Modal.Description>The new name appears in URLs and the sidebar.</Modal.Description>
        </Modal.Header>
        <Modal.Footer>
            <Modal.Close>Cancel <Shortcut shortcut="esc" /></Modal.Close>
            <Modal.Confirm>Save <Shortcut shortcut="enter" /></Modal.Confirm>
        </Modal.Footer>
    </Modal.Content>
</Modal.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet modalProps()}
    <PropGroup title="Layout">
        <PropRow label="Orientation">
            <PropSegmented
                label="Orientation"
                size="sm"
                options={orientationOptions}
                bind:value={settings.orientation}
            />
        </PropRow>
        <PropRow label="Size">
            <PropSegmented
                label="Size"
                size="sm"
                options={sizeOptions}
                bind:value={settings.size}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Dismissal">
        <PropSwitch label="Close button" bind:checked={settings.showClose} />
        <PropSwitch label="Close on outside click" bind:checked={settings.allowClickOutside} />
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
                Opens over the page, traps focus, and closes on Escape or an outside click. Modals
                can nest, and Escape closes only the top one.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={modalProps} {changed}>
            <Hero {settings} />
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
            Bind <Typography.InlineCode>open</Typography.InlineCode> to control the modal from code.
            <Typography.InlineCode>Modal.Close</Typography.InlineCode>
            and
            <Typography.InlineCode>Modal.Confirm</Typography.InlineCode>
            both close it, and a
            <Typography.InlineCode>Shortcut</Typography.InlineCode>
            inside either one clicks that button when its key is pressed.
            <Typography.InlineCode>Modal.Content</Typography.InlineCode>
            caps its height to fit the viewport and scrolls when its contents overflow.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="basic" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Basic</Typography.H3>
            <Typography.Text variant="supporting">
                Confirm a single action with a title, description, and two buttons.
            </Typography.Text>
            <ComponentPreview code={BasicSrc}>
                <Basic />
            </ComponentPreview>
        </div>

        <div id="nested" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Nested</Typography.H3>
            <Typography.Text variant="supporting">
                Open a second modal from inside the first; Escape closes only the top one.
            </Typography.Text>
            <ComponentPreview code={NestedSrc}>
                <Nested />
            </ComponentPreview>
        </div>

        <div id="deeply-nested" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Deeply nested</Typography.H3>
            <Typography.Text variant="supporting">
                Stack modals to any depth; earlier panels recede and Escape closes one level at a
                time.
            </Typography.Text>
            <ComponentPreview code={DeeplyNestedSrc}>
                <DeeplyNested />
            </ComponentPreview>
        </div>

        <div id="with-select" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">With select</Typography.H3>
            <Typography.Text variant="supporting">
                Escape closes an open Select first, then the modal on the next press.
            </Typography.Text>
            <ComponentPreview code={WithSelectSrc}>
                <WithSelect />
            </ComponentPreview>
        </div>

        <div id="size-compact" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Compact</Typography.H3>
            <Typography.Text variant="supporting">
                Use <Typography.InlineCode>size="sm"</Typography.InlineCode> for short
                confirmations.
            </Typography.Text>
            <ComponentPreview code={CompactSrc}>
                <Compact />
            </ComponentPreview>
        </div>

        <div id="size-wide" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Wide</Typography.H3>
            <Typography.Text variant="supporting">
                Use <Typography.InlineCode>size="xl"</Typography.InlineCode> for forms or content
                that needs room.
            </Typography.Text>
            <ComponentPreview code={WideSrc}>
                <Wide />
            </ComponentPreview>
        </div>
    </section>
</div>
