export class CustomCreativeLinksSearchCondition {
    constructor(
        public page?: number,
        public limit?: number,
        public fromDate?: string,
        public toDate?: string,
        public keyword?: string,
    ) {
    }
}