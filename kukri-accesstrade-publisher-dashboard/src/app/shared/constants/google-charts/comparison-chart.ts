export const googleChartsMediumDateFormat: string = 'MMM dd';
export const googleChartsChartTooltipColumn: any = { role: 'tooltip' };
export const googleChartsChartSeriesColor: string = '#F44336';
export const googleChartsChartComparisonSeriesColor: string = '#2196F3';
export const googleChartsChartPercentageFormat: string = '#.#%';
export const googleChartsChartIntegerFormat: string = '#';
export const googleChartsChartVAixsGridNumber: number = 5;
export const googleChartsChartVAixsGridlinesOptions: any = {
    count: googleChartsChartVAixsGridNumber + 1,
    color: 'transparent',
};
export enum googleChartsChartColumn {
    majorColumn,
    column,
    tooltip,
    comparisonColumn,
    comparisonTooltip
};
export module googleChartsLineChart {
    export const chartType: string = 'LineChart';
    export const options: any = {
        animation: {
            startup: true,
            duration: 300
        },
        hAxis: '',
        vAxes: '',
        seriesType: 'line',
        series: {
            0: { targetAxisIndex: 0, color: googleChartsChartSeriesColor },
            1: { targetAxisIndex: 1, color: googleChartsChartComparisonSeriesColor, type: 'bars' }
        },
        legend: {
            position: 'none'
        },
        chartArea: {
            top: 20,
            bottom: 20,
            left: 100,
            right: 100,
            width: "100%",
            height: "100%"
        }
    };
};