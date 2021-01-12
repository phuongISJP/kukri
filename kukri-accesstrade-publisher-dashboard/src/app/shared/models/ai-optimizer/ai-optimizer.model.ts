import { kpiBase } from "../../constants/ai-optimizer/ai-optimizer-conditions";

/**
 * Created by anhcao on 2021/01/08
 */
export class AiOptimizerConditions{
    public selectedCampaignId: string;
    public selectedCampaignName: string;
    public fromDate: string;
    public toDate: string;
    public selectedKpiBase: string;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.selectedKpiBase = kpiBase.cvr;
    }
}
