import { parse } from 'svelte/compiler';
import { describe, expect, it } from 'vitest';
import {
    acceptedAttributes,
    descriptionList,
    isCommonProp,
    withoutRepeatedDefault
} from '#lib/api-text.js';
import { type ComponentSlug, componentAnatomy } from '#lib/component-anatomy.js';
import { type AnatomyNode, apiPartId, getComponentDocMeta } from '#lib/component-docs.js';
import { componentNesting } from '#lib/component-nesting.js';
import { usageSnippets } from '#lib/component-sources.js';
import { components } from '#lib/components.js';

const slugs = components as readonly ComponentSlug[];

type Placement = {
    name: string;
    parent: string | undefined;
};

function placements(
    nodes: readonly AnatomyNode[],
    ancestors: string[] = []
): Map<string, string[]> {
    const found = new Map<string, string[]>();

    for (const node of nodes) {
        found.set(node.name, ancestors);

        for (const [name, path] of placements(node.children, [...ancestors, node.name])) {
            found.set(name, path);
        }
    }

    return found;
}

function renderedParts(node: unknown, names: ReadonlySet<string>, parent?: string): Placement[] {
    if (!node || typeof node !== 'object') {
        return [];
    }

    if (Array.isArray(node)) {
        return node.flatMap((child) => {
            return renderedParts(child, names, parent);
        });
    }

    const { type, name } = node as { type?: string; name?: string };
    const isPart = type === 'Component' && name !== undefined && names.has(name);
    const children = Object.values(node).flatMap((child) => {
        return renderedParts(child, names, isPart ? name : parent);
    });

    return isPart ? [{ name, parent }, ...children] : children;
}

describe('component anatomy', () => {
    it.each(slugs)('%s lists every part once', (slug) => {
        const names = [...placements(getComponentDocMeta(slug).anatomy).keys()];
        const expected = componentAnatomy[slug].map((part) => {
            return part.name;
        });

        expect(names.toSorted()).toEqual(expected.toSorted());
    });

    it.each(Object.keys(componentNesting) as ComponentSlug[])(
        '%s nests its parts the way Usage composes them',
        (slug) => {
            const tree = placements(getComponentDocMeta(slug).anatomy);
            const names = new Set(tree.keys());
            const rendered = usageSnippets(slug).flatMap((snippet) => {
                return renderedParts(parse(snippet.code, { modern: true }).fragment, names);
            });

            for (const name of new Set(rendered.map((part) => part.name))) {
                const parents = rendered
                    .filter((part) => {
                        return part.name === name;
                    })
                    .map((part) => {
                        return part.parent;
                    });
                const ancestors = tree.get(name) ?? [];
                const isPlaced = parents.some((parent) => {
                    return parent === undefined || ancestors.includes(parent);
                });

                expect(isPlaced, `${name} inside ${parents.join(' or ')}`).toBe(true);
            }
        }
    );

    it.each(slugs)('%s links every part to an API entry', (slug) => {
        const { anatomy, api } = getComponentDocMeta(slug);
        const targets = new Set(
            api.map((part) => {
                return apiPartId(part.name);
            })
        );
        const visit = (nodes: readonly AnatomyNode[]) => {
            for (const node of nodes) {
                expect(targets, node.name).toContain(node.apiId);
                visit(node.children);
            }
        };

        visit(anatomy);
    });
});

describe('API reference text', () => {
    it('drops a default that the Default column already shows', () => {
        expect(withoutRepeatedDefault('Row height. Defaults to `32`.', '32')).toBe('Row height.');
        expect(withoutRepeatedDefault("Side to open on (defaults to 'right').", "'left'")).toBe(
            "Side to open on (defaults to 'right')."
        );
        expect(withoutRepeatedDefault('Defaults to `true`.', 'true')).toBeUndefined();
        expect(withoutRepeatedDefault('Defaults to the first number.', undefined)).toBe(
            'Defaults to the first number.'
        );
    });

    it('splits an inline list from its lead-in', () => {
        expect(descriptionList('Layout: - `a`: one. - `b`: two.')).toEqual({
            intro: 'Layout:',
            items: ['`a`: one.', '`b`: two.']
        });
        expect(descriptionList('Built-in - not a list.').items).toEqual([]);
    });

    it('keeps a documented class or children prop in the table', () => {
        const prop = {
            name: 'class',
            type: 'string',
            required: false,
            bindable: false
        };

        expect(isCommonProp(prop)).toBe(true);
        expect(isCommonProp({ ...prop, description: 'Styles the panel.' })).toBe(false);
        expect(isCommonProp({ ...prop, name: 'children', type: 'Snippet<[Row]>' })).toBe(false);
    });

    it('names the element behind an attribute type', () => {
        expect(acceptedAttributes('HTMLAttributes<HTMLDivElement>')).toEqual({ element: 'div' });
        expect(acceptedAttributes('HTMLAnchorAttributes')).toEqual({ element: 'a' });
        expect(acceptedAttributes('HTMLAttributes<HTMLElement>')).toEqual({ label: 'HTML' });
        expect(acceptedAttributes('ButtonProps')).toBeUndefined();
    });
});
