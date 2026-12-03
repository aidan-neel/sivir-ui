<script lang="ts">
    import GlobeIcon from '@hugeicons/core-free-icons/GlobeIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import type { ModalSettings } from './playground';

    let {
        settings
    }: {
        settings: ModalSettings;
    } = $props();

    let open = $state(false);
    let domain = $state('');
</script>

<Modal.Root bind:open orientation={settings.orientation}>
    <Modal.Trigger>Add domain</Modal.Trigger>
    <Modal.Content
        size={settings.size === 'auto' ? undefined : settings.size}
        showClose={settings.showClose}
        allowClickOutside={settings.allowClickOutside}
    >
        <Modal.Header>
            <div class="flex items-center gap-2.5">
                <Icon icon={GlobeIcon} size={18} class="text-foreground-muted" />
                <Modal.Title>Add a domain</Modal.Title>
            </div>
            <Modal.Description>Add an existing domain to your sivir-ui project.</Modal.Description>
        </Modal.Header>
        <Modal.Body class="gap-4">
            <Input
                bind:value={domain}
                label="Domain"
                placeholder="example.com"
                description="We'll guide you through DNS configuration next."
            />
        </Modal.Body>
        <Modal.Footer>
            <Modal.Close>
                Cancel
                <Shortcut shortcut="esc" />
            </Modal.Close>
            <Modal.Confirm>
                Add
                <Shortcut shortcut="enter" />
            </Modal.Confirm>
        </Modal.Footer>
    </Modal.Content>
</Modal.Root>
