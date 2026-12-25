<script lang="ts">
    import type {
        ComposerContextVariant,
        ComposerVoiceStatus
    } from '@sivir-ui/svelte/components/composer';
    import * as Composer from '@sivir-ui/svelte/components/composer';

    let {
        value = $bindable(''),
        status = 'idle',
        interim = '',
        variant = 'ring',
        conversation = 30_000,
        compacting = false,
        onSubmit = () => {},
        onFinish,
        onCancel,
        onRetry,
        onCompact
    }: {
        value?: string;
        status?: ComposerVoiceStatus;
        interim?: string;
        variant?: ComposerContextVariant;
        conversation?: number;
        compacting?: boolean;
        onSubmit?: (prompt: string) => void;
        onFinish?: () => void;
        onCancel?: () => void;
        onRetry?: () => void;
        onCompact?: () => void;
    } = $props();
</script>

<Composer.Root bind:value {onSubmit}>
    <Composer.Card>
        <Composer.Input aria-label="Prompt" />
        <Composer.Toolbar>
            <Composer.Submit />
        </Composer.Toolbar>
        <Composer.Voice
            {status}
            {interim}
            error="Microphone is blocked."
            {onFinish}
            {onCancel}
            {onRetry}
        />
    </Composer.Card>
    <Composer.Footer>
        <button type="button">Branch</button>
        <Composer.Context
            {variant}
            segments={[
                { label: 'Conversation', tokens: conversation },
                { label: 'Files', tokens: 10_000 }
            ]}
            limit={100_000}
            {compacting}
            {onCompact}
        />
    </Composer.Footer>
</Composer.Root>
