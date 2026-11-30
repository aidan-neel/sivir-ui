<script lang="ts">
    import * as HoverCard from '@sivir-ui/svelte/components/hover-card';
</script>

<HoverCard.Root openDelay={0} closeDelay={0}>
    <HoverCard.Trigger href="#deployments">Production</HoverCard.Trigger>
    <HoverCard.Content side="right" align="start">
        <HoverCard.Title>Production deploy</HoverCard.Title>
        <HoverCard.Description>Last deployed 12 minutes ago from main.</HoverCard.Description>
    </HoverCard.Content>
</HoverCard.Root>
