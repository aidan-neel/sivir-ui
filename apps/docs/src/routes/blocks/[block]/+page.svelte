<script lang="ts">
    import type { Component } from 'svelte';
    import type { PageProps } from './$types';
    import LoginDemo from './login-demo.svelte';

    const { data }: PageProps = $props();

    const demos: Record<string, Component> = {
        login: LoginDemo
    };
    const Demo = $derived(demos[data.block.slug]);
</script>

<svelte:head>
    <title>Sivir · {data.block.title} preview</title>
    <meta name="robots" content="noindex" />
</svelte:head>

<Demo />
