<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';

    const code = `if (guest.discount && !saved.discount) {
  saved.discount = guest.discount;
} else if (saves(guest) >= saves(saved)) {
  saved.discount = guest.discount;
}`;
</script>

<div class="overflow-x-auto rounded-[var(--radius-lg)] bg-secondary px-4 py-3">
    <pre class="m-0"><ResponseStream
            as="code"
            class="font-mono text-sm"
            textStream={code}
            speed={15}
        /></pre>
</div>
