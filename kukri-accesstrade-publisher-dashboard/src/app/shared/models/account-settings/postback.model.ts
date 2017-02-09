export class PostbackParameter {
    public value: string = '';
    public name: string = '';
    public type: string = '';

    constructor() { }
}

export class Postback {
    public basePostbackUrl: string = '';
    public postbackWhenConversionApproved: boolean;
    public postbackEnabled: boolean;
    public postbackParameters: PostbackParameter[];

    constructor() { }
}