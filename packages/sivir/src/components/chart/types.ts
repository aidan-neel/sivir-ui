import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

type PartProps = Omit<DefaultProps, 'children'>;

type NumericKey<Datum> = {
    [K in keyof Datum & string]-?: NonNullable<Datum[K]> extends number ? K : never;
}[keyof Datum & string];

type XKey<Datum> = {
    [K in keyof Datum & string]-?: Datum[K] extends ChartX ? K : never;
}[keyof Datum & string];

/** A date, numeric position, or category on the data axis. */
export type ChartX = Date | number | string;

/** How a series represents its values. */
export type ChartSeriesType = 'line' | 'area' | 'bar' | 'pie';

/** Interpolation between adjacent line or area samples. */
export type ChartCurve = 'linear' | 'smooth' | 'step';

/** Number formatting options or a custom value label. */
export type ChartFormat = Intl.NumberFormatOptions | ((value: number) => string);

/** Value bounds. A null endpoint lets the chart choose that bound. */
export type ChartDomain =
    | 'zero'
    | 'fit'
    | readonly [min: number | null, max: number | null]
    | ((extent: readonly [min: number, max: number]) => readonly [min: number, max: number]);

/** Read a numeric field by key, or supply a stable key and compute the value. */
export type ChartSeries<Datum> = {
    /** Display name in the legend and readout. */
    label?: string;
    /** Overrides the chart's default series type. */
    type?: ChartSeriesType;
    /** Overrides the chart's interpolation. */
    curve?: ChartCurve;
    /** Groups bars or areas by name, or uses the default stack when true. */
    stack?: boolean | string;
    /** CSS color, tone name, or color for each datum. */
    color?: string | ((datum: Datum, index: number) => string);
    /** Draw the stroke with dashes. */
    dashed?: boolean;
    /** Overrides number formatting for this series. */
    format?: ChartFormat;
} & (
    | {
          key: NumericKey<Datum>;
          value?: undefined;
      }
    | {
          key: string;
          value: (datum: Datum, index: number) => number | null | undefined;
      }
);

/** One entry in the readout, including its share when applicable. */
export type ChartReadoutItem = Readonly<{
    key: string;
    label: string;
    color: string;
    value: number | null;
    formatted: string;
    share: number | null;
    active: boolean;
}>;

/** Values supplied to custom summary and tooltip snippets. */
export type ChartReadout = Readonly<{
    index: number | null;
    label: string | null;
    items: readonly ChartReadoutItem[];
    total: Readonly<{
        value: number;
        formatted: string;
    }> | null;
}>;

/** Shared chart data, formatting defaults, and interaction state. */
export type ChartRootProps<Datum> = {
    /** Accessible name for the chart. */
    label: string;
    /** Samples in display order. */
    data: readonly Datum[];
    /** Field or accessor for the data axis. */
    x?: XKey<Datum> | ((datum: Datum, index: number) => ChartX);
    /** Default rendering for each series. */
    type?: ChartSeriesType;
    /** Default interpolation for lines and areas. */
    curve?: ChartCurve;
    /** Stack bars and areas together or in a named group. */
    stack?: boolean | string;
    /** Default number formatting for series values. */
    format?: ChartFormat;
    /** Date options or custom axis labels. Dates use UTC by default. */
    formatX?: Intl.DateTimeFormatOptions | ((value: ChartX, index: number) => string);
    /** Locale used by the built-in formatters. */
    locale?: string;
    /** Index currently under inspection. */
    activeIndex?: number | null;
    /** Key of the highlighted series. */
    activeSeries?: string | null;
    /** Index retained as a selection. */
    selectedIndex?: number | null;
    /** Keys excluded from the plot. */
    hiddenKeys?: string[];
    /** Allow users to select a datum. */
    selectable?: boolean;
    /** Enable interactive inspection. */
    interactive?: boolean;
    /** Called when inspection moves or clears. */
    onActiveIndexChange?: (index: number | null) => void;
    /** Called when the selection changes or clears. */
    onSelectedIndexChange?: (index: number | null) => void;
    /** Compose chart parts inside the root. */
    children?: Snippet;
} & PartProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
    ([Datum] extends [number]
        ? { series?: readonly ChartSeries<Datum>[] }
        : {
              /** Series definitions for object data. */
              series: readonly ChartSeries<Datum>[];
          });

