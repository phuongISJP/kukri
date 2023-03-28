export class CustomCreativeLinksSearchCondition {
    public keyword: string;
    public fromDate: string;
    public toDate: string;

    constructor( keyword: string = '', fromDate: string = '', toDate: string = '' ) {
        this.keyword = keyword;
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}