import type { Component } from 'svelte';
import type { ComponentSlug } from '#lib/component-anatomy.js';
import StaticPreview, { isStaticSlug } from './static-preview.svelte';

type PreviewProps = Record<string, unknown>;

export type IndexPreview = {
    component: Component<PreviewProps>;
    props: PreviewProps;
};

const heroes = import.meta.glob<{ default: Component<PreviewProps> }>(
    '/src/routes/docs/components/*/examples/hero.svelte'
);
const playgrounds = import.meta.glob<Record<string, unknown>>(
    '/src/routes/docs/components/*/playground/playground.ts'
);
const requiredProps: Partial<Record<ComponentSlug, PreviewProps>> = {
    pagination: {
        page: 3
    },
    'tag-input': {
        tags: ['svelte', 'tailwind']
    }
};
const requiredSettings: Partial<Record<ComponentSlug, PreviewProps>> = {
    'tag-input': {
        example: 'topics'
    }
};
const loaded = new Map<ComponentSlug, Promise<IndexPreview | undefined>>();

function isRecord(value: unknown): value is PreviewProps {
    return typeof value === 'object' && value !== null;
}

async function load(slug: ComponentSlug): Promise<IndexPreview | undefined> {
    if (isStaticSlug(slug)) {
        return {
            component: StaticPreview as unknown as Component<PreviewProps>,
            props: {
                slug
            }
        };
    }

    const directory = `/src/routes/docs/components/${slug}`;
    const loadHero = heroes[`${directory}/examples/hero.svelte`];

    if (!loadHero) {
        return undefined;
    }

    const [hero, playground] = await Promise.all([
        loadHero(),
        playgrounds[`${directory}/playground/playground.ts`]?.()
    ]);
    const defaults = Object.entries(playground ?? {}).find(([name]) => name.endsWith('Defaults'));
    const settings = {
        ...(isRecord(defaults?.[1]) ? defaults[1] : {}),
        ...requiredSettings[slug]
    };

    return {
        component: hero.default,
        props: {
            settings,
            ...settings,
            ...requiredProps[slug]
        }
    };
}

/** Loads a component's docs example once, so hovering again is instant. */
export function loadIndexPreview(slug: ComponentSlug) {
    const existing = loaded.get(slug);

    if (existing) {
        return existing;
    }

    const preview = load(slug).catch(() => {
        loaded.delete(slug);
        return undefined;
    });
    loaded.set(slug, preview);

    return preview;
}
