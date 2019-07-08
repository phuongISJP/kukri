export const googleChartsPieChartConfiguration = {
        pc: {
            chartAreaBottom: 20,
            chartAreaHeight: '100%',
            chartAreaRight: 50,
            chartAreaWidth: '100%',
            chartWidth: 400,
            legendTextFontSize: 11
        },
        smartPhone: {
            chartAreaBottom: 10,
            chartAreaHeight: '60%',
            chartAreaRight: 35,
            chartAreaWidth: '60%',
            chartWidth: 300,
            legendTextFontSize: 9
        }
}

export enum googleChartsPieChartColumn {
    majorColumn,
    column
}

export module googleChartsPieChart {
    export const chartType: string = 'PieChart';
    export const options: any = {
        legend: {
            textStyle: {
                fontSize: googleChartsPieChartConfiguration.pc.legendTextFontSize
            }
        },
        animation: {
            startup: true,
            duration: 300
        },
        chartArea: {
            top: 20,
            left: 10,
            height: googleChartsPieChartConfiguration.pc.chartAreaHeight,
            width: googleChartsPieChartConfiguration.pc.chartAreaWidth,
        },
        is3D: true,
        width: googleChartsPieChartConfiguration.pc.chartWidth
    };
};

