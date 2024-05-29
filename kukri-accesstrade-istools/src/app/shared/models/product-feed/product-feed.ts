export class ProductFeed {
    public isEnableEdit: boolean;

    constructor( public creativeId: number, public name: string, public description: string, public fileName: string, public status: string) {
        this.creativeId = creativeId;
        this.name = name;
        this.description = description;
        this.fileName = fileName;
        this.isEnableEdit = false;
        this.status = status;
    }
}
