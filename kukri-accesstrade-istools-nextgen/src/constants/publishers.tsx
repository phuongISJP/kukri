import { ChangeType } from "@/types/publisher";

export const CHANGE_TYPE_MAPPING: Record<string, ChangeType> = {
    'NO_CHANGE': 'NO_CHANGE',
    'NEW': 'NEW',
    'DEMOTED': 'DEMOTED',
    'PROMOTED': 'PROMOTED'
} as const;

export const PUBLISHER_STATUS_MAPPING: Record<string, string> = {
    'activated': 'ACTIVATED',
    'not_activated': 'NOT_ACTIVATED',
    'denied': 'DENIED',
} as const;

export const CHANGE_TEXT_MAPPING: Record<string, string> = {
    'PROMOTED': 'Promotion',
    'DEMOTED': 'Demotion',
    'NEW': 'Initial Rank',
    'NO_CHANGE': 'No Change'
} as const;