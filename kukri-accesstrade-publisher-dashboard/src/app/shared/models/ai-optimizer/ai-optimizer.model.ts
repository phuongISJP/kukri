import { kpiBase } from "../../constants/ai-optimizer/ai-optimizer";

/**
 * Created by anhcao on 2021/01/08
 */
export class AiOptimizerConditions{
    selectedCampaignId: string;
    selectedCampaignName: string;
    fromDate: string;
    toDate: string;
    selectedKpiBase: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedKpiBase = kpiBase.cvr;
    }
}
