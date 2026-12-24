import { toast } from '@sivir-ui/svelte/components/toast';
import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
import { DEFAULT_THEME, parseTheme, type Theme } from '@sivir-ui/svelte/themes/theme';
import { dev } from '$app/env';

function failed(title: string, description: string) {
    toast({
        title,
        description,
        type: 'error',
        duration: 3200
    });
}

export async function fetchRegistryTheme(slug: string): Promise<Theme | null> {
    const title = `Could not load ${slug}`;
    let response: Response;

    try {
        response = await fetch(`/api/themes/${encodeURIComponent(slug)}`);
    } catch {
        failed(title, 'The theme registry is unreachable.');
        return null;
    }

    if (!response.ok) {
        failed(title, (await response.text()) || 'The theme registry did not respond.');
        return null;
    }

    try {
        return parseTheme(await response.json());
    } catch {
        failed(title, 'The registry returned a theme this version cannot read.');
        return null;
    }
}

/** The built-in preset a draft can be written back to, which only a local dev server allows. */
export function savablePreset(slug: string): Theme | null {
    if (!dev || slug === DEFAULT_THEME.slug) {
        return null;
    }

    return builtInThemePresets.find((preset) => preset.slug === slug) ?? null;
}

export async function saveToPreset(theme: Theme, preset: Theme): Promise<Theme | null> {
    const saved: Theme = {
        ...theme,
        slug: preset.slug,
        name: preset.name,
        description: preset.description,
        publisher: preset.publisher
    };
    const response = await fetch(`/api/dev/presets/${encodeURIComponent(saved.slug)}`, {
        method: 'PUT',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(saved)
    });

    if (!response.ok) {
        failed(
            `Could not save ${saved.name}`,
            (await response.text()) || 'The dev server rejected the preset.'
        );
        return null;
    }

    toast({
        title: `${saved.name} saved`,
        description: 'Wrote the preset to builtin-presets.ts.',
        type: 'success',
        duration: 2200
    });

    return saved;
}
