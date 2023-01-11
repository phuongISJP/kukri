export class Link {

    public creativeId: number;
    public name: string;
    public linkUrl: string;

    constructor(creativeId?: number, name?: string, linkUrl?: string) {
        this.creativeId = creativeId;
        this.name = name;
        this.linkUrl = linkUrl;
    }
}
