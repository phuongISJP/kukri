export class Link {

    public creativeId: number;
    public name: string;
    public linkUrl: string;
    public affliateLink: string;

    constructor(creativeId?: number, name?: string, linkUrl?: string, affliateLink?: string) {
        this.creativeId = creativeId;
        this.name = name;
        this.linkUrl = linkUrl;
        this.affliateLink = affliateLink;
    }
}
