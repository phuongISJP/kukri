import { Injectable } from "@angular/core";
import * as Highcharts from "highcharts";
import { ChartColorService } from "./chart-color.service";

export interface ChartSeries {
  name: string;
  type?: "line" | "spline" | "area" | "column";
  data: [number, number][] | [string, number][];
  color?: string;
  lineWidth?: number;
  marker?: {
    enabled?: boolean;
    radius?: number;
    lineColor?: string;
    lineWidth?: number;
  };
}

export interface ChartOptions {
  title: string;
  xAxisType?: "datetime" | "category";
  showLegend?: boolean;
  xAxisLabels?: {
    format?: string;
    rotation?: number;
  };
  yAxisTitle: string;
  showYAxisTitle?: boolean;
  data: ChartSeries[];
  width?: number; // For responsive calculations
}

@Injectable({
  providedIn: "root",
})
export class HighChartService {
  constructor(private colorService: ChartColorService) {}

  // createChartOptions(options: ChartOptions): Highcharts.Options {
  //   const isDatetimeType = options.xAxisType === "datetime";
  //   const showLegend =
  //     options.showLegend !== undefined
  //       ? options.showLegend
  //       : options.data.length > 1;

  //   // Sort data by datetime if xAxisType is datetime
  //   if (isDatetimeType) {
  //     options.data.forEach((series) => {
  //       series.data.sort((a, b) => {
  //         // a and b are [timestamp, value] arrays
  //         return (a[0] as number) - (b[0] as number);
  //       });
  //     });
  //   }
  //   return {
  //     chart: {
  //       type: options.data[0]?.type || "spline",
  //       events: {
  //         load: function () {
  //           // When the chart loads, recalculate tick positions
  //           const chart = this;
  //           chart.xAxis[0].update({
  //             tickPositioner: function () {
  //               const chartWidth = chart.chartWidth;
  //               const tickWidth = 80; // Minimum width for each tick
  //               const maxTicks = Math.floor(chartWidth / tickWidth);
  //               const positions: any = [];
  //               const data = this.series[0]?.data as any[];

  //               if (!data || !data.length) return positions;

  //               // Handle datetime axis
  //               if (isDatetimeType) {
  //                 const firstDate = new Date(data[0].x);
  //                 const lastDate = new Date(data[data.length - 1].x);
  //                 const totalDays = Math.ceil(
  //                   (lastDate.getTime() - firstDate.getTime()) /
  //                     (24 * 60 * 60 * 1000)
  //                 );

  //                 const interval = Math.ceil(totalDays / maxTicks);

  //                 // Add the first date
  //                 positions.push(firstDate.getTime());

  //                 // Add dates based on the interval
  //                 for (let i = 1; i <= totalDays / interval; i++) {
  //                   const currentDate = new Date(firstDate);
  //                   currentDate.setDate(firstDate.getDate() + i * interval);
  //                   positions.push(currentDate.getTime());
  //                 }

  //                 // Ensure the last date is included
  //                 if (positions[positions.length - 1] !== lastDate.getTime()) {
  //                   positions.push(lastDate.getTime());
  //                 }
  //               }
  //               // Handle category axis
  //               else {
  //                 // Get total number of categories
  //                 const totalCategories = data.length;
  //                 const interval = Math.ceil(totalCategories / maxTicks);

  //                 // Add the first category (index 0)
  //                 positions.push(0);

  //                 // Add categories based on the interval
  //                 for (let i = 1; i < totalCategories; i += interval) {
  //                   positions.push(i);
  //                 }

  //                 // Ensure the last category is included
  //                 if (positions[positions.length - 1] !== totalCategories - 1) {
  //                   positions.push(totalCategories - 1);
  //                 }
  //               }

