<script lang="ts">
    import Account from './cards/account.svelte';
    import Agenda from './cards/agenda.svelte';
    import AgentActivity from './cards/agent-activity.svelte';
    import CodeReview from './cards/code-review.svelte';
    import ConnectApp from './cards/connect-app.svelte';
    import CookieSettings from './cards/cookie-settings.svelte';
    import CreateAccount from './cards/create-account.svelte';
    import DeleteWorkspace from './cards/delete-workspace.svelte';
    import DeployRelease from './cards/deploy-release.svelte';
    import ExportQuestion from './cards/export-question.svelte';
    import Faq from './cards/faq.svelte';
    import Library from './cards/library.svelte';
    import LoadingFeed from './cards/loading-feed.svelte';
    import MoveGoal from './cards/move-goal.svelte';
    import NewLabel from './cards/new-label.svelte';
    import Notifications from './cards/notifications.svelte';
    import Payments from './cards/payments.svelte';
    import PlanUsage from './cards/plan-usage.svelte';
    import Prompt from './cards/prompt.svelte';
    import ReportIssue from './cards/report-issue.svelte';
    import Revenue from './cards/revenue.svelte';
    import ShareProject from './cards/share-project.svelte';
    import Storage from './cards/storage.svelte';
    import Subscriptions from './cards/subscriptions.svelte';
    import SupportChat from './cards/support-chat.svelte';
    import TeamMembers from './cards/team-members.svelte';
    import TrafficSources from './cards/traffic-sources.svelte';
    import UpgradePlan from './cards/upgrade-plan.svelte';
    import Uploads from './cards/uploads.svelte';
    import Visitors from './cards/visitors.svelte';
    import WorkingHours from './cards/working-hours.svelte';
</script>

<div class="columns-[20rem] gap-4 [&>*]:mb-4 [&>*]:break-inside-avoid">
    <Revenue />
    <CreateAccount />
    <SupportChat />
    <PlanUsage />
    <Prompt />
    <ShareProject />
    <ExportQuestion />
    <CookieSettings />
    <Visitors />
    <Subscriptions />
    <WorkingHours />
    <Faq />
    <Agenda />
    <LoadingFeed />
    <TrafficSources />
    <MoveGoal />
    <Uploads />
    <ReportIssue />
    <Notifications />
    <UpgradePlan />
    <DeleteWorkspace />
    <Account />
    <CodeReview />
    <Library />
    <TeamMembers />
    <Storage />
    <ConnectApp />
    <NewLabel />
    <Payments />
    <DeployRelease />
    <AgentActivity />
</div>
