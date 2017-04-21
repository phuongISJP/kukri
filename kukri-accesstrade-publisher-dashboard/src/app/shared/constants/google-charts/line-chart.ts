import { googleChartsMediumDateFormat } from './common'

export enum googleChartsLineChartColumn {
    majorColumn,
    column1
};

export module googleChartsLineChart {
    export const chartType: string = 'LineChart';
    export const options: any = {
        animation: {
            startup: true,
            duration: 300
        },
        chartArea: {
            top: 20,
            bottom: 50,
            left: 100,
            right: 200,
            width: "100%",
            height: "100%"
        },
        hAxis: {
            format: googleChartsMediumDateFormat
        },
        height: 240
    };
};

