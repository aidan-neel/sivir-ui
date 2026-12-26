<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import DitherAvatar from '../dither-avatar.svelte';

    type Member = {
        name: string;
        email: string;
        role: string;
    };

    const roles = ['Owner', 'Editor', 'Viewer'];

    let members = $state<Member[]>([
        {
            name: 'Sofia Davis',
            email: 'sofia@example.com',
            role: 'Owner'
        },
        {
            name: 'Jackson Lee',
            email: 'jackson@example.com',
            role: 'Editor'
        },
        {
            name: 'Isabella Nguyen',
            email: 'isabella@example.com',
            role: 'Viewer'
        }
    ]);
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Team members</Card.Title>
        <Card.Description>Invite your team members to collaborate.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        {#each members as member, index (member.email)}
            <div class="flex items-center gap-3">
                <DitherAvatar name={member.name} />
                <div class="flex min-w-0 flex-1 flex-col">
                    <Typography.Text class="truncate">{member.name}</Typography.Text>
                    <Typography.Metadata class="truncate">{member.email}</Typography.Metadata>
                </div>
                <Select.Root bind:value={members[index].role}>
                    <Select.Trigger
                        variant="outline"
                        size="sm"
                        aria-label={`Role for ${member.name}`}
                    >
                        {member.role}
                    </Select.Trigger>
                    <Select.Content>
                        {#each roles as role (role)}
                            <Select.Item value={role} label={role}>{role}</Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
            </div>
        {/each}
    </Card.Content>
</Card.Root>
