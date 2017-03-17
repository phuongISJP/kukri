export module googleChartsLineChart {
    export const chartType: string = 'LineChart';
    export const options: any = {
        animation: {
            startup: true,
            duration: 300
        },
        hAxis: {
        },
        series: {
            0: { targetAxisIndex: 0 },
            1: { targetAxisIndex: 1 }
        }
    };
};

export module googleChartsTable {
    export const chartType: string = 'Table';
    export const options: any = {
        width: '100%',
        height: '100%',
        page: 'enable'
    };
};