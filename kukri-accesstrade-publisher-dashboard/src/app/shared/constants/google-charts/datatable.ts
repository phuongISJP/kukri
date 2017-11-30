export const googleChartsTablePercentageNumberFormat: string = '.2-2';
export const googleChartsChartPercentageDecimalDigit: number = 2;
export const googleChartsTableEmptyValue: string = '--';
export module googleChartsTable {
    export const chartType: string = 'Table';
    export const options: any = {
        width: '100%',
        height: '100%',
        page: 'enable',
        pageSize: 10,
        allowHtml: true,
        textAlign: 'left'
    };
};
export module googleChartTableGroupOfRowsColor {
    export const odd: string = 'rgba(255, 255, 255, 0.6)';
    export const even: string = 'rgba(230, 235, 245, 0.6)';
}