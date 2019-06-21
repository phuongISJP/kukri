export const googleChartsBarChartAreaLeft: number = 150;
export const googleChartsBarChartAreaLeftForSmartPhone: number = 150;
export const googleChartsBarChartAreaRight: number = 100;
export const googleChartsBarChartAreaRightForSmartPhone: number = 15;
export enum googleChartsBarChartColumn {
    majorColumn,
    column
};
export module googleChartsBarChart {
    export const chartType: string = 'BarChart';
    export const minHeight: number = 48;
    export const barWidth: number = 18;
    export const defaultBarNumber: number = 10;
    export const barNumberOption: any = {
        top: 'Top 10',
        all: 'All'
    };
    export const options: any = {
        animation: {
            startup: true,
            duration: 300
        },
        hAxis: '',
        vAxis: {
            textStyle: {
                fontSize: 14
            }
        },
        legend: {
            position: 'none'
        },
        height: 0,
        chartArea: {
            top: 20,
            bottom: 20,
            left: googleChartsBarChartAreaLeft,
            right: googleChartsBarChartAreaRight,
            width: "100%",
            height: "100%"
        }
    };
};