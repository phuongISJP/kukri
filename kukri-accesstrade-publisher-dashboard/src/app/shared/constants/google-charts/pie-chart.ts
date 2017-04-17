export enum googleChartsPieChartColumn {
    majorColumn,
    column
}
export module googleChartsPieChart {
    export const chartType: string = 'PieChart';
    export const options: any = {
        animation: {
            startup: true,
            duration: 300
        },
        chartArea: {
            top: 20,
            bottom: 20,
            left: 150,
            right: 100,
            width: "100%",
            height: "100%"
        },
        is3D: true,
    };
};

