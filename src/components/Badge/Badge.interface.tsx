export interface BadgeInterface {
    label: string;
    ariaLabel: string;
    status?: BadgeStatus
}

export enum BadgeStatus {
    Neutral = 'neutral',
    Success = 'success',
    Error = 'error'
}