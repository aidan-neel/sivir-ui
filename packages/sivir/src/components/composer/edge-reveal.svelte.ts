const REST_DELAY = 90;
const REST_DISTANCE = 4;
const CLOSE_DELAY = 500;
const SAFE_DISTANCE = 48;

type Point = {
    clientX: number;
    clientY: number;
};

function isNear(node: HTMLElement | undefined, point: Point) {
    if (!node) {
        return false;
    }
    const rect = node.getBoundingClientRect();

    return (
        point.clientX >= rect.left - SAFE_DISTANCE &&
        point.clientX <= rect.right + SAFE_DISTANCE &&
        point.clientY >= rect.top - SAFE_DISTANCE &&
        point.clientY <= rect.bottom + SAFE_DISTANCE
    );
}

/**
 * Decides when the context edge shows its breakdown. A pointer that rests on the edge opens it, so
 * crossing the edge on the way to a setting does not. It then stays open while the pointer is near.
 */
export class EdgeReveal {
    edge = $state.raw<HTMLElement>();
    panel = $state.raw<HTMLElement>();

    #pointed = $state(false);
    #focused = $state(false);
    #origin: Point | undefined;
    #opening: ReturnType<typeof setTimeout> | undefined;
    #closing: ReturnType<typeof setTimeout> | undefined;

    get revealed() {
        return this.#pointed || this.#focused;
    }

    rest(point: Point) {
        const moved =
            !this.#origin ||
            Math.hypot(point.clientX - this.#origin.clientX, point.clientY - this.#origin.clientY) >
                REST_DISTANCE;

        if (this.#pointed || !moved) {
            return;
        }
        this.#origin = {
            clientX: point.clientX,
            clientY: point.clientY
        };
        clearTimeout(this.#opening);
        this.#opening = setTimeout(() => {
            this.#pointed = true;
        }, REST_DELAY);
    }

    cancelRest() {
        clearTimeout(this.#opening);
        this.#origin = undefined;
    }

    pin() {
        this.#focused = true;
    }

    /** Keyboard focus holds the breakdown open. A mouse press inside it leaves that to the pointer. */
    focus(target: EventTarget | null) {
        if (target instanceof Element && target.matches(':focus-visible')) {
            this.#focused = true;
        }
    }

    blur(next: EventTarget | null) {
        if (!this.#owns(next)) {
            this.#focused = false;
        }
    }

    close = () => {
        this.cancelRest();
        this.#stay();
        this.#pointed = false;
        this.#focused = false;
    };

    /** Follows the pointer across the page while the breakdown is open. */
    follow() {
        const move = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') {
                return;
            }
            if (isNear(this.edge, event) || isNear(this.panel, event)) {
                this.#stay();
            } else {
                this.#leave();
            }
        };
        const press = (event: PointerEvent) => {
            if (!this.#owns(event.target)) {
                this.close();
            }
        };
        const leave = () => {
            this.#leave();
        };

        document.addEventListener('pointermove', move);
        document.addEventListener('pointerdown', press, true);
        document.documentElement.addEventListener('mouseleave', leave);

        return () => {
            this.#stay();
            document.removeEventListener('pointermove', move);
            document.removeEventListener('pointerdown', press, true);
            document.documentElement.removeEventListener('mouseleave', leave);
        };
    }

    #owns(target: EventTarget | null) {
        return (
            target instanceof Node &&
            (this.edge?.contains(target) === true || this.panel?.contains(target) === true)
        );
    }

    #stay() {
        clearTimeout(this.#closing);
        this.#closing = undefined;
    }

    #leave() {
        this.#closing ??= setTimeout(() => {
            this.#closing = undefined;
            this.#pointed = false;
        }, CLOSE_DELAY);
    }
}
