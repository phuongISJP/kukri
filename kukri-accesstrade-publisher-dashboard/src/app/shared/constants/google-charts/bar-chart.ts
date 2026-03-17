export const googleChartsBarChartConfiguration = {
  pc: {
    chartAreaLeft: 230,
    chartAreaRight: 50,
  },
  smartPhone: {
    chartAreaLeft: 230,
    chartAreaRight: 0,
  },
};

export enum googleChartsBarChartColumn {
  majorColumn,
  column,
}

export module googleChartsBarChart {
    export const chartType: string = 'BarChart';
    export const minHeight: number = 48;
    export const barWidth: number = 18;
    export const defaultBarNumber: number = 10;
    export const top15BarNumber: number = 15;
    export const barNumberOption: any = {
        top: 'Top 10',
        top15: 'Top 15'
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
            left: googleChartsBarChartConfiguration.pc.chartAreaLeft,
            right: googleChartsBarChartConfiguration.pc.chartAreaRight,
            width: "100%",
            height: "100%"
        }
    };
};
