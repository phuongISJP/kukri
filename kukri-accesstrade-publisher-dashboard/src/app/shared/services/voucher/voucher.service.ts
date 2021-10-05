import { Promo, PromoCategory, VoucherConditions, VoucherType } from './../../models/voucher/voucher.model';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common/api.service';
import { apiParamSeparator } from '../../constants';

@Injectable()
export class VoucherService {
    constructor(
        private apiService: ApiService ) { }

    getPromoCategories( siteId: number, conditions: VoucherConditions ): Observable<PromoCategory[]> {
        let parameters: string[] = [`siteId=${siteId}`];
        if ( conditions.type == VoucherType.ALL ) {
            parameters.push( `type=ALL` );
        } else {
            parameters.push( `type=${conditions.type.toUpperCase()}` );
        }
        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }
        return this.apiService.getData( `/v1/publishers/me/promo-categories?${parameters.join( apiParamSeparator )}` );
    }

    getPromos( siteId: number, conditions: VoucherConditions, promoCategory: string, pageSize: number, startIndex: number ): Observable<Promo[]> {
        let parameters: string[] = [`siteId=${siteId}`];
        if ( pageSize && startIndex ) {
            parameters.push( `size=${pageSize}` );
            parameters.push( `startIndex=${startIndex}` );
        }
        if ( conditions.type == VoucherType.ALL ) {
            parameters.push( `type=ALL` );
        } else {
            parameters.push( `type=${conditions.type.toUpperCase()}` );
        }
        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }
        if ( promoCategory && promoCategory != "All" ) {
            parameters.push( `promoCategory=${promoCategory}` );
        }
        return this.apiService.getData( `/v1/publishers/me/promos?${parameters.join( apiParamSeparator )}` );
    }
}

