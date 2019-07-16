import { publisherOnboardingEmailReportColumnName } from "./report-columns";

export const publisherOnboardingEmailReportTableColumnNames: string[] = ( [
    publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.onboardingEmailType],
    publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.sendCount],
    publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.openCount],
    publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.openRate],
    publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.clickCount],
    publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.clickRate]
] );