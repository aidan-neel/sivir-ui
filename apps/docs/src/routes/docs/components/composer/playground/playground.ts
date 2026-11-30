import type { ComposerStatus } from '@sivir-ui/svelte/components/composer';

export type ComposerToolbarVariant = 'chrome' | 'inset';

export type ComposerSettings = {
    status: ComposerStatus;
    generating: boolean;
    disabled: boolean;
    allowEmpty: boolean;
    submitOnEnter: boolean;
    toolbar: ComposerToolbarVariant;
};

export const composerDefaults: ComposerSettings = {
    status: 'idle',
    generating: false,
    disabled: false,
    allowEmpty: false,
    submitOnEnter: true,
    toolbar: 'chrome'
};

const ROOT_INDENT = '        ';

function rootAttributes(settings: ComposerSettings) {
    const attributes = [
        settings.status === composerDefaults.status ? undefined : `status="${settings.status}"`,
        settings.disabled ? 'disabled' : undefined,
        settings.allowEmpty ? 'allowEmpty' : undefined
    ];

    return attributes
        .filter((attribute) => {
            return attribute !== undefined;
        })
        .map((attribute) => {
            return `${ROOT_INDENT}${attribute}\n`;
        })
        .join('');
}

function submitOnEnterAttribute(settings: ComposerSettings) {
    return settings.submitOnEnter ? '' : ' submitOnEnter={false}';
}

function toolbarAttribute(settings: ComposerSettings) {
    return settings.toolbar === composerDefaults.toolbar ? '' : ` variant="${settings.toolbar}"`;
}

/** The hero's copyable source for the given settings. */
export function composerCode(settings: ComposerSettings) {
    return `<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as Select from '@sivir-ui/svelte/components/select';
    import Check from '@lucide/svelte/icons/check';
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import { onDestroy } from 'svelte';

    const models = ['Sivir 3.1', 'Sivir Mini'];
    const modes = ['Plan', 'Build'];
    const permissions = ['Ask first', 'Auto approve'];
    const efforts = ['Low', 'Medium', 'High'];

    let files = $state<File[]>([]);
    let value = $state('Review the release notes and call out any migration risks.');
    let model = $state(models[0]);
    let mode = $state(modes[0]);
    let permission = $state(permissions[0]);
    let effort = $state(efforts[2]);
    let generating = $state(${settings.generating});
    let timer: ReturnType<typeof setTimeout> | undefined;

    function clearTimer() {
        if (timer) {
            clearTimeout(timer);
        }
        timer = undefined;
    }

    async function submitPrompt() {
        await new Promise<void>((resolve) => {
            setTimeout(resolve, 600);
        });
        value = '';
        files = [];
        generating = true;
        clearTimer();
        timer = setTimeout(() => {
            generating = false;
            timer = undefined;
        }, 4000);
    }

    function stopResponse() {
        clearTimer();
        generating = false;
    }

    onDestroy(clearTimer);
</script>

<Attachment.Root bind:files class="@container flex w-full max-w-2xl flex-col">
    <Composer.Root
        bind:value
        {generating}
${rootAttributes(settings)}        onSubmit={submitPrompt}
        onStop={stopResponse}
    >
        <Attachment.List />
        <Composer.Input aria-label="Prompt" placeholder="Ask the agent..."${submitOnEnterAttribute(settings)} />

        <Composer.Toolbar${toolbarAttribute(settings)}>
            <Composer.Actions>
                <Attachment.Trigger class="rounded-full" />

                <Select.Root bind:value={mode}>
                    <Select.Trigger
                        variant="ghost"
                        class="h-8 w-auto max-w-32 gap-1 rounded-full px-2.5 text-foreground-muted hover:text-foreground @max-md:px-2 @max-md:[&>svg]:hidden"
                    >
                        <span class="truncate">{mode}</span>
                    </Select.Trigger>
                    <Select.Content dynamic>
                        <Select.Label>Mode</Select.Label>
                        {#each modes as option (option)}
                            <Select.Item value={option}>{option}</Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>

                <Select.Root bind:value={permission}>
                    <Select.Trigger
                        variant="ghost"
                        class="h-8 w-auto max-w-44 gap-1 rounded-full px-2.5 text-foreground-muted hover:text-foreground @max-md:px-2 @max-md:[&>svg]:hidden"
                    >
                        <span class="truncate">{permission}</span>
                    </Select.Trigger>
                    <Select.Content dynamic>
                        <Select.Label>Permission</Select.Label>
                        {#each permissions as option (option)}
                            <Select.Item value={option}>{option}</Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
            </Composer.Actions>

            <div class="ml-auto flex min-w-0 items-center gap-1">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger
                        variant="ghost"
                        class="h-8 w-auto max-w-52 rounded-full px-2.5"
                    >
                        <span class="flex min-w-0 flex-1 items-center gap-1.5">
                            <span class="truncate">{model}</span>
                            <span class="text-foreground-muted @max-md:hidden">{effort}</span>
                        </span>
                        <ChevronDown
                            size={12}
                            class="ml-auto shrink-0 text-foreground-muted"
                            aria-hidden="true"
                        />
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content dynamic>
                        <DropdownMenu.Label>Configuration</DropdownMenu.Label>
                        <DropdownMenu.Sub>
                            <DropdownMenu.SubTrigger>Model</DropdownMenu.SubTrigger>
                            <DropdownMenu.SubContent dynamic>
                                {#each models as option (option)}
                                    <DropdownMenu.Item callback={() => (model = option)}>
                                        <span class="flex-1">{option}</span>
                                        {#if model === option}
                                            <Check size={13} aria-hidden="true" />
                                        {/if}
                                    </DropdownMenu.Item>
                                {/each}
                            </DropdownMenu.SubContent>
                        </DropdownMenu.Sub>
                        <DropdownMenu.Sub>
                            <DropdownMenu.SubTrigger>Effort</DropdownMenu.SubTrigger>
                            <DropdownMenu.SubContent dynamic>
                                {#each efforts as option (option)}
                                    <DropdownMenu.Item callback={() => (effort = option)}>
                                        <span class="flex-1">{option}</span>
                                        {#if effort === option}
                                            <Check size={13} aria-hidden="true" />
                                        {/if}
                                    </DropdownMenu.Item>
                                {/each}
                            </DropdownMenu.SubContent>
                        </DropdownMenu.Sub>
                    </DropdownMenu.Content>
                </DropdownMenu.Root>

                <Composer.Submit />
            </div>
        </Composer.Toolbar>
    </Composer.Root>
</Attachment.Root>
`;
}

export function changedComposerProps(settings: ComposerSettings) {
    const keys = Object.keys(composerDefaults) as (keyof ComposerSettings)[];

    return keys.filter((key) => {
        return settings[key] !== composerDefaults[key];
    }).length;
}
