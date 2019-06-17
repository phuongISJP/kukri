export const googleChartsComboChartSeriesColor: string = '#F44336';
export const googleChartsComboChartComparisonSeriesColor: string = '#2196F3';
export const googleChartsComboChartAreaLeft: number = 100;
export const googleChartsComboChartAreaLeftForSmartPhone: number = 15;
export const googleChartsComboChartAreaRight: number = 100;
export const googleChartsComboChartAreaRightForSmartPhone: number = 15;
export const googleChartsComboChartVAixsGridNumber: number = 5;
export const googleChartsComboChartVAixsGridlinesOptions: any = {
    count: googleChartsComboChartVAixsGridNumber + 1,
    color: 'transparent',
};
export enum googleChartsComboChartColumn {
    majorColumn,
    column,
    tooltip,
    comparisonColumn,
    comparisonTooltip
};
export module googleChartsComboChart {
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
            0: { targetAxisIndex: 0, color: googleChartsComboChartSeriesColor },
            1: { targetAxisIndex: 1, color: googleChartsComboChartComparisonSeriesColor, type: 'line' }
        },
        legend: {
            position: 'none'
        },
        chartArea: {
            top: 20,
            bottom: 25,
            left: googleChartsComboChartAreaLeft,
            right: googleChartsComboChartAreaRight,
            width: "100%",
            height: "100%"
        }
    };
};