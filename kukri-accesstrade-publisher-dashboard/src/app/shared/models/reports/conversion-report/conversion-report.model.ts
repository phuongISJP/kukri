import { Item } from '../../common';

export class ConversionReport {
    
    public campaignName: string;
    public creativeName: string;
    public verificationId: string;
    public clickTime: Date;
    public conversionTime: Date;
    public confirmationTime: Date;
    public status: string;
    public reward: number;
    public transactionAmount: number;
    public sessionId: string;
    public parameters: Item[];
}