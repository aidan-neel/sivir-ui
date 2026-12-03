<script lang="ts">
    import ExternalLinkIcon from '@hugeicons/core-free-icons/ExternalLinkIcon';
    import RefreshCwIcon from '@hugeicons/core-free-icons/RefreshCwIcon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as CodeBlock from '@sivir-ui/svelte/components/code-block';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';

    const code = `SELECT id, email, created_at
FROM users
WHERE created_at > now() - interval '7 days'
ORDER BY created_at DESC
LIMIT 50;`;
</script>

<CodeBlock.Root value="sql">
    <CodeBlock.Header>
        <CodeBlock.Actions>
            <Tooltip.Root>
                <Tooltip.Trigger>
                    <Button variant="ghost" size="icon" aria-label="Run query">
                        <Icon icon={RefreshCwIcon} size={15} />
                    </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>Run query</Tooltip.Content>
            </Tooltip.Root>
            <Tooltip.Root>
                <Tooltip.Trigger>
                    <Button variant="ghost" size="icon" aria-label="Open in editor">
                        <Icon icon={ExternalLinkIcon} size={15} />
                    </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>Open in editor</Tooltip.Content>
            </Tooltip.Root>
        </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content value="sql" {code} lang="sql" />
</CodeBlock.Root>
