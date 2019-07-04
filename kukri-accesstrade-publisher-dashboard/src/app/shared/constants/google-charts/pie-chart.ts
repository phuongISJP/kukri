export const googleChartsPieChartConfiguration = {
        pc: {
            chartAreaBottom: 20,
            chartAreaRight: 50,
            chartAreaHeight: '100%',
            chartAreaWidth: '100%',
            legendTextFontSize: 11
        },
        smartPhone: {
            chartAreaHeight: '60%',
            chartAreaWidth: '60%',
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
            left: 50,
            height: googleChartsPieChartConfiguration.pc.chartAreaHeight,
            width: googleChartsPieChartConfiguration.pc.chartAreaWidth,
        },
        is3D: true
    };
};

