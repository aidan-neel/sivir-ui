import type { ComponentSlug } from './component-anatomy';

export type SourceSnippet = {
    title: string;
    lang: string;
    code: string;
};

const pages = import.meta.glob<string>('../routes/docs/components/*/+page.svelte', {
    eager: true,
    query: '?raw',
    import: 'default'
});
const examples = import.meta.glob<string>('../routes/docs/components/*/examples/*.svelte', {
    eager: true,
    query: '?raw',
    import: 'default'
});

const nearbyHeading = 600;

function routeSource(sources: Record<string, string>, slug: string, file: string) {
    return sources[`../routes/docs/components/${slug}/${file}`];
}

function pageSource(slug: ComponentSlug): string {
    const source = routeSource(pages, slug, '+page.svelte');
    if (source === undefined)
        throw new Error(`Missing routes/docs/components/${slug}/+page.svelte`);
    return source;
}

export function exampleSource(slug: ComponentSlug, name: string): string {
    const source = routeSource(examples, slug, `examples/${name}.svelte`);
    if (source === undefined) {
        throw new Error(`Missing routes/docs/components/${slug}/examples/${name}.svelte`);
    }
    return source;
}

/** Hero harnesses take playground settings as props, so their source is not copyable. */
export function isPlaygroundHarness(source: string): boolean {
    return source.includes('$props(') || /from\s+['"]\.\.\/playground\/playground/.test(source);
}

function titleFromName(name: string): string {
    const words = name.split('-').join(' ');
    return words.charAt(0).toUpperCase() + words.slice(1);
}

type TemplateLiteral = { value?: string; end: number };

function readTemplateLiteral(source: string, start: number): TemplateLiteral {
    let raw = '';
    let interpolated = false;
    for (let index = start + 1; index < source.length; index++) {
        const char = source[index];
        if (char === '\\') {
            raw += char + source[index + 1];
            index++;
        } else if (char === '`') {
            const value = raw.replace(/\\(.)/g, (_, escaped: string) => {
                if (escaped === 'n') return '\n';
                if (escaped === 't') return '\t';
                return escaped;
            });
            return { value: interpolated ? undefined : value, end: index };
        } else if (char === '$' && source[index + 1] === '{') {
            interpolated = true;
            let depth = 0;
            for (index++; index < source.length; index++) {
                if (source[index] === '{') depth++;
                if (source[index] === '}' && --depth === 0) break;
            }
        } else {
            raw += char;
        }
    }
    return { end: source.length };
}

function constTemplate(script: string, name: string): string | undefined {
    const match = new RegExp(`\\bconst\\s+${name}\\s*(?::[^=]+)?=\\s*\``).exec(script);
    return match ? readTemplateLiteral(script, match.index + match[0].length - 1).value : undefined;
}

type CodeBlockTag = { attributes: string; inlineCode?: string };

function codeBlockTags(markup: string): CodeBlockTag[] {
    return [...markup.matchAll(/<CodeBlock\b/g)].map((match) => {
        let attributes = '';
        let inlineCode: string | undefined;
        let depth = 0;
        let index = match.index + match[0].length;
        while (index < markup.length) {
            const char = markup[index];
            if (char === '`') {
                const literal = readTemplateLiteral(markup, index);
                if (attributes.endsWith('code={')) inlineCode = literal.value;
                index = literal.end + 1;
                continue;
            }
            if (char === '{') depth++;
            if (char === '}') depth--;
            if (depth === 0 && char === '>') break;
            attributes += char;
            index++;
        }
        return { attributes, inlineCode };
    });
}

function splitPage(source: string) {
    const end = source.indexOf('</script>');
    return { script: source.slice(0, end), markup: source.slice(end) };
}

function headingBefore(markup: string, index: number): string | undefined {
    const headings = [
        ...markup.slice(0, index).matchAll(/<Typography\.H3\b[^>]*>([\s\S]*?)<\/Typography\.H3>/g)
    ];
    const last = headings.at(-1);
    if (!last || index - (last.index + last[0].length) > nearbyHeading) return undefined;
    const text = last[1]?.replace(/\s+/g, ' ').trim();
    return text && !text.includes('{') ? text : undefined;
}

/** Code blocks shown in a page's `#usage` section, in page order. */
export function usageSnippets(slug: ComponentSlug): SourceSnippet[] {
    const { script, markup } = splitPage(pageSource(slug));
    const section = /<section id="usage"[\s\S]*?<\/section>/.exec(markup)?.[0] ?? '';
    const snippets: SourceSnippet[] = [];

    for (const { attributes, inlineCode } of codeBlockTags(section)) {
        const lang = /\blang="([^"]+)"/.exec(attributes)?.[1] ?? 'svelte';
        const reference = /\bcode=\{([A-Za-z_$][\w$]*)\}/.exec(attributes)?.[1];
        const code = inlineCode ?? (reference ? constTemplate(script, reference) : undefined);
        if (code?.trim()) snippets.push({ title: 'Usage', lang, code: code.trim() });
    }

    return snippets;
}

/** Example files a page renders with their `?raw` source, excluding the hero and harnesses. */
export function pageExamples(slug: ComponentSlug): SourceSnippet[] {
    const source = pageSource(slug);
    const pattern = /import\s+(\w+)\s+from\s+'\.\/examples\/([\w-]+)\.svelte\?raw';?/g;
    const imports = [...source.matchAll(pattern)];
    const body = source.replace(pattern, (statement) => ' '.repeat(statement.length));

    return imports
        .map(([, identifier, name]) => ({
            name: name as string,
            index: body.search(new RegExp(`\\b${identifier}\\b`))
        }))
        .filter(({ name, index }) => index >= 0 && name !== 'hero')
        .sort((left, right) => left.index - right.index)
        .map(({ name, index }) => ({
            title: headingBefore(source, index) ?? titleFromName(name),
            lang: 'svelte',
            code: exampleSource(slug, name).trim()
        }))
        .filter(({ code }) => !isPlaygroundHarness(code));
}

/** The hero's copyable source when it is a static example file. */
export function staticHeroSource(slug: ComponentSlug): string | undefined {
    const source = routeSource(examples, slug, 'examples/hero.svelte');
    return source && !isPlaygroundHarness(source) ? source.trim() : undefined;
}
