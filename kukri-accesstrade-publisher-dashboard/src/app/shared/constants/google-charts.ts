export const googleChartsSerieColor: string = '#F44336';
export const googleChartsComparisonSerieColor: string = '#2196F3';
export const googleChartsMediumDateFormat: string = 'MMM dd';
export const googleChartsPercentageNumberFormat: string = '2.2-2';
export const googleChartsOptionsCompareSameSeries: any = {
    0: { targetAxisIndex: 0, color: googleChartsSerieColor },
    1: { targetAxisIndex: 0, color: googleChartsComparisonSerieColor, type: 'bars' }
}
export const googleChartsOptionsCompareDifferentSeries: any = {
    0: { targetAxisIndex: 0, color: googleChartsSerieColor },
    1: { targetAxisIndex: 1, color: googleChartsComparisonSerieColor, type: 'bars' }
}

export module googleChartsLineChart {
    export const chartType: string = 'LineChart';
    export const options: any = {
        animation: {
            startup: true,
            duration: 300
        },
        hAxis: '',
        vAxis: {
            viewWindowMode: 'explicit',
            viewWindow: {
                min: 0
            }
        },
        vAxes: '',
        seriesType: 'line',
        series: '',
        legend: {
            position: 'none'
        },
        tooltip: {
            trigger: 'selection'
        },
        chartArea: {
            top: 20,
            bottom: 40,
            left: 100,
            right: 100,
            width: "100%",
            height: "100%"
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