/** Groups the title, value, or legend above the plot. */
export type ChartHeaderProps = DefaultProps;

/** Visible heading for the chart. */
export type ChartTitleProps = DefaultProps;

/** Summary or inspected value for a series. */
export type ChartValueProps = PartProps & {
    /** Series key to summarize. */
    series?: string;
    /** Aggregation used outside inspection. */
    summary?: 'last' | 'sum' | 'mean';
    /** Render a custom summary from the current readout. */
    children?: Snippet<[ChartReadout]>;
};

/** Key for the series shown in the chart. */
export type ChartLegendProps = DefaultProps & {
    /** Allow legend items to toggle visibility. */
    interactive?: boolean;
};

/** One series in a custom legend. */
export type ChartLegendItemProps = DefaultProps & {
    /** Series key. */
    name: string;
};

/** Color swatch for a series. */
export type ChartKeyProps = PartProps & {
    /** Series key. */
    name: string;
};

/** Plot area shared by axes, marks, and overlays. */
export type ChartCanvasProps = DefaultProps & {
    /** Direction in which bars grow. */
    orientation?: 'vertical' | 'horizontal';
    /** Bounds for the value axis. */
    domain?: ChartDomain;
    /** Restrict this plot to the listed series keys. */
    series?: readonly string[];
};

/** Grid aligned with the plot ticks. */
export type ChartGridProps = PartProps;

/** Labels along the data axis. */
export type ChartXAxisProps = PartProps & {
    /** Target count of visible labels. */
    ticks?: number;
    /** Override the root's data labels. */
    format?: Intl.DateTimeFormatOptions | ((value: ChartX, index: number) => string);
};

/** Labels along the value axis. */
export type ChartYAxisProps = PartProps & {
    /** Target tick count. */
    ticks?: number;
    /** Override the root's number formatting. */
    format?: ChartFormat;
    /** Edge of the plot that carries the labels. */
    side?: 'start' | 'end';
};

/** Guide at exactly one data or value coordinate. */
export type ChartReferenceLineProps = PartProps & {
    /** Text displayed alongside the guide. */
    label?: string;
} & (
        | {
              y: number;
              x?: undefined;
          }
        | {
              x: ChartX;
              y?: undefined;
          }
    );

/** Filled regions between a series and its baseline. */
export type ChartAreaProps = PartProps & {
    /** Series key or keys to draw. */
    series?: string | readonly string[];
};

/** Bars for the chosen series. */
export type ChartBarProps = ChartAreaProps;

/** Strokes for the chosen series. */
export type ChartLineProps = ChartAreaProps;

/** Slices for a single series. */
export type ChartPieProps = DefaultProps & {
    /** Series key supplying slice values. */
    series?: string;
    /** Inner radius as a fraction of the outer radius. */
    inner?: number;
};

/** Guide through the inspected datum. */
export type ChartCrosshairProps = PartProps;

/** Point markers for the chosen series. */
export type ChartMarkerProps = ChartAreaProps;

/** Floating readout for the inspected datum. */
export type ChartTooltipProps = PartProps & {
    /** Maximum number of entries in the built-in readout. */
    limit?: number;
    /** Render a custom tooltip from the current readout. */
    children?: Snippet<[ChartReadout]>;
};

/** Data label inside a tooltip. */
export type ChartTooltipLabelProps = DefaultProps;

/** A single entry in a custom tooltip. */
export type ChartTooltipItemProps = PartProps & {
    /** Entry key. */
    name: string;
    /** Render the entry using its value and metadata. */
    children?: Snippet<[ChartReadoutItem]>;
};

/** Content shown when the chart has no data. */
export type ChartEmptyProps = DefaultProps;

/** Tabular alternative to the plot. */
export type ChartTableProps = PartProps;
