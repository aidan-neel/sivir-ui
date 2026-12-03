<script lang="ts">
    import Menu01Icon from '@hugeicons/core-free-icons/Menu01Icon';
    import * as FullscreenNav from '@sivir-ui/svelte/components/fullscreen-nav';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<FullscreenNav.Root>
    <FullscreenNav.Trigger size="md" class="gap-2 px-3">
        <Icon icon={Menu01Icon} size={16} />
        Menu
    </FullscreenNav.Trigger>
    <FullscreenNav.Content label="Account navigation">
        <header class="flex items-center justify-between">
            <span class="font-[var(--font-header)] text-lg font-semibold tracking-tight"
                >Account</span
            >
            <FullscreenNav.Close />
        </header>

        <div class="mt-12 flex flex-col gap-10">
            <FullscreenNav.Group heading="Account">
                <FullscreenNav.Link href="#profile">Profile</FullscreenNav.Link>
                <FullscreenNav.Link href="#billing">Billing</FullscreenNav.Link>
                <FullscreenNav.Link href="#settings">Settings</FullscreenNav.Link>
            </FullscreenNav.Group>
        </div>
    </FullscreenNav.Content>
</FullscreenNav.Root>
