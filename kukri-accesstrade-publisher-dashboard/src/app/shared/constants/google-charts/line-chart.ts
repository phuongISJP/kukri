import { googleChartsMediumDateFormat } from './common'

export enum googleChartsLineChartColumn {
    majorColumn,
    column1
};

export const googleChartsLineChartConfiguration = {
        pc: {
            chartAreaLeft: 100,
            chartAreaRight: 200,
            legendTextFontSize: 13
        }, 
        smartPhone: {
            chartAreaLeft: 100,
            chartAreaRight: 110,
            legendTextFontSize: 8
        }
};

export module googleChartsLineChart {
    export const chartType: string = 'LineChart';
    export const options: any = {
        legend: {
            textStyle: {
                fontSize: googleChartsLineChartConfiguration.pc.legendTextFontSize
            }
        },
        animation: {
            startup: true,
            duration: 300
        },
        chartArea: {
            top: 20,
            bottom: 50,
            left: googleChartsLineChartConfiguration.pc.chartAreaLeft,
            right: googleChartsLineChartConfiguration.pc.chartAreaRight,
            width: "100%",
            height: "100%"
        },
        hAxis: {
            format: googleChartsMediumDateFormat
        },
        height: 240
    };
};

