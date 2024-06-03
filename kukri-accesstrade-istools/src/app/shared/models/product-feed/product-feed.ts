export class ProductFeed {
    public isEnableEdit: boolean;

    constructor(
        public creativeId: number,
        public name: string,
        public description: string,
        public fileName: string,
        public status: string ) {
    }
}