type Side = 1 | -1;

type TooltipPlacement = {
    anchorX: number;
    anchorY: number;
    plotRect: { top: number };
    canvasRect: { top: number; bottom: number; width: number };
    viewportWidth: number;
    viewportHeight: number;
    tooltipWidth: number;
    tooltipHeight: number;
    currentSide: Side;
    hasBars: boolean;
    bandWidthPx: number;
    isTouch: boolean;
    isNarrow: boolean;
};

export function computeTooltipPlacement({
    anchorX,
    anchorY,
    plotRect,
    canvasRect,
    viewportWidth,
    viewportHeight,
    tooltipWidth,
    tooltipHeight,
    currentSide,
    hasBars,
    bandWidthPx,
    isTouch,
    isNarrow
}: TooltipPlacement) {
    const right = viewportWidth - tooltipWidth - 8;
    const bottom = viewportHeight - tooltipHeight - 8;
    const top = isTouch || isNarrow || canvasRect.width < 360;
    const gap = hasBars ? Math.max(8, bandWidthPx / 2 + 8) : 12;
    const leftX = anchorX - gap - tooltipWidth;
    const rightX = anchorX + gap;
    let side = currentSide;

    function fits(side: Side) {
        const x = side === 1 ? rightX : leftX;

        return x >= 8 && x <= right;
    }

    const opposite = side === 1 ? -1 : 1;

    if (!top && !fits(side) && fits(opposite)) {
        side = opposite;
    }

    const sideX = side === 1 ? rightX : leftX;
    const x = top ? anchorX - tooltipWidth / 2 : sideX;
    const above = plotRect.top - tooltipHeight - 10;
    const topY = above >= 8 ? above : plotRect.top + 8;
    const upper = Math.max(8, canvasRect.top);
    const lower = Math.min(bottom, canvasRect.bottom - tooltipHeight);
    const sideY = Math.min(lower, Math.max(upper, anchorY - tooltipHeight / 2));

    return {
        side,
        anchorGoalX: anchorX,
        offsetGoalX: Math.max(8, Math.min(right, x)) - anchorX,
        goalY: Math.max(8, Math.min(bottom, top ? topY : sideY)),
        mode: top ? ('top' as const) : ('side' as const)
    };
}

export function updateSessionWidth(previousMaxWidth: number, measuredWidth: number) {
    return Math.max(previousMaxWidth, measuredWidth);
}
