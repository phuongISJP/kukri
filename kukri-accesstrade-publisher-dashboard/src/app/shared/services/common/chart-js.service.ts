import { Injectable } from "@angular/core";
import { ChartConfiguration, ChartType } from "chart.js";
import * as moment from "moment";
import { ChartColorService } from "./chart-color.service";
import { MomentService } from "./moment.service";

export interface ChartJsSeries {
  name: string;
  type?: "line" | "bar";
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

export interface ChartJsOptions {
  title: string;
  xAxisType?: "datetime" | "category";
  showLegend?: boolean;
  xAxisLabels?: {
    format?: string;
    rotation?: number;
  };
  enabledXAxisLabels?: boolean;
  yAxisTitle: string;
  showYAxisTitle?: boolean;
  formatLargeNumbers?: boolean;
  data: ChartJsSeries[];
  width?: number;
}

export interface DateRangeComparisonOptions {
  title?: string;
  data: [Date | number, number][];
  dataCompare: [Date | number, number][];
  series1Name?: string;
  series2Name?: string;
  series1Color?: string;
  series2Color?: string;
  chartType?: "line" | "bar";
  yAxisTitle?: string;
  formatLargeNumbers?: boolean;
  xformat?: string;
}

@Injectable({
  providedIn: "root",
})
export class ChartJsService {
  constructor(
    private colorService: ChartColorService,
    private momentService: MomentService,
  ) { }

