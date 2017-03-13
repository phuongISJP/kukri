import {
    RewardsPipe,
    CurrencyPipe,
    ItemNamesPipe,
    ItemValuesPipe,
    SiteStatusIconClassPipe,
    AffiliationStatusIconClassPipe,
    CampaignFilterPipe,
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    CampaignSelectedPipe,
    TaxLayerStatusIconClassPipe
} from '../pipes';

@NgModule( {
    declarations: [
        RewardsPipe,
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        AffiliationStatusIconClassPipe,
        CampaignFilterPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        CampaignSelectedPipe, 
        TaxLayerStatusIconClassPipe
    ],
    exports: [
        RewardsPipe,
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        AffiliationStatusIconClassPipe,
        CampaignFilterPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        CampaignSelectedPipe, 
        TaxLayerStatusIconClassPipe
    ]
})

export class PipesModule { }