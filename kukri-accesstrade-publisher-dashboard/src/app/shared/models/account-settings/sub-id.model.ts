import { siteSubIdLimit } from '../../constants';

export class SubId {
    public label: string = '';
    public value: string = '';
    public name: string = '';

    constructor(
        label?: string,
        value?: string,
        name?: string,
    ) {
        this.label = label || '';
        this.value = value || '';
        this.name = name || '';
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