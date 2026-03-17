import { Injectable, Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "numberFormat",
})
@Injectable()
export class NumberFormatPipe implements PipeTransform {
  transform(value: number | string): string {
    if (value == null || value === "") return "0";

    const num = typeof value === "string" ? Number(value) : value;
    if (isNaN(num)) return "0";

    if (Math.abs(num) < 1000) return num.toString();

    const units = [
      { value: 1e12, symbol: "T" },
      { value: 1e9, symbol: "B" },
      { value: 1e6, symbol: "M" },
      { value: 1e3, symbol: "K" },
    ];

    for (const unit of units) {
      if (Math.abs(num) >= unit.value) {
        const formatted = num / unit.value;
        return `${+formatted.toFixed(1)}${unit.symbol}`;
      }
    }

    return num.toString();
  }
}
