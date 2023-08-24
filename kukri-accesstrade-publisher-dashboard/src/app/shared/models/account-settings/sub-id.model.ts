import { siteSubIdLimit } from '../../constants';

export class SubId {
    constructor(
        public name?: string,
        public value?: string,
        public label?: string,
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

    constructor() { }
}