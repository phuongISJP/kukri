import { accountTypesForOnboardingEmailReport, publisherTypes } from '../../../constants/reports';
export class OnboardingEmailReportConditions {
    public fromDate: string;
    public toDate: string;
    public countryCode: string;
    public selectedPublisherType: string;
    public publisherAgencyId: number;
    public selectedAccountType: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedPublisherType = publisherTypes[0].value;
        this.selectedAccountType = accountTypesForOnboardingEmailReport[0].value;
    }
}
