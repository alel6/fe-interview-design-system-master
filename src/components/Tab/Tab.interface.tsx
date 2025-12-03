
export interface TabInterface {
    label: string;
    variant?: TabVariant;
    id: string;
    ariaLabel?: string;
    controls: string;
}

export enum TabVariant {
    Pill = 'pill',
    Underline = 'underline'
}