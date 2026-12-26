import type { Manifest } from '@sivir-ui/svelte/_manifest/types';
import { isCommonProp, withoutRepeatedDefault } from './api-text';
import { type ComponentPart, type ComponentSlug, componentAnatomy } from './component-anatomy';
import { componentNesting, type PartNesting } from './component-nesting';
import { componentSummaries } from './component-summaries';
import { components, sanitizeComponent } from './components';
import type { ComponentApiPart, ComponentApiProp } from './components/docs/api-reference-types';
import { componentApi } from './generated/component-api';

export type ComponentApiSection = ComponentApiPart & {
    summary?: string;
    /** Plain `class` and `children` props, listed apart from the ones worth looking up. */
    commonProps: ComponentApiProp[];
};

export type AnatomyNode = ComponentPart & {
    /** The part's entry in the API reference. */
    apiId: string;
    children: AnatomyNode[];
};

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
    anatomy: AnatomyNode[];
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

export function apiPartId(partName: string): string {
    return `api-${partName.replace('.', '-').toLowerCase()}`;
}

/** Nests a component's parts the way they compose; parts without a place stay at the top level. */
export function anatomyTree(slug: ComponentSlug): AnatomyNode[] {
    const parts: readonly ComponentPart[] = componentAnatomy[slug];
    const namespace = parts[0]?.name.split('.')[0];
    const placed = new Set<string>();

    function node(part: ComponentPart, children: AnatomyNode[]): AnatomyNode {
        const owner = componentApi[slug].find(({ aliases }) => aliases.includes(part.name));

        return {
            ...part,
            apiId: apiPartId(owner?.name ?? part.name),
            children
        };
    }

    function branch(nesting: PartNesting): AnatomyNode[] {
        return Object.entries(nesting).map(([shortName, children]) => {
            const name = `${namespace}.${shortName}`;
            const part = parts.find((entry) => entry.name === name);

            if (!part || placed.has(name)) {
                throw new Error(`${slug}: ${name} must appear once in the component anatomy.`);
            }

            placed.add(name);

            return node(part, branch(children));
        });
    }

    const nested = branch(componentNesting[slug] ?? {});
    const rest = parts.filter((part) => !placed.has(part.name)).map((part) => node(part, []));

    return [...nested, ...rest];
}

function flatten(nodes: readonly AnatomyNode[]): AnatomyNode[] {
    return nodes.flatMap((node) => [node, ...flatten(node.children)]);
}

function orderedApi(slug: ComponentSlug, anatomy: readonly AnatomyNode[]): ComponentApiSection[] {
    const order = flatten(anatomy);
    const position = (part: ComponentApiPart) => {
        const index = order.findIndex((entry) => entry.name === part.name);
        return index === -1 ? order.length : index;
    };

    return componentApi[slug]
        .map((part, index) => ({ part, index }))
        .sort(
            (left, right) => position(left.part) - position(right.part) || left.index - right.index
        )
        .map(({ part }) => ({
            ...part,
            summary: order.find((entry) => entry.name === part.name)?.description,
            props: part.props
                .filter((prop) => !isCommonProp(prop))
                .map((prop) => ({
                    ...prop,
                    description: withoutRepeatedDefault(prop.description, prop.default)
                })),
            commonProps: part.props
                .filter(isCommonProp)
                .toSorted((a, b) => b.name.localeCompare(a.name))
        }));
}

export function getComponentDocMeta(slug: ComponentSlug): ComponentDocMeta {
    const manifest = manifestFor(slug);
    const title = sanitizeComponent(slug);
    const anatomy = anatomyTree(slug);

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
        anatomy,
        api: orderedApi(slug, anatomy),
        href: `/docs/components/${slug}`,
        markdownHref: `/docs/components/${slug}.md`
    };
}
