import { ConversionReport } from 'src/app';
import { Item } from '../../common';
import { ConversionProduct } from './conversion-product.model';

export class ConversionSummary {
    
    public completed: boolean = false;
    public expanded: boolean = false;
    public campaignName: string;
    public transactionCount: number;
    public customerType: string;
    public clickTimeCount: number;
    public conversionTimeCount: number;
    public validatedTimeCount: number;
    public reward: number;
    public conversionReports: ConversionReport[] = [];
}