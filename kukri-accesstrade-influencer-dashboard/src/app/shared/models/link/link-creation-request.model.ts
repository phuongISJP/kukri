export class LinkCreationRequest {

    public productLinkName: string;
    public productLinkUrl: string;

    constructor(productLinkName?: string, productLinkUrl?: string) {
        this.productLinkName = productLinkName;
        this.productLinkUrl = productLinkUrl;
    }
}