  //               return positions;
  //             },
  //           });
  //         },
  //       },
  //     },
  //     title: { text: options.title },
  //     responsive: {
  //       rules: [
  //         {
  //           condition: { maxWidth: 500 },
  //           chartOptions: {
  //             legend: {
  //               layout: "horizontal",
  //               align: "center",
  //               verticalAlign: "bottom",
  //             },
  //           },
  //         },
  //       ],
  //     },
  //     legend: { enabled: showLegend },
  //     xAxis: {
  //       type: options.xAxisType || "category",
  //       // For category axis, use categories; for datetime, use formatting
  //       ...(!isDatetimeType && {
  //         categories: this.extractCategoriesFromData(options.data),
  //       }),
  //       labels: {
  //         format: options.xAxisLabels?.format || "{value:%d/%m}",
  //         rotation: options.xAxisLabels?.rotation || -45,
  //       },
  //       startOnTick: true,
  //       endOnTick: true,
  //       gridLineDashStyle: "Dash",
  //       gridLineColor: "#cccccc",
  //       gridLineWidth: 1,
  //       lineColor: "#cccccc",
  //       tickColor: "#cccccc",
  //       tickmarkPlacement: "on",
  //     },
  //     yAxis: {
  //       title: {
  //         text:
  //           options.showYAxisTitle !== false ? options.yAxisTitle : undefined,
  //       },
  //       gridLineDashStyle: "Dash",
  //       gridLineColor: "#cccccc",
  //       gridLineWidth: 1,
  //       lineColor: "#cccccc",
  //       tickColor: "#cccccc",
  //     },
  //     series: options.data.map((series, index) => ({
  //       ...series,
  //       color: series.color || this.colorService.getColorByIndex(index),
  //       marker: {
  //         enabled: series.marker?.enabled ?? true,
  //         radius: series.marker?.radius ?? 3,
  //         lineColor: series.marker?.lineColor ?? "#FFFFFF",
  //         lineWidth: series.marker?.lineWidth ?? 1,
  //       },
  //     })) as any,
  //   };
  // }
  createChartOptions(options: ChartOptions): Highcharts.Options {
    const isDatetimeType = options.xAxisType === "datetime";
    const showLegend = this.shouldShowLegend(options);

    // Sort data by datetime if needed
    if (isDatetimeType) {
      this.sortDataByDatetime(options.data);
    }

    return {
      chart: this.createChartConfig(options),
      title: { text: options.title },
      responsive: { rules: this.getResponsiveRulesConfig() },
      legend: { enabled: showLegend },
      xAxis: this.createXAxisConfig(options, isDatetimeType),
      yAxis: this.createYAxisConfig(options),
      series: this.createSeriesConfig(options),
    };
  }

  private shouldShowLegend(options: ChartOptions): boolean {
    return options.showLegend !== undefined
      ? options.showLegend
      : options.data.length > 1;
  }

  private sortDataByDatetime(data: ChartSeries[]): void {
    data.forEach((series) => {
      series.data.sort((a, b) => {
        // a and b are [timestamp, value] arrays
        return (a[0] as number) - (b[0] as number);
      });
    });
  }

  private createChartConfig(options: ChartOptions): Highcharts.ChartOptions {
    const self = this;
    return {
      type: options.data[0]?.type || "spline",
      events: {
        load: function () {
          const chart = this;
          chart.xAxis[0].update({
            tickPositioner: function () {
              return options.xAxisType === "datetime"
                ? self.createDatetimeTickPositions(chart, options)
                : self.createCategoryTickPositions(chart, options);
            },
          });
        },
      },
    };
  }

  private createDatetimeTickPositions(
    chart: any,
    options: ChartOptions
  ): number[] {
    const chartWidth = chart.chartWidth;
    const tickWidth = 80; // Minimum width for each tick
    const maxTicks = Math.floor(chartWidth / tickWidth);
    const positions: number[] = [];
    const data = chart.series[0]?.data as any[];

    if (!data || !data.length) return positions;

    const firstDate = new Date(data[0].x);
    const lastDate = new Date(data[data.length - 1].x);
    const totalDays = Math.ceil(
      (lastDate.getTime() - firstDate.getTime()) / (24 * 60 * 60 * 1000)
    );

    const interval = Math.ceil(totalDays / maxTicks);

    // Add first date
    positions.push(firstDate.getTime());

    // Add dates based on interval
    for (let i = 1; i <= totalDays / interval; i++) {
      const currentDate = new Date(firstDate);
      currentDate.setDate(firstDate.getDate() + i * interval);
      positions.push(currentDate.getTime());
    }

    // Ensure last date is included
    if (positions[positions.length - 1] !== lastDate.getTime()) {
      positions.push(lastDate.getTime());
    }

    return positions;
  }

  private createCategoryTickPositions(
    chart: any,
    options: ChartOptions
  ): number[] {
    const chartWidth = chart.chartWidth;
    const tickWidth = 80; // Minimum width for each tick
    const maxTicks = Math.floor(chartWidth / tickWidth);
    const positions: number[] = [];
    const data = chart.series[0]?.data as any[];

    if (!data || !data.length) return positions;

    // Get total number of categories
    const totalCategories = data.length;
    const interval = Math.ceil(totalCategories / maxTicks);

    // Add first category (index 0)
    positions.push(0);

    // Add categories based on the interval
    for (let i = 1; i < totalCategories; i += interval) {
      positions.push(i);
    }

    // Ensure last category is included
    if (positions[positions.length - 1] !== totalCategories - 1) {
      positions.push(totalCategories - 1);
    }

    return positions;
  }

