import { reportColumnName, siteReportColumnName } from "./report-columns";

export const reportTableColumnNamesHalfUp: string[] = [
    siteReportColumnName[ siteReportColumnName.siteId ],
    siteReportColumnName[ siteReportColumnName.siteName ],
    siteReportColumnName[ siteReportColumnName.siteType ],
    siteReportColumnName[ siteReportColumnName.siteCategory ],
    siteReportColumnName[ siteReportColumnName.siteUrl ],
    siteReportColumnName[ siteReportColumnName.siteStatus ],
    siteReportColumnName[ siteReportColumnName.publisherId ],
    siteReportColumnName[ siteReportColumnName.publisherFirstName ],
    siteReportColumnName[ siteReportColumnName.publisherLastName ],
    siteReportColumnName[ siteReportColumnName.publisherType ],
    siteReportColumnName[ siteReportColumnName.publisherReferrerId ],
    siteReportColumnName[ siteReportColumnName.mediaSource ],
];

export const reportTableColumnNamesHalfDown: string[] = [
    reportColumnName[ reportColumnName.transactionItems ],
    reportColumnName[ reportColumnName.transactionAmount ],
    reportColumnName[ reportColumnName.clickReward ],
    reportColumnName[ reportColumnName.salesReward ],
    reportColumnName[ reportColumnName.transactionAmountReward ],
    reportColumnName[ reportColumnName.atCommission ],
    reportColumnName[ reportColumnName.merchantAgentCommission ],
    reportColumnName[ reportColumnName.publisherAgentCommission ],
    reportColumnName[ reportColumnName.totalCommission ],
    reportColumnName[ reportColumnName.pendingConversions ],
    reportColumnName[ reportColumnName.rejectedConversions ],
    reportColumnName[ reportColumnName.approvedConversions ],
    reportColumnName[ reportColumnName.approvalRate ]
];

export const reportHeaderByConversionDate: string[] =
    reportTableColumnNamesHalfUp.concat( [
        reportColumnName[ reportColumnName.impressions ],
        reportColumnName[ reportColumnName.clicks ],
        reportColumnName[ reportColumnName.clickThroughRate ],
        reportColumnName[ reportColumnName.conversions ],
        reportColumnName[ reportColumnName.conversionRate ],
    ] ).concat( reportTableColumnNamesHalfDown );

export const reportHeaderByConfirmationDate: string[] =
    reportTableColumnNamesHalfUp.concat( [
        reportColumnName[ reportColumnName.conversions ],
    ] ).concat( reportTableColumnNamesHalfDown );