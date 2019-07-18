import { publisherOnboardingEmailReportColumnName } from "./report-columns";

export const publisherOnboardingEmailReportTableColumnNames: string[] = ( 
    Object.keys( publisherOnboardingEmailReportColumnName ).filter( item => isNaN( +item ))
);