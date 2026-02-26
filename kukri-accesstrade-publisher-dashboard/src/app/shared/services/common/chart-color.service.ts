import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChartColorService {
  private readonly colorPalettes = {
    default: ['#FF9900', '#109618', '#990099', '#0099C6', '#3366CC', '#DC3912'],
    business: ['#2E7D32', '#1976D2', '#F57C00', '#C62828', '#6A1B9A', '#00695C'],
    revenue: ['#4CAF50', '#2196F3', '#FFC107', '#FF5722', '#9C27B0', '#00BCD4'],
  };

  getPalette(name: keyof typeof this.colorPalettes): string[] {
    return this.colorPalettes[name] || this.colorPalettes.default;
  }

  getColorByIndex(index: number, paletteName: keyof typeof this.colorPalettes = 'default'): string {
    const palette = this.getPalette(paletteName);
    return palette[index % palette.length];
  }
}
