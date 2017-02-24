import { Item } from '../common/item.model';
import { Reward } from './reward.model';

export class Campaign {
    id: number;
    name: string;
    imageUrl: string;
    defaultRewards: Reward[];
    categories: Item[];
    pointBack: boolean;
    selfConversion: boolean;
    hasBannerLink: boolean;
    hasTextLink: boolean;
    hasCustomLink: boolean;
    hasProductFeed: boolean;
    hasSeoContent: boolean;
    affiliatedDate: Date;
    appliedDate: Date;
    rejectedAt: Date;
    isAffiliated: boolean;
    isApplied: boolean;
    isRejected: boolean;
}