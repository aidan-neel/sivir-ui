<script lang="ts">
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import type { FileDiffLine } from '@sivir-ui/svelte/components/file-diff';
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';

    const diff: FileDiffLine[] = [
        {
            type: 'context',
            oldLineNumber: 12,
            newLineNumber: 12,
            content: 'function token() {'
        },
        {
            type: 'remove',
            oldLineNumber: 13,
            content: '  return store.token;'
        },
        {
            type: 'add',
            newLineNumber: 13,
            content: '  const t = cookie();'
        },
        {
            type: 'add',
            newLineNumber: 14,
            content: '  return t ?? load();'
        },
        {
            type: 'context',
            oldLineNumber: 14,
            newLineNumber: 15,
            content: '}'
        }
    ];

    let approved = $state(false);
</script>

<Card.Root>
    <Card.Header class="flex-row items-center justify-between gap-3">
        <Card.Title>Read the session from cookies</Card.Title>
        <Badge variant={approved ? 'success' : 'warning'} class="shrink-0 whitespace-nowrap">
            {approved ? 'Approved' : 'In review'}
        </Badge>
    </Card.Header>
    <Card.Content>
        <FileDiff.Root file="src/auth.ts" lang="ts" {diff} />
    </Card.Content>
    <Card.Footer class="justify-end gap-2">
        <Button variant="outline">Comment</Button>
        <Button
            onclick={() => {
                approved = !approved;
            }}
        >
            {approved ? 'Undo approval' : 'Approve'}
        </Button>
    </Card.Footer>
</Card.Root>
