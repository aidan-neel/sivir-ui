export type ComponentApiProp = {
    name: string;
    type: string;
    required: boolean;
    bindable: boolean;
    default?: string;
    description?: string;
};

export type ComponentApiPart = {
    name: string;
    aliases: string[];
    props: ComponentApiProp[];
    accepts: string[];
};

export type ComponentApi = Record<string, ComponentApiPart[]>;
