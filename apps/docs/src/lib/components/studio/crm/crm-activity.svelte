<script lang="ts">
    import CircleDot from '@lucide/svelte/icons/circle-dot';
    import Mail from '@lucide/svelte/icons/mail';
    import Phone from '@lucide/svelte/icons/phone';
    import StickyNote from '@lucide/svelte/icons/sticky-note';
    import Users from '@lucide/svelte/icons/users';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Textarea } from '@sivir-ui/svelte/components/textarea';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { formatDay } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';
    import type { ActivityKind, Deal } from './crm-types.js';

    let {
        deal
    }: {
        deal: Deal;
    } = $props();

    const crm = getCrm();
    const icons: Record<ActivityKind, typeof Mail> = {
        call: Phone,
        email: Mail,
        meeting: Users,
        note: StickyNote,
        stage: CircleDot
    };
    let note = $state('');

    function save(event: SubmitEvent) {
        event.preventDefault();
        crm.addNote(deal.id, note);
        note = '';
    }

    function saveFromKeyboard(event: KeyboardEvent & { currentTarget: HTMLTextAreaElement }) {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
        }
    }
</script>

<section class="flex flex-col gap-3 px-5 pt-6">
    <Typography.Title level={4}>Activity</Typography.Title>
    <form class="flex flex-col items-end gap-2" onsubmit={save}>
        <Textarea
            bind:value={note}
            variant="secondary"
            aria-label="Note"
            placeholder="Add a note"
            rows={2}
            autoresize
            onkeydown={saveFromKeyboard}
        />
        {#if note.trim() !== ''}
            <Button type="submit" size="sm">Save note</Button>
        {/if}
    </form>
    <ol class="flex flex-col gap-4 pt-1 [font-size:var(--font-size-body)]">
        {#each deal.activity as entry (entry.id)}
            {@const Icon = icons[entry.kind]}
            <li class="flex gap-3">
                <Icon aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-foreground-muted" />
                <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                    <p class="leading-snug break-words text-pretty">{entry.text}</p>
                    <span
                        class="flex gap-2 text-foreground-muted [font-size:var(--font-size-label)]"
                    >
                        <span>{entry.by}</span>
                        <span>{formatDay(entry.date)}</span>
                    </span>
                </div>
            </li>
        {/each}
    </ol>
</section>
