import { FREQUENCIES } from "../../constants";

export class KeywordListPayload {
    constructor(
        public countryCode: string,
        public category: string,
        public keywords: string[]
    ) {
    }
}

export class UpdateKeywordListPayload {
    constructor(
        public category: string,
        public keywords: string[]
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

export class SaveSettingPayload {
    constructor(
        public countryCode: string,
        public status: string,
        public city: string,
        public frequency: string,
    ) {
    }
}