  createChartOptions(options: ChartJsOptions): ChartConfiguration {
    const chartType = this.mapChartType(options.data[0]?.type);
    const showLegend = this.shouldShowLegend(options);

    // Sort data by datetime if needed
    if (options.xAxisType === "datetime") {
      this.sortDataByDatetime(options.data);
    }

    const labels = this.extractLabels(options);
    const datasets = this.createDatasets(options);

    const formatYAxis = options.formatLargeNumbers !== false;
    return {
      type: chartType,
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: showLegend,
            position: "bottom",
            labels: {
              usePointStyle: true,
              generateLabels: (chart) => {
                const datasets = chart.data.datasets || [];

                return datasets.map((dataset, i) => {
                  const isLine = dataset.type === "line";

                  const bgColor = Array.isArray(dataset.backgroundColor)
                    ? dataset.backgroundColor[0]
                    : typeof dataset.backgroundColor === "function"
                      ? "#000"
                      : dataset.backgroundColor;

                  const borderColor = Array.isArray(dataset.borderColor)
                    ? dataset.borderColor[0]
                    : typeof dataset.borderColor === "function"
                      ? "#000"
                      : dataset.borderColor;

                  // if (isLine) {
                  //   const iconCanvas = document.createElement("canvas");
                  //   iconCanvas.width = 20;
                  //   iconCanvas.height = 20;
                  //   const ctx = iconCanvas.getContext("2d");

                  //   if (ctx) {
                  //     ctx.strokeStyle = borderColor || "#666";
                  //     ctx.lineWidth = 2;
                  //     ctx.setLineDash([]);
                  //     ctx.beginPath();
                  //     ctx.moveTo(2, 10);
                  //     ctx.lineTo(18, 10);
                  //     ctx.stroke();

                  //     ctx.fillStyle = borderColor || "#666";
                  //     ctx.beginPath();
                  //     ctx.arc(10, 10, 3, 0, Math.PI * 2);
                  //     ctx.fill();
                  //   }

                  //   return {
                  //     text: dataset.label || "",
                  //     fillStyle: bgColor as string,
                  //     strokeStyle: borderColor as string,
                  //     lineWidth: 0,
                  //     pointStyle: iconCanvas,
                  //     hidden: !chart.isDatasetVisible(i),
                  //     datasetIndex: i,
                  //   };
                  // }

                  if (isLine) {
                    const iconCanvas = document.createElement("canvas");
                    iconCanvas.width = 20;
                    iconCanvas.height = 20;
                    const ctx = iconCanvas.getContext("2d");

                    if (ctx) {
                      // Vẽ hình tròn lớn với màu của đường
                      ctx.fillStyle = borderColor || "#666";
                      ctx.beginPath();
                      ctx.arc(10, 10, 7, 0, Math.PI * 2);
                      ctx.fill();
                    }

                    return {
                      text: dataset.label || "",
                      fillStyle: borderColor as string,
                      strokeStyle: borderColor as string,
                      lineWidth: 0,
                      pointStyle: iconCanvas,
                      hidden: !chart.isDatasetVisible(i),
                      datasetIndex: i,
                    };
                  }

                  return {
                    text: dataset.label || "",
                    fillStyle: bgColor as string,
                    strokeStyle: borderColor as string,
                    lineWidth: 0,
                    pointStyle: "rect",
                    hidden: !chart.isDatasetVisible(i),
                    datasetIndex: i,
                  };
                });
              },
            },
          },
          title: {
            display: !!options.title,
            text: options.title,
          },
          tooltip: {
            mode: "index",
            intersect: false,
            callbacks: {
              label: options.formatLargeNumbers
                ? function (context) {
                  let label = context.dataset.label || "";
                  if (label) {
                    label += ": ";
                  }
                  const value = context.parsed.y;
                  label += this.formatLargeNumber(value);
                  return label;
                }.bind(this)
                : undefined,
            },
          },
        },
        scales: {
          x: {
            display: options.enabledXAxisLabels ?? true,
            grid: {
              color: "#cccccc",
              lineWidth: 1,
            },
            ticks: {
              maxRotation: options.xAxisLabels?.rotation
                ? Math.abs(options.xAxisLabels.rotation)
                : 45,
              minRotation: options.xAxisLabels?.rotation
                ? Math.abs(options.xAxisLabels.rotation)
                : 0,
            },
          },
          y: {
            display: true,
            title: {
              display: options.showYAxisTitle !== false,
              text: options.yAxisTitle,
            },
            grid: {
              color: "#cccccc",
              lineWidth: 1,
            },
            beginAtZero: true,
            ticks: formatYAxis
              ? {
                callback: function (value) {
                  return this.formatLargeNumber(value);
                }.bind(this),
              }
              : undefined,
          },
        },
        interaction: {
          mode: "nearest",
          axis: "x",
          intersect: false,
        },
      },
    };
  }

  createDateRangeComparisonChart(
    options: DateRangeComparisonOptions,
  ): ChartConfiguration {
    // Sort data by date
    const sortedData1 = [...options.data].sort((a, b) => {
      const timeA = a[0] instanceof Date ? a[0].getTime() : (a[0] as number);
      const timeB = b[0] instanceof Date ? b[0].getTime() : (b[0] as number);
      return timeA - timeB;
    });

    const sortedData2 = [...options.dataCompare].sort((a, b) => {
      const timeA = a[0] instanceof Date ? a[0].getTime() : (a[0] as number);
      const timeB = b[0] instanceof Date ? b[0].getTime() : (b[0] as number);
      return timeA - timeB;
    });

    // Handle case when two arrays have different lengths
    const minLength = Math.min(sortedData1.length, sortedData2.length);
    const trimmedData1 = sortedData1.slice(0, minLength);
    const trimmedData2 = sortedData2.slice(0, minLength);

    // Create series names based on date range
    const getSeriesName = (data: [Date | number, number][]) => {
      if (data.length === 0) return "Unknown";

      const firstDate =
        data[0][0] instanceof Date
          ? (data[0][0] as Date)
          : new Date(data[0][0] as number);
      const lastDate =
        data[data.length - 1][0] instanceof Date
          ? (data[data.length - 1][0] as Date)
          : new Date(data[data.length - 1][0] as number);

      if (options.xformat) {
        const momentFirstDate = moment(firstDate);
        const momentLastDate = moment(lastDate);
        const standardFormat = this.getStandardFormat(options.xformat);

        if (firstDate.toDateString() === lastDate.toDateString()) {
          return this.momentService.formatDate(momentFirstDate, standardFormat);
        }

        if (firstDate.getFullYear() === lastDate.getFullYear()) {
          return `${this.momentService.formatDate(momentFirstDate, standardFormat)} - ${this.momentService.formatDate(momentLastDate, standardFormat)}`;
        }

        return `${this.momentService.formatDate(momentFirstDate, standardFormat)} - ${this.momentService.formatDate(momentLastDate, standardFormat)}`;
      }

      const formatDate = (date: Date) => {
        const months = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        return `${date.getDate()} ${months[date.getMonth()]}`;
      };

      if (firstDate.toDateString() === lastDate.toDateString()) {
        return `${formatDate(firstDate)}, ${firstDate.getFullYear()}`;
      }

      if (firstDate.getFullYear() === lastDate.getFullYear()) {
        return `${formatDate(firstDate)} - ${formatDate(lastDate)}, ${firstDate.getFullYear()}`;
      }

      return `${formatDate(firstDate)}, ${firstDate.getFullYear()} - ${formatDate(lastDate)}, ${lastDate.getFullYear()}`;
    };

    // Prepare labels (indices)
    const labels = trimmedData1.map((_, index) => index.toString());

    // Prepare datasets
    const chartType = options.chartType === "bar" ? "bar" : "line";
    const series1Color =
      options.series1Color || this.colorService.getColorByIndex(0);
    const series2Color =
      options.series2Color || this.colorService.getColorByIndex(1);

    // Store dates for tooltip
    const seriesDates: { [key: number]: Date[] } = { 0: [], 1: [] };
    trimmedData1.forEach((point) => {
      const date =
        point[0] instanceof Date ? point[0] : new Date(point[0] as number);
      seriesDates[0].push(date);
    });
    trimmedData2.forEach((point) => {
      const date =
        point[0] instanceof Date ? point[0] : new Date(point[0] as number);
      seriesDates[1].push(date);
    });

    const formatTooltipDate = (date: Date) => {
      if (options.xformat) {
        const standardFormat = this.getStandardFormat(options.xformat);
        return this.momentService.formatDate(moment(date), standardFormat);
      }

      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    };

    const formatNumber = (value: number) =>
      Math.round(value)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return {
      type: chartType,
      data: {
        labels,
        datasets: [
          {
            label: options.series1Name || getSeriesName(trimmedData1),
            data: trimmedData1.map((point) => point[1]),
            borderColor: series1Color,
            backgroundColor: chartType === "bar" ? series1Color : "transparent",
            borderWidth: 2,
            pointRadius: 5,
            pointBackgroundColor: series1Color,
            tension: 0.4,
            type: chartType,
          },
          {
            label: options.series2Name || getSeriesName(trimmedData2),
            data: trimmedData2.map((point) => point[1]),
            borderColor: series2Color,
            backgroundColor: chartType === "bar" ? series2Color : "transparent",
            borderWidth: 2,
            pointRadius: 5,
            pointBackgroundColor: series2Color,
            tension: 0.4,
            type: chartType,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: {
              usePointStyle: true,
              generateLabels: (chart) => {
                const datasets = chart.data.datasets || [];

                return datasets.map((dataset, i) => {
                  const isLine = dataset.type === "line";

                  const bgColor = Array.isArray(dataset.backgroundColor)
                    ? dataset.backgroundColor[0]
                    : typeof dataset.backgroundColor === "function"
                      ? "#000"
                      : dataset.backgroundColor;

                  const borderColor = Array.isArray(dataset.borderColor)
                    ? dataset.borderColor[0]
                    : typeof dataset.borderColor === "function"
                      ? "#000"
                      : dataset.borderColor;

                  if (isLine) {
                    const iconCanvas = document.createElement("canvas");
                    iconCanvas.width = 20;
                    iconCanvas.height = 20;
                    const ctx = iconCanvas.getContext("2d");

                    if (ctx) {
                      ctx.strokeStyle = borderColor || "#666";
                      ctx.lineWidth = 2;
                      ctx.setLineDash([]);
                      ctx.beginPath();
                      ctx.moveTo(2, 10);
                      ctx.lineTo(18, 10);
                      ctx.stroke();

                      ctx.fillStyle = borderColor || "#666";
                      ctx.beginPath();
                      ctx.arc(10, 10, 3, 0, Math.PI * 2);
                      ctx.fill();
                    }

                    return {
                      text: dataset.label || "",
                      fillStyle: bgColor as string,
                      strokeStyle: borderColor as string,
                      lineWidth: 0,
                      pointStyle: iconCanvas,
                      hidden: !chart.isDatasetVisible(i),
                      datasetIndex: i,
                    };
                  }

                  return {
                    text: dataset.label || "",
                    fillStyle: bgColor as string,
                    strokeStyle: borderColor as string,
                    lineWidth: 0,
                    pointStyle: "rect",
                    hidden: !chart.isDatasetVisible(i),
                    datasetIndex: i,
                  };
                });
              },
            },
          },
          title: {
            display: !!options.title,
            text: options.title,
          },
          tooltip: {
            mode: "index",
            intersect: false,
            callbacks: {
              title: (context) => {
                const index = context[0].dataIndex;
                const date1 = seriesDates[0][index];
                const date2 = seriesDates[1][index];

                return `${formatTooltipDate(date1)} vs ${formatTooltipDate(date2)}`;
              },
              afterBody: (context) => {
                if (context.length < 2) return [];

                const value1 = context[0].parsed.y || 0;
                const value2 = context[1].parsed.y || 0;
                let changePercentText: string;

                const isIncrease = value2 >= value1;

                if (value1 === 0) {
                  changePercentText = value2 === 0 ? "0%" : "N/A";
                } else {
                  const changePercent =
                    ((value2 - value1) / Math.abs(value1)) * 100;

                  changePercentText = `${isIncrease ? "+" : ""}${changePercent.toFixed(1)}%`;
                }

                const icon = isIncrease ? "↑" : "↓";

                const formatValue = options.formatLargeNumbers
                  ? this.formatLargeNumber.bind(this)
                  : formatNumber;

                return [
                  "",
                  `Change: ${icon} ${isIncrease ? "+" : ""}${formatValue(value2 - value1)}`,
                  `Percentage: ${icon} ${changePercentText}`,
                ];
              },
              label: options.formatLargeNumbers
                ? function (context) {
                  let label = context.dataset.label || "";
                  if (label) {
                    label += ": ";
                  }
                  const value = context.parsed.y;
                  label += this.formatLargeNumber(value);
                  return label;
                }.bind(this)
                : undefined,
            },
          },
        },
        scales: {
          x: {
            display: true,
            grid: {
              color: "#cccccc",
              lineWidth: 1,
            },
            ticks: {
              display: false,
            },
          },
          y: {
            display: true,
            title: {
              display: true,
              text: options.yAxisTitle || "",
            },
            grid: {
              color: "#cccccc",
              lineWidth: 1,
            },
            beginAtZero: true,
            ticks: options.formatLargeNumbers
              ? {
                callback: function (value) {
                  return this.formatLargeNumber(value);
                }.bind(this),
              }
              : undefined,
          },
        },
        interaction: {
          mode: "index",
          axis: "x",
          intersect: false,
        },
      },
    };
  }

  generateTimeSeriesLineChart(
    series: {
      seriesData: [number, number][] | [string, number][];
      seriesName: string;
    }[],
    xformat?: string,
  ) {
    return this.createChartOptions({
      title: undefined,
      xAxisType: "datetime",
      yAxisTitle: undefined,
      showYAxisTitle: false,
      showLegend: true,
      xAxisLabels: {
        format: xformat,
      },
      formatLargeNumbers: true,
      data: series.map((s) => ({
        name: s.seriesName,
        type: "line",
        data: s.seriesData,
        lineWidth: 2,
        marker: {
          enabled: true,
          radius: 6,
          lineColor: "#FFFFFF",
          lineWidth: 1,
        },
      })),
    });
  }

  // Percentage metrics that need special handling (values stored as decimals 0-1)
  private static readonly PERCENTAGE_METRICS = [
    "clickThroughRate",
    "CTR",
    "conversionRate",
    "CVR",
    "earningsPerClick",
    "EPC",
  ];

  isPercentageMetric(metricName: string): boolean {
    if (!metricName) return false;
    const normalizedName = metricName.toLowerCase().replace(/\s+/g, "");
    return ChartJsService.PERCENTAGE_METRICS.some(
      (m) => m.toLowerCase() === normalizedName,
    );
  }

  private formatLargeNumber(value: number, precision: number = 1): string {
    const abs = Math.abs(value);
    const units = [
      { v: 1e12, s: "T" },
      { v: 1e9, s: "B" },
      { v: 1e6, s: "M" },
      { v: 1e3, s: "K" }
    ];
    for (const u of units) {
      if (abs >= u.v) {
        return (value / u.v).toFixed(precision).replace(/\.0+$/, "") + u.s;
      }
    }
    return value.toFixed(precision).replace(/\.0+$/, "");
  }

  private mapChartType(type?: string): ChartType {
    switch (type) {
      case "column":
      case "bar":
        return "bar";
      case "area":
      case "line":
      case "spline":
      default:
        return "line";
    }
  }

  private shouldShowLegend(options: ChartJsOptions): boolean {
    return options.showLegend !== undefined
      ? options.showLegend
      : options.data.length > 1;
  }

  private sortDataByDatetime(data: ChartJsSeries[]): void {
    data.forEach((series) => {
      series.data.sort((a, b) => {
        return (a[0] as number) - (b[0] as number);
      });
    });
  }

  private extractLabels(options: ChartJsOptions): string[] {
    if (!options.data || options.data.length === 0) return [];

    const firstSeries = options.data[0];
    const format = options.xAxisLabels?.format;
    return firstSeries.data.map((point) => {
      if (Array.isArray(point) && typeof point[0] === "string") {
        return point[0] as string;
      }

      if (
        Array.isArray(point) &&
        typeof point[0] === "number" &&
        point[0] > 1000000000000
      ) {
        const date = new Date(point[0]);

        if (format) {
          return this.momentService.formatDate(
            moment(date),
            this.getStandardFormat(format),
          );
        }

        return date.toLocaleDateString();
      }

      return point[0]?.toString() || "Unknown";
    });
  }

  private getStandardFormat(customFormat?: string): string {
    if (!customFormat) return this.momentService.defaultDateFormat;

    switch (customFormat) {
      case "MMM DD":
        return this.momentService.mediumDateFormat;
      case "MMM DD, YYYY":
        return this.momentService.longDateFormat;
      case "YYYY-MM-DD":
        return this.momentService.defaultDateFormat;
      case "YYYY/MM/DD":
        return this.momentService.slashDateFormat;
      case "MMM YYYY":
        return this.momentService.longMonthFormat;
      default:
        return customFormat;
    }
  }

  private createDatasets(options: ChartJsOptions): any[] {
    return options.data.map((series, index) => {
      const color = series.color || this.colorService.getColorByIndex(index);
      const chartType = this.mapChartType(series.type);
      const isBar = chartType === "bar";

      return {
        label: series.name,
        data: series.data.map((point) => point[1]),
        borderColor: color,
        backgroundColor: isBar ? color : "transparent",
        borderWidth: series.lineWidth || 2,
        pointRadius:
          series.marker?.enabled !== false ? (series.marker?.radius ?? 3) : 0,
        pointBackgroundColor: color,
        pointBorderColor: series.marker?.lineColor ?? "#FFFFFF",
        pointBorderWidth: series.marker?.lineWidth ?? 1,
        tension: 0.4,
        fill: false,
        type: chartType,
      };
    });
  }

  createSampleLineChart(): ChartConfiguration {
    const today = new Date();
    const data: [number, number][] = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const clicks = Math.floor(Math.random() * 400) + 100;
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

  createSampleColumnChart(): ChartConfiguration {
    return this.createChartOptions({
      title: "Performance by Category",
      xAxisType: "category",
      yAxisTitle: "Performance Score",
      data: [
        {
          name: "Q1 2026",
          type: "bar",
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
          type: "bar",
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
