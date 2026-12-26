<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import type { ColorOption } from '@sivir-ui/svelte/components/color-picker';
    import * as ColorPicker from '@sivir-ui/svelte/components/color-picker';
    import { Input } from '@sivir-ui/svelte/components/input';

    const swatches: ColorOption[] = [
        { label: 'Indigo', value: '#5e6ad2' },
        { label: 'Teal', value: '#0d9488' },
        { label: 'Amber', value: '#d97706' },
        { label: 'Rose', value: '#e11d48' }
    ];

    let name = $state('Customer request');
    let color = $state('#0d9488');
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>New label</Card.Title>
    </Card.Header>
    <Card.Content>
        <div class="flex flex-col items-start gap-4">
            <Input bind:value={name} label="Name" class="w-full" />
            <ColorPicker.Root
                label="Color"
                value={color}
                options={swatches}
                onValueChange={(value) => {
                    color = value;
                }}
            >
                <ColorPicker.Trigger />
                <ColorPicker.Content />
            </ColorPicker.Root>
        </div>
    </Card.Content>
    <Card.Footer>
        <Button disabled={name.trim() === ''}>Create label</Button>
    </Card.Footer>
</Card.Root>
