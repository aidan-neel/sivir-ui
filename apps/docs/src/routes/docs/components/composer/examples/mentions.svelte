<script lang="ts">
    import FileCode from '@lucide/svelte/icons/file-code';
    import type { ComposerMention } from '@sivir-ui/svelte/components/composer';
    import * as Composer from '@sivir-ui/svelte/components/composer';

    const files = [
        { name: 'cart.ts', folder: 'src/checkout' },
        { name: 'cart.test.ts', folder: 'src/checkout' },
        { name: 'discounts.ts', folder: 'src/pricing' }
    ];
    const skills = [
        { name: 'review', summary: 'Check the current changes for bugs' },
        { name: 'write-tests', summary: 'Cover the changed code' }
    ];
    const mentions: ComposerMention[] = [
        ...files.map((file) => {
            return { text: `@${file.name}`, tone: 'info' as const, icon: FileCode };
        }),
        ...skills.map((skill) => {
            return { text: `/${skill.name}`, tone: 'neutral' as const };
        })
    ];

    let value = $state('/review the merge logic in @cart.ts');

    function clearPrompt() {
        value = '';
    }
</script>

<div class="w-full max-w-2xl pt-32">
    <Composer.Root bind:value onSubmit={clearPrompt}>
        <Composer.Menu aria-label="Files">
            <Composer.ShelfHeader>Add context</Composer.ShelfHeader>
            {#each files as file (file.name)}
                <Composer.MenuItem value={file.name} keywords={[file.folder]}>
                    <FileCode aria-hidden="true" />
                    {file.name}
                    <span class="truncate text-label text-foreground-muted">{file.folder}</span>
                </Composer.MenuItem>
            {/each}
        </Composer.Menu>
        <Composer.Menu trigger="/" aria-label="Skills">
            {#each skills as skill (skill.name)}
                <Composer.MenuItem value={skill.name}>
                    {skill.name}
                    <span class="truncate text-label text-foreground-muted">{skill.summary}</span>
                </Composer.MenuItem>
            {/each}
        </Composer.Menu>
        <Composer.Card>
            <Composer.Input
                aria-label="Prompt with mentions"
                placeholder="Type @ for a file or / for a skill"
                {mentions}
            />
            <Composer.Toolbar>
                <Composer.Actions />
                <Composer.Submit />
            </Composer.Toolbar>
        </Composer.Card>
    </Composer.Root>
</div>
