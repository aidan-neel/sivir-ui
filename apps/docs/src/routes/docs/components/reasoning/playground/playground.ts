export type ReasoningState = 'thinking' | 'done' | 'stopped';

export type ReasoningSettings = {
    state: ReasoningState;
    identity: boolean;
    summary: boolean;
};

export const reasoningDefaults: ReasoningSettings = {
    state: 'thinking',
    identity: true,
    summary: false
};

export const reasoningThoughts = [
    'Reading how the two carts are merged',
    'Checking whether codes can stack',
    'Comparing what each code saves',
    'Looking for a test that covers sign-in'
];

export const reasoningSummary = 'Compared how the two carts are merged';

const rootProps: Record<ReasoningState, string> = {
    thinking: ' streaming',
    done: ' duration={12}',
    stopped: ' stopped duration={6}'
};

export function reasoningCode(settings: ReasoningSettings) {
    const triggerProps: string[] = [];
    const imports = ["    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';"];

    if (settings.identity) {
        triggerProps.push('name="Ada"', '{avatar}');
    }
    if (settings.state === 'thinking') {
        triggerProps.push('status={thought}');
        imports.push('', `    let thought = $state('${reasoningThoughts[0]}');`);
    }
    if (settings.summary) {
        triggerProps.push(`summary="${reasoningSummary}"`);
    }

    const props = triggerProps.map((prop) => ` ${prop}`).join('');
    let trigger = `<Reasoning.Trigger${props} />`;

    if (settings.state === 'stopped') {
        imports.unshift("    import { Button } from '@sivir-ui/svelte/components/button';");
        trigger = `<Reasoning.Trigger${props}>
        {#snippet action()}
            <Button variant="secondary" size="sm">Try again</Button>
        {/snippet}
    </Reasoning.Trigger>`;
    }

    const avatar = settings.identity
        ? `{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

`
        : '';

    return `<script lang="ts">
${imports.join('\n')}
</script>

${avatar}<Reasoning.Root${rootProps[settings.state]}>
    ${trigger}
    <Reasoning.Content>
        <p>
            Codes can’t stack at checkout, so moving the guest code over has to replace the saved
            one or lose to it.
        </p>
        <p>Savings decide it. On a tie, the code typed most recently wins.</p>
    </Reasoning.Content>
</Reasoning.Root>
`;
}

export function changedReasoningProps(settings: ReasoningSettings) {
    const keys = Object.keys(reasoningDefaults) as (keyof ReasoningSettings)[];

    return keys.filter((key) => {
        return settings[key] !== reasoningDefaults[key];
    }).length;
}
