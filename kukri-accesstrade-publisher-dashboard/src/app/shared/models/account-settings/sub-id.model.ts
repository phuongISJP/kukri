export class SubId {
    constructor(
        public label?: string,
        public value?: string,
        public name?: string,
        public isDefault?: boolean,
    ) {
    }
}

export class SubIdGroup {
    public baseTrackingUrl: string = '';
    public subIds: SubId[] = [];

    constructor() {
    }
}

export class PostbackSubId {
    public utmSubIds: string[] = [];
    public targetSubIds: string[] = [];
    public optSubIds: string[] = [];

    constructor() {
    }
}