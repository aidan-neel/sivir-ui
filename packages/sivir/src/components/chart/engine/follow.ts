export const CROSSHAIR_TAU = 20;
export const TOOLTIP_TAU = 32;
export const SIDE_FLIP_TAU = 45;

export function stepFollow(
    current: number,
    target: number,
    dtMs: number,
    tauMs: number,
    maxLag = Infinity,
    epsilon = 0.05
) {
    if (tauMs <= 0) {
        return target;
    }

    const dt = Math.min(64, Math.max(0, dtMs));
    const raw = target + (current - target) * Math.exp(-dt / tauMs);
    const lag = raw - target;
    const next = Math.abs(lag) > maxLag ? target + Math.sign(lag) * maxLag : raw;

    return Math.abs(next - target) < epsilon ? target : next;
}

export function snapToDevicePixel(value: number, dpr = 1) {
    return Math.round(value * dpr) / dpr;
}

export function readChartMotionDuration(node: HTMLElement, reduced: boolean) {
    if (reduced) {
        return 0;
    }

    const raw = getComputedStyle(node).getPropertyValue('--motion-duration-chart').trim();
    const duration = Number.parseFloat(raw) * (raw.endsWith('ms') ? 1 : 1000);

    return Number.isFinite(duration) ? Math.max(0, duration) : 240;
}