  private getResponsiveRulesConfig(): Highcharts.ResponsiveRulesOptions[] {
    return [
      {
        condition: { maxWidth: 500 },
        chartOptions: {
          legend: {
            layout: "horizontal",
            align: "center",
            verticalAlign: "bottom",
          },
        },
      },
    ];
  }

  private createXAxisConfig(
    options: ChartOptions,
    isDatetimeType: boolean
  ): Highcharts.XAxisOptions {
    return {
      type: options.xAxisType || "category",
      // For category axis, use categories; for datetime, use formatting
      ...(!isDatetimeType && {
        categories: this.extractCategoriesFromData(options.data),
      }),
      labels: {
        format: options.xAxisLabels?.format || "{value:%d/%m}",
        rotation: options.xAxisLabels?.rotation || -45,
      },
      startOnTick: true,
      endOnTick: true,
      gridLineDashStyle: "Dash",
      gridLineColor: "#cccccc",
      gridLineWidth: 1,
      lineColor: "#cccccc",
      tickColor: "#cccccc",
      tickmarkPlacement: "on",
    };
  }

  private createYAxisConfig(options: ChartOptions): Highcharts.YAxisOptions {
    return {
      title: {
        text: options.showYAxisTitle !== false ? options.yAxisTitle : undefined,
      },
      gridLineDashStyle: "Dash",
      gridLineColor: "#cccccc",
      gridLineWidth: 1,
      lineColor: "#cccccc",
      tickColor: "#cccccc",
    };
  }

  private createSeriesConfig(
    options: ChartOptions
  ): Highcharts.SeriesOptionsType[] {
    return options.data.map((series, index) => ({
      ...series,
      color: series.color || this.colorService.getColorByIndex(index),
      marker: {
        enabled: series.marker?.enabled ?? true,
        radius: series.marker?.radius ?? 3,
        lineColor: series.marker?.lineColor ?? "#FFFFFF",
        lineWidth: series.marker?.lineWidth ?? 1,
      },
    })) as any;
  }

  private extractCategoriesFromData(data: ChartSeries[]): string[] {
    if (!data || data.length === 0) return [];

    const firstSeries = data[0];

    return firstSeries.data.map((point) => {
      // If point is [category, value]
      if (Array.isArray(point) && typeof point[0] === "string") {
        return point[0] as string;
      }

      // If timestamp
      if (
        Array.isArray(point) &&
        typeof point[0] === "number" &&
        point[0] > 1000000000000
      ) {
        const date = new Date(point[0]);
        return date.toLocaleDateString();
      }

      return point[0]?.toString() || "Unknown";
    });
  }

  /**
   * Creates a sample line chart with datetime axis
   * Example usage in component:
   *
   * const chartOptions = this.highChartService.createSampleLineChart();
   * Highcharts.chart('container', chartOptions);
   */
  createSampleLineChart(): Highcharts.Options {
    // Sample data for the last 7 days
    const today = new Date();
    const data: [number, number][] = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      // Generate random clicks between 100 and 500
      const clicks = Math.floor(Math.random() * 400) + 100;

      // Convert date to timestamp for Highcharts
      data.push([date.getTime(), clicks]);
    }

    return this.createChartOptions({
      title: "Daily Clicks (Last 7 Days)",
      xAxisType: "datetime",
      yAxisTitle: "Number of Clicks",
      data: [
        {
          name: "Clicks",
          type: "line",
          data: data,
          marker: {
            enabled: true,
            radius: 4,
          },
        },
      ],
    });
  }

  /**
   * Creates a sample column chart with category axis
   * Example usage in component:
   *
   * const chartOptions = this.highChartService.createSampleColumnChart();
   * Highcharts.chart('container', chartOptions);
   */
  createSampleColumnChart(): Highcharts.Options {
    return this.createChartOptions({
      title: "Performance by Category",
      xAxisType: "category",
      yAxisTitle: "Performance Score",
      data: [
        {
          name: "Q1 2026",
          type: "column",
          data: [
            ["Social Media", 85],
            ["Email", 72],
            ["Direct", 90],
          ],
          marker: {
            enabled: false,
          },
        },
        {
          name: "Q4 2025",
          type: "column",
          data: [
            ["Social Media", 75],
            ["Email", 68],
            ["Direct", 85],
          ],
          marker: {
            enabled: false,
          },
        },
      ],
    });
  }
}
