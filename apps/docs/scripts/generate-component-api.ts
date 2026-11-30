import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import ts from 'typescript';
import type {
    ComponentApiPart,
    ComponentApiProp
} from '../src/lib/components/docs/api-reference-types.ts';
import { components } from '../src/lib/components.ts';

const docsRoot = resolve(import.meta.dirname, '..');
const packageSrc = resolve(docsRoot, '../../packages/sivir/src');
const componentsDir = join(packageSrc, 'components');
const outFile = join(docsRoot, 'src/lib/generated/component-api.ts');
const virtualSuffix = '.api.ts';
const ambientFile = join(componentsDir, '__component-api-ambient.d.ts');
const wrapperTypes = new Set(['Partial', 'Required', 'Readonly', 'Omit', 'Pick', 'NonNullable']);
const maxLiteralMembers = 16;

const ambientSource = `declare module '*.svelte' {
    import type { Component } from 'svelte';
    const component: Component<any>;
    export default component;
}`;

function svelteScript(file: string): string {
    const source = readFileSync(file, 'utf8');
    const scripts = [...source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
    const isModule = (attributes: string) => /\bmodule\b|context=["']module["']/.test(attributes);
    return [
        ...scripts.filter(([, attributes]) => isModule(attributes ?? '')),
        ...scripts.filter(([, attributes]) => !isModule(attributes ?? ''))
    ]
        .map(([, , body]) => body)
        .join('\n');
}

function svelteFilesOf(slug: string): string[] {
    return readdirSync(join(componentsDir, slug))
        .filter((name) => name.endsWith('.svelte'))
        .map((name) => join(componentsDir, slug, name));
}

function createProgram(slugs: readonly string[]): ts.Program {
    const virtualFiles = new Map<string, string>([[ambientFile, ambientSource]]);
    for (const slug of slugs) {
        for (const file of svelteFilesOf(slug)) {
            virtualFiles.set(file + virtualSuffix, svelteScript(file));
        }
    }

    const options: ts.CompilerOptions = {
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        allowImportingTsExtensions: true,
        types: [],
        paths: {
            '@sivir-ui/svelte': [join(packageSrc, 'index.ts')],
            '@sivir-ui/svelte/*': [join(packageSrc, '*')]
        }
    };
    const host = ts.createCompilerHost(options, true);
    const { fileExists, readFile, getSourceFile } = host;
    host.fileExists = (file) => virtualFiles.has(file) || fileExists(file);
    host.readFile = (file) => virtualFiles.get(file) ?? readFile(file);
    host.getSourceFile = (file, language, onError, create) => {
        const virtual = virtualFiles.get(file);
        if (virtual === undefined) return getSourceFile(file, language, onError, create);
        return ts.createSourceFile(file, virtual, language, true, ts.ScriptKind.TS);
    };

    const indexes = slugs.map((slug) => join(componentsDir, slug, 'index.ts'));
    return ts.createProgram([...indexes, ...virtualFiles.keys()], options, host);
}

function pascalCase(slug: string): string {
    return slug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
}

function displayName(slug: string, exportName: string): string {
    const namespace = pascalCase(slug);
    return exportName.startsWith(namespace) ? exportName : `${namespace}.${exportName}`;
}

function componentExports(slug: string, index: ts.SourceFile): Map<string, string[]> {
    const dir = join(componentsDir, slug);
    const imports = new Map<string, string>();
    const files = new Map<string, string[]>();
    const add = (file: string, name: string) => {
        files.set(file, [...(files.get(file) ?? []), displayName(slug, name)]);
    };

    for (const statement of index.statements) {
        if (
            ts.isImportDeclaration(statement) &&
            ts.isStringLiteral(statement.moduleSpecifier) &&
            statement.moduleSpecifier.text.endsWith('.svelte') &&
            statement.importClause?.name
        ) {
            imports.set(
                statement.importClause.name.text,
                resolve(dir, statement.moduleSpecifier.text)
            );
        }
        if (!ts.isExportDeclaration(statement) || statement.isTypeOnly) continue;
        if (!statement.exportClause || !ts.isNamedExports(statement.exportClause)) continue;
        const from =
            statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)
                ? statement.moduleSpecifier.text
                : undefined;
        for (const element of statement.exportClause.elements) {
            if (element.isTypeOnly) continue;
            const local = (element.propertyName ?? element.name).text;
            if (from?.endsWith('.svelte') && local === 'default') {
                add(resolve(dir, from), element.name.text);
            } else if (!from && imports.has(local)) {
                add(imports.get(local) as string, element.name.text);
            }
        }
    }

    return files;
}

function findPropsDeclaration(file: ts.SourceFile): ts.VariableDeclaration | undefined {
    let found: ts.VariableDeclaration | undefined;
    const visit = (node: ts.Node) => {
        if (found) return;
        if (
            ts.isVariableDeclaration(node) &&
            node.initializer &&
            ts.isCallExpression(node.initializer) &&
            ts.isIdentifier(node.initializer.expression) &&
            node.initializer.expression.text === '$props'
        ) {
            found = node;
            return;
        }
        ts.forEachChild(node, visit);
    };
    visit(file);
    return found;
}

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();

type Binding = { bindable: boolean; default?: string };

function bindingsOf(declaration: ts.VariableDeclaration, file: ts.SourceFile) {
    const bindings = new Map<string, Binding>();
    if (!ts.isObjectBindingPattern(declaration.name)) return bindings;

    for (const element of declaration.name.elements) {
        if (element.dotDotDotToken) continue;
        const key = element.propertyName ?? element.name;
        if (!ts.isIdentifier(key) && !ts.isStringLiteral(key)) continue;
        const initializer = element.initializer;
        if (
            initializer &&
            ts.isCallExpression(initializer) &&
            ts.isIdentifier(initializer.expression) &&
            initializer.expression.text === '$bindable'
        ) {
            const fallback = initializer.arguments[0];
            bindings.set(key.text, {
                bindable: true,
                default: fallback ? collapse(fallback.getText(file)) : undefined
            });
        } else {
            bindings.set(key.text, {
                bindable: false,
                default: initializer ? collapse(initializer.getText(file)) : undefined
            });
        }
    }

    return bindings;
}

function isLibFile(file: string): boolean {
    return /[\\/]typescript[\\/]lib[\\/]/.test(file);
}

function createAnalyzer(checker: ts.TypeChecker, slug: string) {
    const ownDir = join(componentsDir, slug) + sep;
    const isOwn = (file: string) =>
        file.startsWith(packageSrc + sep) &&
        (file.startsWith(ownDir) || !file.startsWith(componentsDir + sep));

    function resolveSymbol(symbol: ts.Symbol | undefined): ts.Symbol | undefined {
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) return checker.getAliasedSymbol(symbol);
        return symbol;
    }

    function accepts(
        node: ts.TypeNode | ts.ExpressionWithTypeArguments,
        found: Set<string>,
        seen: Set<ts.Node>
    ) {
        if (seen.has(node)) return;
        seen.add(node);
        if (ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node)) {
            for (const member of node.types) accepts(member, found, seen);
            return;
        }
        if (ts.isParenthesizedTypeNode(node)) {
            accepts(node.type, found, seen);
            return;
        }
        const reference = ts.isTypeReferenceNode(node)
            ? node.typeName
            : ts.isExpressionWithTypeArguments(node)
              ? node.expression
              : undefined;
        if (!reference) return;

        const name = reference.getText().split('.').at(-1) ?? '';
        const declaration = resolveSymbol(checker.getSymbolAtLocation(reference))
            ?.declarations?.[0];
        if (!declaration) return;
        const file = declaration.getSourceFile().fileName;

        if (isLibFile(file)) {
            if (wrapperTypes.has(name) && node.typeArguments?.[0]) {
                accepts(node.typeArguments[0], found, seen);
            }
            return;
        }
        if (!isOwn(file)) {
            const typeArguments = node.typeArguments?.map((argument) =>
                collapse(argument.getText())
            );
            found.add(typeArguments ? `${name}<${typeArguments.join(', ')}>` : name);
            return;
        }
        if (ts.isTypeAliasDeclaration(declaration)) {
            accepts(declaration.type, found, seen);
        } else if (ts.isInterfaceDeclaration(declaration)) {
            for (const clause of declaration.heritageClauses ?? []) {
                for (const type of clause.types) accepts(type, found, seen);
            }
        }
    }

    function writtenLiterals(node: ts.TypeNode, seen = new Set<ts.Node>()): string[] | undefined {
        if (seen.has(node)) return undefined;
        seen.add(node);
        if (ts.isParenthesizedTypeNode(node)) return writtenLiterals(node.type, seen);
        if (ts.isUnionTypeNode(node)) {
            const members = node.types.map((member) => writtenLiterals(member, seen));
            return members.every((member) => member !== undefined) ? members.flat() : undefined;
        }
        if (node.kind === ts.SyntaxKind.UndefinedKeyword) return [];
        if (node.kind === ts.SyntaxKind.BooleanKeyword) return ['boolean'];
        if (ts.isLiteralTypeNode(node)) {
            if (ts.isStringLiteral(node.literal)) return [`'${node.literal.text}'`];
            if (node.literal.kind === ts.SyntaxKind.UndefinedKeyword) return [];
            return [node.literal.getText()];
        }
        if (!ts.isTypeReferenceNode(node) || node.typeArguments) return undefined;
        const declaration = resolveSymbol(checker.getSymbolAtLocation(node.typeName))
            ?.declarations?.[0];
        if (!declaration || !ts.isTypeAliasDeclaration(declaration)) return undefined;
        if (!declaration.getSourceFile().fileName.startsWith(packageSrc + sep)) return undefined;
        return writtenLiterals(declaration.type, seen);
    }

    function literalList(literals: string[]): string | undefined {
        const unique = [...new Set(literals)];
        if (!unique.length || unique.length > maxLiteralMembers) return undefined;
        const hasBoolean = unique.includes('true') && unique.includes('false');
        const parts = hasBoolean
            ? [...unique.filter((text) => text !== 'true' && text !== 'false'), 'boolean']
            : unique;
        return [...new Set(parts)].join(' | ');
    }

    function checkerLiteral(type: ts.Type): string | undefined {
        if (type.isStringLiteral()) return `'${type.value}'`;
        if (type.isNumberLiteral()) return String(type.value);
        if (type.flags & ts.TypeFlags.BooleanLiteral) return checker.typeToString(type);
        return undefined;
    }

    function typeText(symbol: ts.Symbol, location: ts.Node): string {
        const written = symbol.declarations?.find(
            (declaration): declaration is ts.PropertySignature =>
                ts.isPropertySignature(declaration) &&
                declaration.type !== undefined &&
                isOwn(declaration.getSourceFile().fileName)
        )?.type;
        if (written) {
            const literals = writtenLiterals(written);
            const text = literals ? literalList(literals) : collapse(written.getText());
            if (text) return text.replace(/\s*\|\s*undefined\b/g, '');
        }

        const type = checker.getTypeOfSymbolAtLocation(symbol, location);
        const members = (type.isUnion() ? type.types : [type]).filter(
            (member) => !(member.flags & ts.TypeFlags.Undefined)
        );
        const literals = members.map(checkerLiteral);
        if (literals.every((text) => text !== undefined)) {
            const text = literalList(literals as string[]);
            if (text) return text;
        }
        return checker
            .typeToString(
                type,
                location,
                ts.TypeFormatFlags.NoTruncation |
                    ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType
            )
            .replace(/\s*\|\s*undefined\b/g, '');
    }

    function description(symbol: ts.Symbol): string | undefined {
        const text = ts.displayPartsToString(symbol.getDocumentationComment(checker));
        let first = collapse(text.split(/\n\s*\n/)[0] ?? '');
        if (first.endsWith(':')) first = first.slice(0, first.lastIndexOf('. ') + 1);
        return first || undefined;
    }

    function jsDocDefault(symbol: ts.Symbol): string | undefined {
        const tag = symbol
            .getJsDocTags(checker)
            .find((entry) => entry.name === 'default' || entry.name === 'defaultValue');
        const text = tag?.text ? collapse(ts.displayPartsToString(tag.text)) : '';
        return text || undefined;
    }

    function propsOf(declaration: ts.VariableDeclaration, file: ts.SourceFile) {
        const annotation = declaration.type;
        if (!annotation) return { props: [], accepts: [] };

        const bindings = bindingsOf(declaration, file);
        const type = checker.getTypeFromTypeNode(annotation);
        const members = type.isUnion() ? type.types : [type];
        const symbols = new Map<string, { symbol: ts.Symbol; count: number }>();
        for (const member of members) {
            for (const symbol of checker.getPropertiesOfType(member)) {
                const entry = symbols.get(symbol.name);
                symbols.set(symbol.name, {
                    symbol: entry?.symbol ?? symbol,
                    count: (entry?.count ?? 0) + 1
                });
            }
        }

        const props: ComponentApiProp[] = [];
        for (const { symbol, count } of symbols.values()) {
            const own = symbol.declarations?.some((entry) => isOwn(entry.getSourceFile().fileName));
            if (!own) continue;
            const binding = bindings.get(symbol.name);
            const prop: ComponentApiProp = {
                name: symbol.name,
                type: typeText(symbol, annotation),
                required: !(symbol.flags & ts.SymbolFlags.Optional) && count === members.length,
                bindable: binding?.bindable ?? false
            };
            const fallback = binding?.default ?? jsDocDefault(symbol);
            if (fallback !== undefined) prop.default = fallback;
            const text = description(symbol);
            if (text) prop.description = text;
            props.push(prop);
        }

        const found = new Set<string>();
        accepts(annotation, found, new Set());
        return { props, accepts: [...found].sort() };
    }

    return { propsOf };
}

