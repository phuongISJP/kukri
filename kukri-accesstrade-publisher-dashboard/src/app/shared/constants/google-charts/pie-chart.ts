export const googleChartsPieChartAreaBottomForPC = 20;
export const googleChartsPieChartAreaRightForPC = 50;
export const googleChartsPieChartAreaWidth = '100%';
export const googleChartsPieChartAreaHeight = '100%';
export const googleChartsPieChartAreaWidthForSmartPhone = '60%';
export const googleChartsPieChartAreaHeightForSmartPhone = '60%';
export const googleChartsPieChartLegendTextFontSize = 11;
export const googleChartsPieChartLegendTextFontSizeForSmartPhone = 9;

export enum googleChartsPieChartColumn {
    majorColumn,
    column
}

export module googleChartsPieChart {
    export const chartType: string = 'PieChart';
    export const options: any = {
        legend: {
            textStyle: {
                fontSize: googleChartsPieChartLegendTextFontSize
            }
        },
        animation: {
            startup: true,
            duration: 300
        },
        chartArea: {
            top: 20,
            left: 50,
            width: googleChartsPieChartAreaWidth,
            height: googleChartsPieChartAreaHeight
        },
        is3D: true
    };
};

