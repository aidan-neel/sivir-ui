import type { AttachmentVariant } from '@sivir-ui/svelte/components/attachment';

export type AttachmentMaxFiles = 'none' | '3' | '5';

export type AttachmentSettings = {
    variant: AttachmentVariant;
    multiple: boolean;
    maxFiles: AttachmentMaxFiles;
    disabled: boolean;
    addOnPaste: boolean;
};

export const attachmentDefaults: AttachmentSettings = {
    variant: 'tiles',
    multiple: true,
    maxFiles: '5',
    disabled: false,
    addOnPaste: true
};

export function attachmentMaxFiles(settings: AttachmentSettings) {
    if (settings.maxFiles === 'none') {
        return undefined;
    }
    return Number(settings.maxFiles);
}

function rootProps(settings: AttachmentSettings) {
    const props = ['bind:files'];
    const maxFiles = attachmentMaxFiles(settings);

    if (settings.variant !== attachmentDefaults.variant) {
        props.push(`variant="${settings.variant}"`);
    }
    if (!settings.multiple) {
        props.push('multiple={false}');
    }
    if (settings.multiple && maxFiles !== undefined) {
        props.push(`maxFiles={${maxFiles}}`);
    }
    props.push('maxSize={5 * 1024 * 1024}');

    if (!settings.addOnPaste) {
        props.push('addOnPaste={false}');
    }
    if (settings.disabled) {
        props.push('disabled');
    }
    props.push('class="w-full max-w-2xl"');

    return props
        .map((prop) => {
            return `    ${prop}`;
        })
        .join('\n');
}

export function attachmentCode(settings: AttachmentSettings) {
    const tucked = settings.variant === 'tuck';
    const behind = tucked ? '        <Attachment.List />\n' : '';
    const inside = tucked ? '' : '            <Attachment.List />\n';

    return `<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Composer from '@sivir-ui/svelte/components/composer';

    let files = $state<File[]>([]);
    let value = $state('');

    function send() {
        value = '';
        files = [];
    }
</script>

<Attachment.Root
${rootProps(settings)}
>
    <Composer.Root bind:value onSubmit={send}>
${behind}        <Composer.Card>
${inside}            <Composer.Input aria-label="Prompt" placeholder="Message Ada" />
            <Composer.Toolbar>
                <Composer.Actions>
                    <Attachment.Trigger />
                </Composer.Actions>
                <Composer.Submit />
            </Composer.Toolbar>
        </Composer.Card>
    </Composer.Root>
</Attachment.Root>
`;
}

export function changedAttachmentProps(settings: AttachmentSettings) {
    const changes = [
        settings.variant !== attachmentDefaults.variant,
        settings.multiple !== attachmentDefaults.multiple,
        settings.multiple && settings.maxFiles !== attachmentDefaults.maxFiles,
        settings.disabled !== attachmentDefaults.disabled,
        settings.addOnPaste !== attachmentDefaults.addOnPaste
    ];

    return changes.filter(Boolean).length;
}
