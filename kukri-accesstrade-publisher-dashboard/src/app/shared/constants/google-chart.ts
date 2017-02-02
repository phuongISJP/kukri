export const googleChartLineChartOptions: Object = {
    chartType: 'LineChart',
    dataTable: [],
    options: {
        animation: {
            startup: true,
            duration: 300
        },
        hAxis: {
        },
        series: {
            0: { targetAxisIndex: 0 },
            1: { targetAxisIndex: 1 }
        },
        vAxes: {
            0: { title: 'Impression' },
            1: { title: 'Click' }
        },
    }
};

export const googleChartTableOptions: Object = {
    chartType: 'Table',
    dataTable: [],
    options: { 'width': '100%', 'height': '100%', 'page': 'enable' },
};