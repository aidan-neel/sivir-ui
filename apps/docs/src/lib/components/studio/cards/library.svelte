<script lang="ts">
    import ChevronRight from '@lucide/svelte/icons/chevron-right';
    import * as Breadcrumb from '@sivir-ui/svelte/components/breadcrumb';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import { Pagination } from '@sivir-ui/svelte/components/pagination';
    import * as Typography from '@sivir-ui/svelte/components/typography';

    const pages = [
        [
            { name: 'Homepage hero', edited: '2 min ago' },
            { name: 'Pricing table', edited: '1 hour ago' },
            { name: 'Email footer', edited: 'Yesterday' }
        ],
        [
            { name: 'Launch banner', edited: 'Monday' },
            { name: 'Product tour', edited: 'Sunday' },
            { name: 'Careers page', edited: 'Last week' }
        ],
        [
            { name: 'Press kit', edited: 'Last week' },
            { name: 'Partner logos', edited: '2 weeks ago' },
            { name: 'Holiday sale', edited: 'Last month' }
        ]
    ];

    let page = $state(1);
    let selected = $state<Record<string, boolean>>({
        'Pricing table': true
    });
</script>

<Card.Root>
    <Card.Header>
        <Breadcrumb.Root>
            <Breadcrumb.Item>Library</Breadcrumb.Item>
            <Breadcrumb.Separator><ChevronRight size={14} /></Breadcrumb.Separator>
            <Breadcrumb.Item>Marketing</Breadcrumb.Item>
            <Breadcrumb.Separator><ChevronRight size={14} /></Breadcrumb.Separator>
            <Breadcrumb.Item>Website</Breadcrumb.Item>
        </Breadcrumb.Root>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <div class="flex flex-col gap-3">
            {#each pages[page - 1] as file (file.name)}
                <div class="flex items-center justify-between gap-3">
                    <Checkbox
                        checked={selected[file.name] ?? false}
                        label={file.name}
                        onCheckedChange={(checked) => {
                            selected[file.name] = checked;
                        }}
                    />
                    <Typography.Metadata class="shrink-0">{file.edited}</Typography.Metadata>
                </div>
            {/each}
        </div>
        <Pagination bind:page total={pages.length} siblings={0} />
    </Card.Content>
</Card.Root>
