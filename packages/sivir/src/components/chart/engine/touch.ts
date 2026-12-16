export const HOLD_MS = 150;

type Phase = 'idle' | 'pending' | 'hold' | 'scrub' | 'yield' | 'tap';

export function createTouchGestureState(tapOnly = false) {
    let phase: Phase = 'idle';
    let originX = 0;
    let originY = 0;
    let startTime = 0;
    let initialScroll = 0;

    function onTouchDown(x: number, y: number, time: number, scrollY = 0): Phase {
        originX = x;
        originY = y;
        startTime = time;
        initialScroll = scrollY;
        phase = 'pending';

        return phase;
    }

    function onTouchMove(x: number, y: number): Phase {
        if (phase !== 'pending' && phase !== 'hold') {
            return phase;
        }

        const dx = Math.abs(x - originX);
        const dy = Math.abs(y - originY);

        if (dy >= 6 && dy >= dx) {
            phase = 'yield';
        } else if (tapOnly && Math.hypot(dx, dy) > 10) {
            phase = 'yield';
        } else if (!tapOnly && dx >= 6 && dx > dy) {
            phase = 'scrub';
        }

        return phase;
    }

    function onTouchHoldTimeout(time = startTime + HOLD_MS): Phase {
        if (!tapOnly && phase === 'pending' && time - startTime >= HOLD_MS) {
            phase = 'hold';
        }

        return phase;
    }

    function onTouchUp(x: number, y: number, time: number): Phase {
        const tap =
            phase === 'pending' &&
            time - startTime < 500 &&
            Math.hypot(x - originX, y - originY) <= 10;
        phase = tap ? 'tap' : 'idle';

        return phase;
    }

    function onTouchCancel(): Phase {
        phase = 'idle';

        return phase;
    }

    function onWindowScroll(scrollY: number): Phase {
        const inspecting = phase === 'tap' || phase === 'hold' || phase === 'scrub';

        if (inspecting && Math.abs(scrollY - initialScroll) >= 48) {
            phase = 'idle';
        }

        return phase;
    }

    return {
        get phase() {
            return phase;
        },
        onTouchDown,
        onTouchMove,
        onTouchHoldTimeout,
        onTouchUp,
        onTouchCancel,
        onWindowScroll
    };
}
