import type { ComponentApiProp } from './components/docs/api-reference-types';

export type AcceptedAttributes = {
    /** The HTML element whose attributes are accepted, when there is a single one. */
    element?: string;
    /** Says which elements are covered when no single tag name applies. */
    label?: string;
};

const elementNames: Record<string, string> = {
    Anchor: 'a',
    Img: 'img',
    Paragraph: 'p',
    UList: 'ul'
};

function escapeRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Drops a "Defaults to x" statement that repeats the prop's own default. */
export function withoutRepeatedDefault(
    description: string | undefined,
    fallback: string | undefined
): string | undefined {
    if (!description || fallback === undefined) {
        return description;
    }

    const value = escapeRegExp(fallback.replace(/^'(.*)'$/, '$1'));
    const sentence = new RegExp(`\\s*Defaults to \`?${value}\`?\\.(?=\\s|$)`);
    const aside = new RegExp(`\\s*\\((?:defaults to )?\`?${value}\`?\\)`, 'i');

    return description.replace(sentence, '').replace(aside, '').trim() || undefined;
}

/** Splits "Intro: - `a`: one. - `b`: two." into its lead-in and list items. */
export function descriptionList(description: string): { intro: string; items: string[] } {
    const [intro = '', ...items] = description.split(/\s+-\s+(?=`)/);

    return {
        intro,
        items
    };
}

/** `class` and `children` work the same on every part, so they need no row of their own. */
export function isCommonProp(prop: ComponentApiProp): boolean {
    if (prop.description || prop.default !== undefined) {
        return false;
    }

    return (
        (prop.name === 'class' && prop.type === 'string') ||
        (prop.name === 'children' && prop.type === 'Snippet')
    );
}

/** Reads a Svelte attribute type such as `HTMLAttributes<HTMLDivElement>`. */
export function acceptedAttributes(typeName: string): AcceptedAttributes | undefined {
    const match = /^HTML(\w*)Attributes(?:<HTML(\w*)Element>)?$/.exec(typeName);

    if (!match) {
        return undefined;
    }

    const name = match[1] || match[2];

    if (!name) {
        return {
            label: 'HTML'
        };
    }

    if (name === 'Heading') {
        return {
            label: 'heading'
        };
    }

    return {
        element: elementNames[name] ?? name.toLowerCase()
    };
}