function componentApi(program: ts.Program, slug: string): ComponentApiPart[] {
    const checker = program.getTypeChecker();
    const index = program.getSourceFile(join(componentsDir, slug, 'index.ts'));
    if (!index) throw new Error(`Missing packages/sivir/src/components/${slug}/index.ts`);
    const { propsOf } = createAnalyzer(checker, slug);

    return [...componentExports(slug, index)].map(([file, names]) => {
        const ordered = [...names].sort((left, right) => {
            return Number(right.includes('.')) - Number(left.includes('.'));
        });
        const script = program.getSourceFile(file + virtualSuffix);
        if (!script) throw new Error(`Could not read the script block of ${file}`);
        const declaration = findPropsDeclaration(script);
        const { props, accepts } = declaration
            ? propsOf(declaration, script)
            : { props: [], accepts: [] };

        return {
            name: ordered[0] as string,
            aliases: ordered.slice(1),
            props,
            accepts
        };
    });
}

function render(): string {
    const onDisk = readdirSync(componentsDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
        .map((entry) => entry.name);
    const missing = onDisk.filter((slug) => !(components as readonly string[]).includes(slug));
    if (missing.length) {
        throw new Error(
            `Add ${missing.join(', ')} to apps/docs/src/lib/components.ts before generating.`
        );
    }

    const program = createProgram(components);
    const api = Object.fromEntries(components.map((slug) => [slug, componentApi(program, slug)]));

    return [
        '// Generated by apps/docs/scripts/generate-component-api.ts. Do not edit by hand.',
        '// Regenerate with `bun --cwd=apps/docs scripts/generate-component-api.ts`.',
        "import type { ComponentSlug } from '#lib/component-anatomy.js';",
        "import type { ComponentApiPart } from '#lib/components/docs/api-reference-types.js';",
        '',
        `export const componentApi: Record<ComponentSlug, ComponentApiPart[]> = ${JSON.stringify(api, null, 4)};`,
        ''
    ].join('\n');
}

const output = render();
if (process.argv.includes('--check')) {
    const current = existsSync(outFile) ? readFileSync(outFile, 'utf8') : '';
    if (current !== output) {
        console.error(
            'apps/docs/src/lib/generated/component-api.ts is stale. Run `bun --cwd=apps/docs scripts/generate-component-api.ts`.'
        );
        process.exit(1);
    }
    console.log('component-api.ts is up to date.');
} else {
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, output);
    console.log(`Wrote ${outFile}`);
}
