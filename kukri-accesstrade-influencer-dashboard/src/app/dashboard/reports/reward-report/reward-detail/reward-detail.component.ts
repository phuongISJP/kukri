import { Component } from '@angular/core';
import { BaseComponent } from '../../../../shared/components';
import { slideInOutAnimation } from 'src/app/shared/animations';
import { RewardDetail, RewardProduct } from '../../../../shared/models';
import { MomentService, CountryService } from '../../../../shared/services';

@Component( {
    selector: 'app-reward-detail',
    templateUrl: './reward-detail.component.html',
    styleUrls: ['../../reports.component.css', './reward-detail.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
} )

export class RewardDetailComponent extends BaseComponent {
    countryCode: string;
    rewardDetail: RewardDetail = new RewardDetail( 'Shopee MY CPS Cashback Campaign', '3950978761113', 'existing', this.momentService.getDateTimeToday(), this.momentService.getDateTimeToday(), this.momentService.getDateTimeToday(), 12.0, 'paid' );
    rewardProducts: RewardProduct[] = [
        new RewardProduct( 12.30, 120.99, 1, 'Men Shoes', 'AB12345', 'rejected' ),
        new RewardProduct( 34.50, 90.99, 1, 'Men Clothes test long phrase.', 'CD6789123456789123456789', 'pending' )
    ];

    public constructor(
        private momentService: MomentService,
        private countryService: CountryService ) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
    }

}