import { googleChartsMediumDateFormat } from './common'

export const googleChartsLineChartAreaLeft: number = 100;
export const googleChartsLineChartAreaLeftForSmartPhone: number = 50;
export const googleChartsLineChartAreaRight: number = 200;
export const googleChartsLineChartAreaRightForSmartPhone: number = 110;
export const googleChartsLineChartLegendTextFontSize = 13;
export const googleChartsLineChartLegendTextFontSizeForSmartPhone = 8;

export enum googleChartsLineChartColumn {
    majorColumn,
    column1
};

export module googleChartsLineChart {
    export const chartType: string = 'LineChart';
    export const options: any = {
        legend: {
            textStyle: {
                fontSize: googleChartsLineChartLegendTextFontSize
            }
        },
        animation: {
            startup: true,
            duration: 300
        },
        chartArea: {
            top: 20,
            bottom: 50,
            left: googleChartsLineChartAreaLeft,
            right: googleChartsLineChartAreaRight,
            width: "100%",
            height: "100%"
        },
        hAxis: {
            format: googleChartsMediumDateFormat
        },
        height: 240
    };
};

