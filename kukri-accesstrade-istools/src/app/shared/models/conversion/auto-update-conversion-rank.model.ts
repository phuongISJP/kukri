export class AutoUpdateConversionCondition {
    constructor(
        public fromDate?: string,
        public toDate?: string,
        public page?: number,
        public status?: string,
        public calculationType?: string,
        public pageSize?: number,
        public campaignIds?: number[],
        public publisherIds?: number[],
    ) { }
}

export class ConversionRank {
    status: string;
    campaignId: number[];
    campaignName: string[];
    conversionDateFrom: string;
    conversionDateTo: string;
    resultId: number;
    categoryId: number;
}