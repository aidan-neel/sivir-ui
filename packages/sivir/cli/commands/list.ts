import pc from 'picocolors';
import { loadRegistryIndex, loadRegistryThemes } from '../registry';
import type { RegistryComponent } from '../types';

function truncate(text: string, width: number) {
    return text.length <= width ? text : `${text.slice(0, Math.max(width - 1, 0))}…`;
}

function printEntries(heading: string, entries: RegistryComponent[], nameWidth: number) {
    const descriptionWidth = Math.max((process.stdout.columns || 100) - nameWidth - 14, 20);

    console.log();
    console.log(`  ${pc.bold(heading)}`);
    console.log();
    for (const entry of entries) {
        console.log(
            `  ${pc.cyan(entry.name.padEnd(nameWidth))}  ${pc.dim(`v${entry.version}`.padEnd(7))} ${pc.dim(truncate(entry.description ?? '', descriptionWidth))}`
        );
    }
}

export async function list() {
    const index = await loadRegistryIndex();
    const installable = index.components
        .filter((entry) => entry.visibility === 'public')
        .sort((a, b) => a.name.localeCompare(b.name));
    const components = installable.filter((entry) => entry.kind === 'component');
    const blocks = installable.filter((entry) => entry.kind === 'block');
    const nameWidth = Math.max(...installable.map((entry) => entry.name.length));

    printEntries(`${components.length} components`, components, nameWidth);
    if (blocks.length > 0) {
        printEntries(`${blocks.length} block(s)`, blocks, nameWidth);
    }

    const themes = await loadRegistryThemes();
    if (themes.length > 0) {
        console.log();
        console.log(`  ${pc.bold(`${themes.length} built-in theme(s)`)}`);
        console.log();
        for (const theme of themes) {
            console.log(`  ${pc.magenta(theme.slug.padEnd(nameWidth))}  ${pc.dim(theme.name)}`);
        }
    }

    console.log();
    console.log(`  ${pc.dim('install with')} ${pc.cyan('sivir add <name>')}`);
    console.log();
}
