export const blockUsage: Record<string, string> = {
    login: `<script lang="ts">
    import { goto } from '$app/navigation';
    import {
        Login,
        type LoginCredentials,
        type LoginProvider,
        type LoginResult
    } from '$lib/sivir/blocks/login';

    async function signIn(credentials: LoginCredentials): Promise<LoginResult> {
        const response = await fetch('/api/session', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(credentials)
        });

        if (response.status === 401) {
            return { ok: false, message: "That email and password don't match." };
        }
        if (!response.ok) {
            return { ok: false, message: "Couldn't sign you in. Try again in a moment." };
        }

        await goto('/');
        return { ok: true };
    }

    async function signInWith(provider: LoginProvider): Promise<LoginResult> {
        window.location.assign(\`/auth/\${provider}\`);
        return { ok: true };
    }
</script>

<Login
    signUpHref="/sign-up"
    forgotPasswordHref="/forgot-password"
    onSignIn={signIn}
    onProviderSignIn={signInWith}
>
    {#snippet brand()}
        <a href="/" class="flex"><img src="/logo.svg" alt="Acme home" class="h-6" /></a>
    {/snippet}
</Login>`
};
