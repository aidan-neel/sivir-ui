<script lang="ts">
    import * as Tabs from '@sivir-ui/svelte/components/tabs';

    const panels = [
        {
            value: 'account',
            title: 'Account',
            text: 'Ada Lovelace, ada@example.com. Signed in with GitHub.'
        },
        {
            value: 'notifications',
            title: 'Notifications',
            text: 'Email for mentions and assignments. Push for deploy failures only.'
        },
        {
            value: 'appearance',
            title: 'Appearance',
            text: 'Follows the system theme, with compact density in tables.'
        }
    ];

    let tab = $state('account');
</script>

<div class="w-full max-w-lg p-2 sm:p-4">
    <Tabs.Root bind:value={tab} orientation="vertical" variant="ghost">
        <Tabs.List class="min-w-28">
            <Tabs.Trigger value="account">Account</Tabs.Trigger>
            <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
            <Tabs.Trigger value="appearance">Appearance</Tabs.Trigger>
        </Tabs.List>
        {#each panels as panel (panel.value)}
            <Tabs.Content value={panel.value} class="flex min-w-0 flex-col gap-1 pl-4">
                <span
                    class="[font-size:var(--font-size-body)] [font-weight:var(--font-weight-label)] text-foreground"
                >
                    {panel.title}
                </span>
                <span class="[font-size:var(--font-size-body)] text-foreground-muted">
                    {panel.text}
                </span>
            </Tabs.Content>
        {/each}
    </Tabs.Root>
</div>
