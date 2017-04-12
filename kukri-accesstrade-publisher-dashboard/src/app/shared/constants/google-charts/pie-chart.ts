export enum googleChartsPieChartColumn {
    majorColumn,
    column
}
export module googleChartsPieChart {
    export const chartType: string = 'BarChart';
    export const minHeight: number = 48;
    export const barWidth: number = 18;
    export const defaultBarNumber: number = 10;
    export const rowNumberOptions: any = {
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
            left: 150,
            right: 100,
            width: "100%",
            height: "100%"
        }
    };
};

