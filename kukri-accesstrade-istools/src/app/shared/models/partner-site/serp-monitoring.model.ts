export class KeywordListPayload {
    constructor(
        public countryCode: string,
        public category: string,
        public keywords: string
    ) {
    }
}

export class KeywordList {
    public id: number;
    public keywords: string[];
    public category: string;
    constructor() {
    }
}