export class SearchInvoiceEvent {
    constructor(
        public invoiceNumber?: string,
        public fromDate?: string,
        public toDate?: string,
    ) {
    }
}
