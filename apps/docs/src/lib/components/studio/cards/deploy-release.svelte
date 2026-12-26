<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import { type TaskStep, TaskSteps } from '@sivir-ui/svelte/components/task-steps';

    const deploySteps: TaskStep[] = [
        {
            id: 'install',
            label: 'Install dependencies',
            meta: '6.2s'
        },
        {
            id: 'build',
            label: 'Build',
            meta: '18.4s'
        },
        {
            id: 'checks',
            label: 'Run checks',
            meta: '9.1s'
        },
        {
            id: 'deploy',
            label: 'Deploy to edge'
        }
    ];
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Deploy release</Card.Title>
        <Card.Description>web-2418 on main</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <TaskSteps steps={deploySteps} current={3} label="Deploy progress" />
        <Progress value={78} />
    </Card.Content>
</Card.Root>
