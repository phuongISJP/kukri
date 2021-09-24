import { reportChartSeriesBySubID } from "src/app";
import { Item, ItemGroup} from "../../models";
import { reportChartSeriesByConfirmationDate, reportChartSeriesNames, reportColumnName, reportTableColumnNames } from "./report-columns";

export const subIdTypes: ItemGroup[] = [
    new ItemGroup("UTM_SOURCE"),
    new ItemGroup('UTM_MEDIUM'),
    new ItemGroup('UTM_CONTENT'),
    new ItemGroup('UTM_CAMPAIGN'),
    new ItemGroup('UTM_TERM'),
    new ItemGroup('TARGET_AGE'),
    new ItemGroup('TARGET_GENDER'),
    new ItemGroup('TARGET_INTEREST'),
    new ItemGroup('TARGET_MARITAL_STATUS'),
    new ItemGroup('TARGET_PARENTAL_STATUS'),
    new ItemGroup('TARGET_EDUCATION'),
    new ItemGroup('TARGET_EMPLOYMENT'),
    new ItemGroup('TARGET_LIFE_EVENT'),
    new ItemGroup('TARGET_HOMEOWNERSHIP'),
    new ItemGroup('TARGET_INCOME'),
    new ItemGroup('OPT_1'),
    new ItemGroup('OPT_2'),
    new ItemGroup('OPT_3'),
    new ItemGroup('OPT_4'),
    new ItemGroup('OPT_5'),
    new ItemGroup('OPT_6'),
    new ItemGroup('OPT_7'),
    new ItemGroup('OPT_8'),
    new ItemGroup('OPT_9'),
    new ItemGroup('OPT_10')
]

export const subIdReportTableColumnNames: string[] = ([
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.conversionRate],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
    reportColumnName[reportColumnName.earningsPerClick]
]);

export const subIdReportChartSeriesNames: string[] = reportChartSeriesBySubID;
export const periodTo: number = 1;
export const maxDaysReport: number = 180;