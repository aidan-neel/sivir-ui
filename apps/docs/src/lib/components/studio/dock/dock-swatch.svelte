<script lang="ts">
    let {
        color,
        class: className
    }: {
        color: string;
        class?: string;
    } = $props();
</script>

<span
    aria-hidden="true"
    class={[
        'relative size-5 shrink-0 overflow-hidden rounded-[7px] bg-[repeating-conic-gradient(#d4d4d4_0_25%,#fff_0_50%)] bg-[length:8px_8px] after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:after:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)]',
        className
    ]}
>
    <span class="absolute inset-0" style:background-color={color}></span>
</span>
