import { onboardingEmailReportColumnName } from "./report-columns";

export const onboardingEmailReportTableColumnNames: string[] = ( 
    Object.keys( onboardingEmailReportColumnName ).filter( item => isNaN( +item ))
);