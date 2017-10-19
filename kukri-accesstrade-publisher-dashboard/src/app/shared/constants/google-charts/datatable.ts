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
        allowHtml: true
    };
};
export const groupRowsSize: number = 4;
export module googleChartTableGroupRowsColor {
    export const odd: string = 'rgb(255, 255, 255, 0.9)';
    export const even: string = 'rgba(230, 235, 245, 0.5)';
}