<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import { Label } from '@sivir-ui/svelte/components/label';
    import { tick } from 'svelte';
    import type { LoginFormProps } from '.';

    let { pending = $bindable(), forgotPasswordHref, onSignIn }: LoginFormProps = $props();

    const id = $props.id();
    const invalidClass =
        'border-[color-mix(in_srgb,var(--color-error)_70%,transparent)] focus-visible:border-error';

    let email = $state('');
    let password = $state('');
    let emailInput = $state<HTMLInputElement>();
    let passwordInput = $state<HTMLInputElement>();
    let passwordVisible = $state(false);
    let signedIn = $state(false);
    let emailError = $state('');
    let passwordError = $state('');
    let formError = $state('');

    $effect(() => {
        if (pending) {
            clearErrors();
        }
    });

    function clearErrors() {
        emailError = '';
        passwordError = '';
        formError = '';
    }

    function validate() {
        if (email.trim() === '') {
            emailError = 'Enter your email address.';
        } else if (!emailInput?.validity.valid) {
            emailError = 'Enter a full email address, like name@example.com.';
        } else {
            emailError = '';
        }
        passwordError = password === '' ? 'Enter your password.' : '';
    }

    async function submit(event: SubmitEvent) {
        event.preventDefault();

        if (pending) {
            return;
        }

        formError = '';
        validate();

        if (emailError) {
            emailInput?.focus();
            return;
        }
        if (passwordError) {
            passwordInput?.focus();
            return;
        }

        pending = 'password';

        try {
            const result = await onSignIn({
                email: email.trim(),
                password
            });

            if (result.ok) {
                signedIn = true;
                return;
            }
            formError = result.message;
        } catch {
            formError = "Couldn't sign you in. Try again in a moment.";
        }

        pending = undefined;
        await tick();
        passwordInput?.focus();
        passwordInput?.select();
    }
</script>

{#snippet message(messageId: string, text: string)}
    {#if text}
        <p
            id={messageId}
            role="alert"
            class="m-0 text-sm text-pretty text-[color-mix(in_srgb,var(--color-error)_82%,var(--color-foreground))]"
        >
            {text}
        </p>
    {/if}
{/snippet}

<form method="post" novalidate onsubmit={submit} class="flex flex-col gap-4">
    <div class="flex flex-col gap-2">
        <Label for={`${id}-email`}>Email</Label>
        <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autocomplete="username"
            autocapitalize="none"
            spellcheck="false"
            required
            readonly={pending !== undefined}
            bind:value={email}
            bind:element={emailInput}
            oninput={() => {
                emailError = '';
            }}
            aria-invalid={emailError ? 'true' : undefined}
            aria-describedby={emailError ? `${id}-email-error` : undefined}
            class={['h-[calc(var(--size-button-lg,var(--size-control-lg))-var(--size-hairline))]', emailError && invalidClass]
                .filter(Boolean)
                .join(' ')}
        />
        {@render message(`${id}-email-error`, emailError)}
    </div>

    <div class="flex flex-col gap-2">
        <Label for={`${id}-password`}>Password</Label>
        <div class="relative">
            <Input
                id={`${id}-password`}
                name="password"
                type={passwordVisible ? 'text' : 'password'}
                autocomplete="current-password"
                autocapitalize="none"
                spellcheck="false"
                required
                readonly={pending !== undefined}
                bind:value={password}
                bind:element={passwordInput}
                oninput={() => {
                    passwordError = '';
                    formError = '';
                }}
                aria-invalid={passwordError || formError ? 'true' : undefined}
                aria-describedby={passwordError || formError ? `${id}-password-error` : undefined}
                class={[
                    'h-[calc(var(--size-button-lg,var(--size-control-lg))-var(--size-hairline))] pr-16',
                    (passwordError || formError) && invalidClass
                ]
                    .filter(Boolean)
                    .join(' ')}
            />
            <Button
                variant="ghost"
                size="sm"
                class="absolute inset-y-0 right-1.5 my-auto rounded-[var(--radius-md)] px-2 text-foreground-muted hover:text-foreground"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                aria-controls={`${id}-password`}
                onclick={() => {
                    passwordVisible = !passwordVisible;
                }}
            >
                {passwordVisible ? 'Hide' : 'Show'}
            </Button>
        </div>
        {@render message(`${id}-password-error`, passwordError || formError)}
    </div>

    <div class="flex flex-col gap-2 pt-2">
        <Button
            type="submit"
            size="lg"
            class="w-full"
            status={signedIn ? 'success' : pending === 'password' ? 'loading' : 'idle'}
            loadingLabel="Signing in"
            successLabel="Signed in"
            disabled={pending !== undefined && pending !== 'password'}
        >
            Sign in
        </Button>
        <Button href={forgotPasswordHref} variant="ghost" size="lg" class="w-full">
            Forgot password?
        </Button>
    </div>
</form>
