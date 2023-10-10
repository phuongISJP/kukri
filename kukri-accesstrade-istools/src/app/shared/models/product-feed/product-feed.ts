export class ProductFeed {
    public isEnableEdit: boolean;
    
    constructor( public name: string, public description: string, public fileName: string, public status: string) {
        this.name = name;
        this.description = description;
        this.fileName = fileName;
        this.isEnableEdit = false;
        this.status = status;
    }
}