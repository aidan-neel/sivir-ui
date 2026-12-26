const BAR_WIDTH = 2;
const BAR_PITCH = 5;
const SAMPLE_MS = 70;

export type WaveformFrame = {
    /** Newest first. */
    samples: readonly number[];
    /** How far the wave has moved toward the next sample, from 0 to 1. */
    progress: number;
    gain: number;
    color: string;
};

/** Collects the loudest level in each step, so short sounds are not missed. */
export function createSampler() {
    let samples: number[] = [];
    let peak = 0;
    let carried = 0;

    return {
        get samples(): readonly number[] {
            return samples;
        },
        get progress() {
            return carried / SAMPLE_MS;
        },
        hear(level: number) {
            peak = Math.max(peak, level);
        },
        advance(elapsed: number, level: number, capacity: number) {
            carried += Math.min(elapsed, SAMPLE_MS * 4);

            while (carried >= SAMPLE_MS) {
                carried -= SAMPLE_MS;
                samples.unshift(Math.min(Math.max(peak, level, 0), 1));
                peak = 0;
            }

            samples.length = Math.min(samples.length, capacity);
        },
        reset() {
            samples = [];
            peak = 0;
            carried = 0;
        }
    };
}

export function waveformCapacity(width: number) {
    return Math.ceil(width / BAR_PITCH) + 1;
}

export function drawWaveform(
    canvas: HTMLCanvasElement,
    { samples, progress, gain, color }: WaveformFrame
) {
    const pen = canvas.getContext('2d');

    if (!pen) {
        return;
    }

    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);

    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
    }

    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, width, height);
    pen.fillStyle = color;

    for (let index = 0; index <= waveformCapacity(width); index += 1) {
        const level = (samples[index] ?? 0) * gain;
        const barHeight = BAR_WIDTH + (height - BAR_WIDTH) * level;
        const x = width - BAR_WIDTH - (index - 1 + progress) * BAR_PITCH;

        pen.globalAlpha = 0.35 + 0.65 * Math.min(level * 1.6, 1);
        pen.beginPath();
        pen.roundRect(x, (height - barHeight) / 2, BAR_WIDTH, barHeight, BAR_WIDTH / 2);
        pen.fill();
    }
}
