import type { Manifest } from '@sivir-ui/svelte/_manifest/types';
import { type ComponentPart, type ComponentSlug, componentAnatomy } from './component-anatomy';
import { componentSummaries } from './component-summaries';
import { components, sanitizeComponent } from './components';
import type { ComponentApiPart } from './components/docs/api-reference-types';
import { componentApi } from './generated/component-api';

export type ComponentApiSection = ComponentApiPart & { summary?: string };

export type ComponentInstall = {
    /** `bunx @sivir-ui/svelte add <slug>`; copies the source into `$lib/sivir/components/<slug>`. */
    cli: string;
    cliImport: string;
    /** `bun add @sivir-ui/svelte`; imports resolve from the package. */
    package: string;
    packageImport: string;
};

export type ComponentDocMeta = {
    slug: ComponentSlug;
    /** Display name, e.g. "Dropdown Menu". */
    title: string;
    /** `Sivir · <title>`, for `<title>`. */
    pageTitle: string;
    /** One short line for cards, search, and `<meta name="description">`. */
    summary: string;
    /** The package manifest's technical description, used by the Markdown export. */
    description: string;
    version: string;
    visibility: Manifest['visibility'];
    /** Sivir components the CLI installs alongside this one. */
    dependencies: string[];
    /** Shared utilities the CLI installs alongside this one. */
    shared: string[];
    install: ComponentInstall;
    anatomy: readonly ComponentPart[];
    /** Generated props per exported part, in anatomy order. */
    api: ComponentApiSection[];
    href: string;
    markdownHref: string;
};

const manifests = import.meta.glob<{ manifest: Manifest }>(
    '../../../../packages/sivir/src/components/*/manifest.ts',
    { eager: true }
);

const namespaces = components
    .map((slug) => ({ slug, namespace: sanitizeComponent(slug).replaceAll(' ', '') }))
    .sort((left, right) => right.namespace.length - left.namespace.length);

/** The component that owns a Sivir props type such as `PopoverTriggerProps`. */
export function acceptedTypeOwner(typeName: string): ComponentSlug | undefined {
    if (!/^[A-Z]\w*Props$/.test(typeName)) return undefined;
    return namespaces.find(({ namespace }) => typeName.startsWith(namespace))?.slug;
}

export function isComponentSlug(value: string): value is ComponentSlug {
    return (components as readonly string[]).includes(value);
}

function manifestFor(slug: ComponentSlug): Manifest {
    const entry = manifests[`../../../../packages/sivir/src/components/${slug}/manifest.ts`];
    if (!entry) throw new Error(`Missing packages/sivir/src/components/${slug}/manifest.ts`);
    return entry.manifest;
}

function orderedApi(slug: ComponentSlug): ComponentApiSection[] {
    const anatomy: readonly ComponentPart[] = componentAnatomy[slug];
    const position = (part: ComponentApiPart) => {
        const index = anatomy.findIndex(
            (entry) => entry.name === part.name || part.aliases.includes(entry.name)
        );
        return index === -1 ? anatomy.length : index;
    };

    return componentApi[slug]
        .map((part, index) => ({ part, index }))
        .sort(
            (left, right) => position(left.part) - position(right.part) || left.index - right.index
        )
        .map(({ part }) => ({
            ...part,
            summary: anatomy.find((entry) => entry.name === part.name)?.description
        }));
}

export function getComponentDocMeta(slug: ComponentSlug): ComponentDocMeta {
    const manifest = manifestFor(slug);
    const title = sanitizeComponent(slug);

    return {
        slug,
        title,
        pageTitle: `Sivir · ${title}`,
        summary: componentSummaries[slug],
        description: manifest.description ?? componentSummaries[slug],
        version: manifest.version,
        visibility: manifest.visibility,
        dependencies: manifest.components,
        shared: manifest.shared,
        install: {
            cli: `bunx @sivir-ui/svelte add ${slug}`,
            cliImport: `$lib/sivir/components/${slug}`,
            package: 'bun add @sivir-ui/svelte',
            packageImport: `@sivir-ui/svelte/components/${slug}`
        },
        anatomy: componentAnatomy[slug],
        api: orderedApi(slug),
        href: `/docs/components/${slug}`,
        markdownHref: `/docs/components/${slug}.md`
    };
}
