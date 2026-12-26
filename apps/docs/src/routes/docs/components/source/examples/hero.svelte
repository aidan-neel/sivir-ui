<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';
</script>

<div class="flex flex-col gap-3 leading-body text-foreground">
    <p class="m-0">
        Use a dialog. The address is a short task, and people want to see their order while they do
        it.
    </p>
    <p class="m-0">
        <Source.Root href="https://www.nngroup.com/articles/modal-nonmodal-dialog/">
            <Source.Claim>
                A dialog interrupts, so save it for something that needs attention now</Source.Claim
            >.
            <Source.Icon src="/favicons/nngroup.com.png" />
            <Source.Content>
                <Source.Item href="https://www.nngroup.com/articles/modal-nonmodal-dialog/">
                    <Source.Icon src="/favicons/nngroup.com.png" />
                    <Source.Label>nngroup.com</Source.Label>
                    <Source.Title>
                        Modal & Nonmodal Dialogs: When (& When Not) to Use Them
                    </Source.Title>
                    <Source.Quote>Modal dialogs interrupt users and demand an action.</Source.Quote>
                </Source.Item>
            </Source.Content>
        </Source.Root>
        Editing an address on the way to paying fits that.
    </p>
    <p class="m-0">
        If you build one,
        <Source.Root href="https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/">
            <Source.Claim>
                focus has to move into it when it opens and Tab has to stay inside until it closes</Source.Claim
            >.
            <Source.Icon src="/favicons/w3.org.png" />
            <Source.Content>
                <Source.Item href="https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/">
                    <Source.Icon src="/favicons/w3.org.png" />
                    <Source.Label>w3.org</Source.Label>
                    <Source.Title>Dialog (Modal) Pattern</Source.Title>
                    <Source.Quote>
                        When a dialog opens, focus moves to an element inside the dialog.
                    </Source.Quote>
                    <Source.Quote>
                        Tab and Shift + Tab do not move focus outside the dialog.
                    </Source.Quote>
                </Source.Item>
            </Source.Content>
        </Source.Root>
    </p>
</div>
