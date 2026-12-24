<script lang="ts">
    import File from '@lucide/svelte/icons/file';
    import FileCode from '@lucide/svelte/icons/file-code';
    import Folder from '@lucide/svelte/icons/folder';
    import FolderOpen from '@lucide/svelte/icons/folder-open';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import InstallCommand from '#lib/components/install-command.svelte';

    type TokenKind = 'plain' | 'keyword' | 'string';

    type Line = {
        number: number;
        code: string;
        added?: boolean;
    };

    const tree = [
        { name: 'src/lib/sivir', depth: 0, icon: FolderOpen },
        { name: 'components', depth: 1, icon: FolderOpen },
        { name: 'button', depth: 2, icon: FolderOpen },
        { name: 'button.svelte', depth: 3, icon: File },
        { name: 'index.ts', depth: 3, icon: FileCode },
        { name: 'manifest.ts', depth: 3, icon: FileCode },
        { name: 'variants.ts', depth: 3, icon: FileCode, active: true },
        { name: 'combobox', depth: 2, icon: Folder },
        { name: 'popover', depth: 2, icon: Folder }
    ];

    const lines: Line[] = [
        { number: 3, code: 'export const button = tv({' },
        { number: 5, code: '  variants: {' },
        { number: 6, code: '    variant: {' },
        {
            number: 17,
            code: "      quiet: 'bg-transparent text-[var(--color-button-foreground)]',"
        },
        {
            number: 18,
            code: "      caution: 'bg-amber-300 text-amber-950 hover:bg-amber-400',",
            added: true
        },
        { number: 33, code: '    },' },
        { number: 41, code: '  defaultVariants: {' },
        { number: 42, code: "    variant: 'primary'," },
        { number: 43, code: "    size: 'md'" },
        { number: 44, code: '  }' },
        { number: 45, code: '});' }
    ];

    const tokenClasses: Record<TokenKind, string> = {
        plain: '',
        keyword: 'text-(--color-code-keyword)',
        string: 'text-(--color-code-string)'
    };

    function tokenize(code: string) {
        return code
            .split(/('[^']*'|\bexport\b|\bconst\b)/)
            .filter(Boolean)
            .map((text) => {
                let kind: TokenKind = 'plain';

                if (text.startsWith("'")) {
                    kind = 'string';
                } else if (text === 'export' || text === 'const') {
                    kind = 'keyword';
                }

                return {
                    text,
                    kind
                };
            });
    }
</script>

<section aria-labelledby="ownership-title">
    <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2
            id="ownership-title"
            class="m-0 text-[32px] leading-[1.14] [font-weight:500] tracking-[-0.035em] text-balance text-foreground sm:text-[44px]"
        >
            Add one and the file is yours.
        </h2>
        <InstallCommand
            command="bunx @sivir-ui/svelte add button"
            source="home"
            class="h-[40px] bg-secondary sm:w-[340px]"
        />
    </div>

    <div
        class="mt-7 grid overflow-hidden rounded-[18px] border border-border bg-card sm:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.5fr)] xl:grid-cols-[272px_minmax(0,1fr)_minmax(320px,0.55fr)]"
    >
        <ul
            class="m-0 hidden list-none flex-col gap-px px-3 py-4 xl:flex"
            aria-label="Copied files"
        >
            {#each tree as node (node.name)}
                {@const Icon = node.icon}
                <li
                    class={cn(
                        'flex h-[30px] items-center gap-2 rounded-[7px] pe-2.5 font-mono text-[13px] [font-weight:400]',
                        node.active
                            ? 'bg-foreground/[0.06] text-foreground'
                            : 'text-foreground-muted'
                    )}
                    style:padding-inline-start={`${10 + node.depth * 18}px`}
                >
                    <Icon size={15} aria-hidden="true" class="shrink-0 text-foreground-muted" />
                    {node.name}
                </li>
            {/each}
        </ul>

        <figure class="m-0 min-w-0">
            <figcaption
                class="px-5 pt-4 font-mono text-[13px] [font-weight:400] text-foreground-muted xl:sr-only"
            >
                button/variants.ts
            </figcaption>
            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <div
                role="group"
                aria-label="Button variants with an added caution variant"
                tabindex="0"
                class="overflow-x-auto py-4 outline-none focus-visible:shadow-[inset_var(--focus-ring)] xl:py-5"
            >
                <pre
                    class="m-0 w-max min-w-full font-mono text-[13px] leading-[26px] [font-weight:400] text-foreground"
                >{#each lines as line (line.number)}<div
                            class={cn('flex pe-5', line.added && 'bg-primary/[0.09]')}><span
                                aria-hidden="true"
                                class={cn(
                                    'w-[52px] shrink-0 select-none pe-[18px] text-right tabular-nums',
                                    line.added ? 'text-primary' : 'text-foreground-muted'
                                )}>{line.number}</span><code
                                >{#each tokenize(line.code) as token, index (index)}<span
                                        class={tokenClasses[token.kind]}>{token.text}</span
                                    >{/each}</code
                            ></div>{/each}</pre>
            </div>
        </figure>

        <div
            class="m-2 flex flex-col justify-center gap-5 rounded-[10px] bg-secondary px-5 py-8 sm:px-7"
        >
            <div>
                <h3
                    class="m-0 text-[17px] leading-[1.35] [font-weight:600] tracking-[-0.01em] text-foreground"
                >
                    Pause billing?
                </h3>
                <p
                    class="m-0 mt-1 text-[15px] leading-[22px] [font-weight:400] text-foreground-muted"
                >
                    Invoices stop until you turn it back on.
                </p>
            </div>
            <div class="flex flex-wrap gap-2">
                <Button class="bg-amber-300 text-amber-950 shadow-none hover:bg-amber-400">
                    Pause billing
                </Button>
                <Button variant="ghost">Keep it on</Button>
            </div>
        </div>
    </div>
</section>
