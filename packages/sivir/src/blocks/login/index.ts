import type { Snippet } from 'svelte';
import Login from './login.svelte';
import LoginForm from './login-form.svelte';
import LoginProviders from './login-providers.svelte';

export type LoginCredentials = {
    email: string;
    password: string;
};

export type LoginProvider = 'google' | 'github';

export type LoginMethod = 'password' | LoginProvider;

/** `message` is shown to the user, so write it for them. */
export type LoginResult =
    | {
          ok: true;
      }
    | {
          ok: false;
          message: string;
      };

export type LoginFormProps = {
    /** The method in progress. Shared so one sign-in locks the others. */
    pending?: LoginMethod;
    forgotPasswordHref: string;
    onSignIn: (credentials: LoginCredentials) => Promise<LoginResult>;
};

export type LoginProvidersProps = {
    /** The method in progress. Shared so one sign-in locks the others. */
    pending?: LoginMethod;
    onProviderSignIn: (provider: LoginProvider) => Promise<LoginResult>;
};

export type LoginProps = {
    /** Your logo, linked to your home page. */
    brand: Snippet;
    signUpHref: string;
    forgotPasswordHref: string;
    onSignIn: LoginFormProps['onSignIn'];
    onProviderSignIn: LoginProvidersProps['onProviderSignIn'];
};

export { Login, LoginForm, LoginProviders };
export default Login;
