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
</Login>`,
    thread: `<script lang="ts">
    import * as Conversation from '$lib/sivir/components/conversation';
    import {
        Thread,
        type ThreadPart,
        type ThreadStatus,
        type ThreadStep
    } from '$lib/sivir/blocks/thread';

    type Turn = {
        id: string;
        question: string;
        steps: ThreadStep[];
        answer: ThreadPart[][];
        status: ThreadStatus;
    };

    let turns = $state<Turn[]>([]);

    function ask(turn: Turn) {
        turn.steps = [];
        turn.answer = [];
        turn.status = 'thinking';
        // Stream from your server and update the turn as events arrive:
        // turn.steps.push({ id, kind: 'search', query, sources: [], status: 'active' });
        // turn.status = 'answering';
        // turn.answer.push([{ text: '', sources }]);
        // turn.answer[0][0].text += delta;
        // turn.status = 'complete';
    }
</script>

<Conversation.Root class="h-full">
    <Conversation.Content>
        {#each turns as turn, index (turn.id)}
            <Thread
                question={turn.question}
                name="Ada"
                latest={index === turns.length - 1}
                steps={turn.steps}
                answer={turn.answer}
                status={turn.status}
                onRetry={() => ask(turn)}
            />
        {/each}
    </Conversation.Content>
    <Conversation.ScrollButton />
</Conversation.Root>`,
    agent: `<script lang="ts">
    import * as Conversation from '$lib/sivir/components/conversation';
    import {
        Agent,
        type AgentCall,
        type AgentChangedFile,
        type AgentStatus
    } from '$lib/sivir/blocks/agent';

    type Run = {
        id: string;
        request: string;
        thought: string;
        calls: AgentCall[];
        answer: string[];
        changedFiles: AgentChangedFile[];
        status: AgentStatus;
    };

    let runs = $state<Run[]>([]);

    function start(run: Run) {
        run.thought = '';
        run.calls = [];
        run.answer = [];
        run.changedFiles = [];
        run.status = 'thinking';
        // Stream from your server and update the run as events arrive:
        // run.thought += delta;
        // run.status = 'working';
        // run.calls.push({ id, kind: 'read', target: 'src/app.ts', status: 'running' });
        // run.calls[0].status = 'complete';
        // run.status = 'answering';
        // run.answer.push('');
        // run.answer[0] += delta;
        // run.status = 'complete';
    }
</script>

<Conversation.Root class="h-full">
    <Conversation.Content>
        {#each runs as run, index (run.id)}
            <Agent
                request={run.request}
                name="Ada"
                latest={index === runs.length - 1}
                thought={run.thought}
                calls={run.calls}
                answer={run.answer}
                changedFiles={run.changedFiles}
                status={run.status}
                onRetry={() => start(run)}
            />
        {/each}
    </Conversation.Content>
    <Conversation.ScrollButton />
</Conversation.Root>`
};
