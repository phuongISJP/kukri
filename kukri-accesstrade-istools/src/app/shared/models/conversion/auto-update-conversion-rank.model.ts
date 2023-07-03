export class AutoUpdateConversionCondition {
    constructor(
        public fromDate?: string,
        public toDate?: string,
        public page?: number,
        public status?: boolean,
        public calculationType?: string,
        public pageSize?: number,
        public campaignIds?: number[],
        public publisherIds?: number[]
    ) {
    }
}

export class ConversionRank {
    constructor(
        public id?: string,
        public status?: boolean,
        public campaignIds?: number[],
        public campaignNames?: string[],
        public fromDate?: string,
        public toDate?: string,
        public resultIds?: number[],
        public categoryId?: string) {
    }
}

export class ConversionRankHistories {
    constructor(
        public action?: string,
        public user?: string,
        public details?: string,
        public dateTime?: string
    ) {
    }
}

export class RankSetting {
    constructor(
        public greaterThanEqual: number,
        public lessThan: number,
        public rank: number
    ) {
    }
}

export class AutoUpdateConversionRank {
    constructor(
        public fromDate: string,
        public toDate: string,
        public calculationType: string,
        public campaignIds?: number[],
        public customerType?: string,
        public productId?: string,
        public categoryId?: string,
        public conversionStatuses?: string[],
        public targetPublisherIds?: number[],
        public excludePublisherIds?: number[],
        public resultIds?: number[],
        public status?: number[]
    ) {
    }
}

export class AutoUpdateConversionRankCreatePayload extends AutoUpdateConversionRank {
    constructor(
        public fromDate: string,
        public toDate: string,
        public calculationType: string,
        public rankSettings: RankSetting[]
    ) {
        super(fromDate, toDate, calculationType);
    }
}

export class AutoUpdateConversionRankSettingDetails extends AutoUpdateConversionRank {
    constructor(
        public id: string,
        public fromDate: string,
        public toDate: string,
        public calculationType: string,
        public rankSettings: RankSetting[]
    ) {
        super(fromDate, toDate, calculationType);
    }
}

export class AutoUpdateConversionRankUpdatePayload {
    constructor(public id: string, public rankSettings: RankSetting[]) {
    }
}
