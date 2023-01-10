export class Link {

    public creativeId: number;
    public productLinkName: string;
    public productLinkUrl: string;

    constructor(creativeId?: number, productLinkName?: string, productLinkUrl?: string) {
        this.creativeId = creativeId;
        this.productLinkName = productLinkName;
        this.productLinkUrl = productLinkUrl;
    }
}
