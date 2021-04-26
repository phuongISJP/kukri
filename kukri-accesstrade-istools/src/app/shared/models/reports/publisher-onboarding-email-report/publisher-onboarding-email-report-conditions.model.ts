import { publisherType } from '../../../constants/reports';
export class PublisherOnboardingEmailReportConditions {
    public fromDate: string;
    public toDate: string;
    public countryCode: string;
    public selectedPublisherType: string;
    public publisherAgencyId: number;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPublisherType = publisherType.UNSPECIFIED;
    }
}
