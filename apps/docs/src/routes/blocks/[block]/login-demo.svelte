<script lang="ts">
    import { Login, type LoginCredentials, type LoginResult } from '@sivir-ui/svelte/blocks/login';
    import BrandMark from '@sivir-ui/svelte/brand-mark';

    const responseTime = 1100;

    function respond(result: LoginResult): Promise<LoginResult> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(result);
            }, responseTime);
        });
    }

    function signIn({ password }: LoginCredentials) {
        if (password === 'wrong') {
            return respond({
                ok: false,
                message: "That email and password don't match. Try again or reset your password."
            });
        }

        return respond({
            ok: true
        });
    }

    function signInWithProvider() {
        return respond({
            ok: false,
            message: 'This preview has no accounts to connect. Use an email and password.'
        });
    }
</script>

<Login
    signUpHref="#create-account"
    forgotPasswordHref="#forgot-password"
    onSignIn={signIn}
    onProviderSignIn={signInWithProvider}
>
    {#snippet brand()}
        <a
            href="#home"
            aria-label="Sivir home"
            class="flex rounded-[var(--radius-sm)] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
        >
            <BrandMark size={22} />
        </a>
    {/snippet}
</Login>
