<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import type { LoginMethod, LoginProps } from '.';
    import LoginForm from './login-form.svelte';
    import LoginProviders from './login-providers.svelte';

    let { brand, signUpHref, forgotPasswordHref, onSignIn, onProviderSignIn }: LoginProps =
        $props();

    let pending = $state<LoginMethod>();

    function handlePageShow(event: PageTransitionEvent) {
        if (event.persisted) {
            pending = undefined;
        }
    }
</script>

<svelte:window onpageshow={handlePageShow} />

<div class="flex min-h-svh flex-col bg-background text-foreground">
    <header class="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-6">
        {@render brand()}
        <Button href={signUpHref} variant="ghost">Create account</Button>
    </header>

    <main
        class="mx-auto flex w-full max-w-[23.5rem] flex-1 flex-col gap-6 px-5 pt-[clamp(2.5rem,14svh,9rem)] pb-16"
    >
        <Typography.H1 class="m-0 text-2xl">Sign in</Typography.H1>
        <LoginProviders bind:pending {onProviderSignIn} />
        <div class="flex items-center gap-3 text-sm leading-none text-foreground-muted">
            <hr class="m-0 flex-1 border-0 border-t-[length:var(--border-size)] border-border" />
            or
            <hr class="m-0 flex-1 border-0 border-t-[length:var(--border-size)] border-border" />
        </div>
        <LoginForm bind:pending {forgotPasswordHref} {onSignIn} />
    </main>
</div>
