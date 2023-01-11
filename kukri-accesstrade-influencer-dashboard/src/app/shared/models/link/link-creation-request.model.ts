export class LinkCreationRequest {

    public name: string;
    public linkUrl: string;

    constructor(name?: string, linkUrl?: string) {
        this.name = name;
        this.linkUrl = linkUrl;
    }
}
