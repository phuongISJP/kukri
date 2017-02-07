import { websiteSubIdLimit } from '../../constants';

export class SubId {
    public value: string = '';
    public name: string = '';

    constructor() { }
}

export class SubIdGroup {
    public baseTrackingUrl: string = '';
    public subIds: SubId[] = []; 

    constructor() { }
}