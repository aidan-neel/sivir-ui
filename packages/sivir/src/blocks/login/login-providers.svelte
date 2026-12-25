<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import type { LoginProvider, LoginProvidersProps } from '.';
    import GitHubLogo from './github-logo.svelte';
    import GoogleLogo from './google-logo.svelte';

    let { pending = $bindable(), onProviderSignIn }: LoginProvidersProps = $props();

    const providers = [
        {
            id: 'google',
            name: 'Google',
            Logo: GoogleLogo
        },
        {
            id: 'github',
            name: 'GitHub',
            Logo: GitHubLogo
        }
    ] as const;

    let error = $state('');

    $effect(() => {
        if (pending) {
            error = '';
        }
    });

    async function signIn(provider: LoginProvider, name: string) {
        if (pending) {
            return;
        }

        pending = provider;

        try {
            const result = await onProviderSignIn(provider);

            if (result.ok) {
                return;
            }
            error = result.message;
        } catch {
            error = `Couldn't open ${name}. Try again in a moment.`;
        }
        pending = undefined;
    }
</script>

<div class="flex flex-col gap-2">
    {#each providers as { id, name, Logo } (id)}
        <Button
            variant="secondary"
            size="lg"
            class="w-full"
            loading={pending === id}
            loadingLabel={`Opening ${name}`}
            disabled={pending !== undefined && pending !== id}
            onclick={() => {
                void signIn(id, name);
            }}
        >
            <Logo class="mr-1 size-5 shrink-0" />
            Continue with {name}
        </Button>
    {/each}
    {#if error}
        <p
            role="alert"
            class="m-0 pt-1 text-sm text-pretty text-[color-mix(in_srgb,var(--color-error)_82%,var(--color-foreground))]"
        >
            {error}
        </p>
    {/if}
</div>
