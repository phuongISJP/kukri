
import { googleChartsChartWidthForSmartPhone } from "../constants/google-charts/common";

export class ScreenUtil {
    public static isSmartPhoneWidth(): boolean {
        return window.innerWidth <= googleChartsChartWidthForSmartPhone;
    }
}