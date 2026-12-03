import type { StageStatus } from './stage-data';
import type { StagePresetSlug } from './stage-theme';

export type StageMenuName = 'theme' | 'status';
export type StageTrigger = `${StageMenuName}-trigger`;
export type StageOption = `theme-${StagePresetSlug}` | `status-${StageStatus}`;
export type StageTarget = StageTrigger | StageOption | 'focal-row' | 'aside' | 'rest';

export type StageScene = {
    theme: StagePresetSlug;
    status: StageStatus;
    menu: StageMenuName | null;
    hovered: StageTarget | null;
    pressed: StageTarget | null;
};

export type StageAim = {
    target: StageTarget;
    x: number;
    y: number;
};

export type StagePoint = {
    x: number;
    y: number;
};

export type StageHost = {
    signal: AbortSignal;
    cursor: () => StagePoint;
    locate: (aim: StageAim) => StagePoint;
    place: (point: StagePoint) => void;
    set: (patch: Partial<StageScene>) => void;
};

export const openingScene: StageScene = {
    theme: 'sivir',
    status: 'review',
    menu: null,
    hovered: null,
    pressed: null
};

export const posterScene: StageScene = {
    theme: 'government',
    status: 'done',
    menu: null,
    hovered: null,
    pressed: null
};

export const restAim: StageAim = {
    target: 'rest',
    x: 0,
    y: 0
};

const asideAim: StageAim = {
    target: 'aside',
    x: 0,
    y: 0
};

function easeInOut(progress: number) {
    return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

function wait(duration: number, signal: AbortSignal) {
    return new Promise<void>((resolve, reject) => {
        function stop() {
            clearTimeout(timer);
            reject(signal.reason);
        }

        const timer = setTimeout(() => {
            signal.removeEventListener('abort', stop);
            resolve();
        }, duration);

        signal.addEventListener('abort', stop, { once: true });
    });
}

function nextFrame(signal: AbortSignal) {
    return new Promise<number>((resolve, reject) => {
        function stop() {
            cancelAnimationFrame(frame);
            reject(signal.reason);
        }

        const frame = requestAnimationFrame((time) => {
            signal.removeEventListener('abort', stop);
            resolve(time);
        });

        signal.addEventListener('abort', stop, { once: true });
    });
}

async function move(host: StageHost, aim: StageAim) {
    const from = host.cursor();
    const to = host.locate(aim);
    const distance = Math.hypot(to.x - from.x, to.y - from.y);

    if (distance < 1) {
        return;
    }

    const duration = Math.min(820, Math.max(380, 300 + distance * 0.95));
    const bow = Math.min(distance * 0.06, 16);
    const start = performance.now();

    for (;;) {
        const time = await nextFrame(host.signal);
        const progress = Math.min(1, Math.max(0, (time - start) / duration));
        const eased = easeInOut(progress);

        host.place({
            x: from.x + (to.x - from.x) * eased,
            y: from.y + (to.y - from.y) * eased - Math.sin(Math.PI * eased) * bow
        });

        if (progress === 1) {
            return;
        }
    }
}

async function click(host: StageHost, aim: StageAim, patch: Partial<StageScene>) {
    await move(host, aim);
    await wait(90, host.signal);
    host.set({ pressed: aim.target });
    await wait(90, host.signal);
    host.set({
        ...patch,
        pressed: null
    });
}

function triggerAim(menu: StageMenuName): StageAim {
    return {
        target: `${menu}-trigger`,
        x: 0.88,
        y: 0.74
    };
}

async function openMenu(host: StageHost, menu: StageMenuName) {
    await click(host, triggerAim(menu), { menu });
    await wait(240, host.signal);
}

async function choose(host: StageHost, target: StageOption, patch: Partial<StageScene>) {
    await click(
        host,
        {
            target,
            x: 0.66,
            y: 0.62
        },
        patch
    );
    await wait(130, host.signal);
    host.set({ menu: null });
}

async function chooseTheme(host: StageHost, theme: StagePresetSlug) {
    await openMenu(host, 'theme');
    await choose(host, `theme-${theme}`, { theme });
}

async function chooseStatus(host: StageHost, status: StageStatus) {
    await openMenu(host, 'status');
    await choose(host, `status-${status}`, { status });
}

/** Plays one loop. It ends on the scene and cursor position it opened with. */
export async function playStage(host: StageHost) {
    const { signal } = host;

    await wait(450, signal);

    await chooseTheme(host, 'profitable');
    await wait(200, signal);
    await move(host, triggerAim('theme'));
    await wait(450, signal);

    await chooseTheme(host, 'government');
    await wait(200, signal);
    await move(host, triggerAim('status'));
    await wait(400, signal);

    await chooseStatus(host, 'done');
    await move(host, asideAim);
    await wait(1300, signal);

    await chooseStatus(host, 'review');
    await wait(150, signal);
    await chooseTheme(host, 'sivir');
    await wait(150, signal);
    await move(host, restAim);
    await wait(200, signal);
}
