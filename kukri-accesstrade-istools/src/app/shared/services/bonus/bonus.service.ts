import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, MomentService } from '../common';
import {
    BonusSettingConditions,
    CreateBonusSettingRequest,
    RegisterFixedBonusCsvConditions,
    UpdateBonusSettingRequest
} from '../../models';
import * as moment from 'moment';
import { apiParamSeparator, apiParamValueSeparator } from '../../constants';

@Injectable()
export class BonusService {
    constructor(
        private apiService: ApiService,
        private momentService: MomentService ) {
    }

    registerFixedBonus( conditions: RegisterFixedBonusCsvConditions ): Observable<any> {
        const formData = new FormData();
        formData.append( 'file', conditions.uploadedFile );
        return this.apiService.postFormDataAndExtractResult( '/v1/staff/bonus/fixed-bonus/register-csv', formData );
    }

    getBonusSettingData( conditions: BonusSettingConditions ): Observable<any> {
        const parameters: string[] = [
            `fromDate=${this.createStartDateParameter( conditions.fromDate )}`,
            `toDate=${this.createEndDateParameter( conditions.toDate )}`,
            `bonusType=${conditions.bonusType}`,
        ];
        if ( conditions.campaignId ) {
            parameters.push( `campaignId=${conditions.campaignId}` );
        }
        if ( conditions.siteIds && conditions.siteIds.length > 0 ) {
            parameters.push( `siteIds=${conditions.siteIds.join( apiParamValueSeparator )}` );
        }
        if ( conditions.bonusSettingId ) {
            parameters.push( `bonusSettingId=${conditions.bonusSettingId}` );
        }
        if ( conditions.statuses && conditions.statuses.length > 0 ) {
            parameters.push( `statuses=${conditions.statuses.join( apiParamValueSeparator )}` );
        }
        return this.apiService.getData( `/v1/staff/bonus-settings?${parameters.join( apiParamSeparator )}` );
    }

    getBonusSettingDetails( bonusSettingId: number ): Observable<any> {
        return this.apiService.getData( `/v1/staff/bonus-settings/${bonusSettingId}` );
    }

    insertBonusSetting( payload: CreateBonusSettingRequest ): Observable<any> {
        const fromDate = this.createStartDateParameter( payload.fromDate, this.momentService.dateTimeWithUtcFormat );
        const toDate = this.createEndDateParameter( payload.toDate, this.momentService.dateTimeWithUtcFormat );
        payload.fromDate = fromDate;
        payload.toDate = toDate;
        return this.apiService.postDataAndExtractData( '/v1/staff/bonus-settings', payload );
    }

    updateBonusSettingDetails( payload: UpdateBonusSettingRequest ): Observable<any> {
        const fromDate = this.createStartDateParameter( payload.fromDate, this.momentService.dateTimeWithUtcFormat );
        const toDate = this.createEndDateParameter( payload.toDate, this.momentService.dateTimeWithUtcFormat );
        payload.fromDate = fromDate;
        payload.toDate = toDate;
        return this.apiService.putDataAndExtractData( `/v1/staff/bonus-settings`, payload );
    }

    calculateBonus( bonusSettingId: number ): Observable<any> {
        return this.apiService.postDataAndExtractData( `/v1/staff/bonus-settings/calculate`, { bonusSettingId } );
    }

    updateBonusSettingStatus( bonusSettingId: number, status: boolean ): Observable<any>{
        return this.apiService.putDataAndGetResponseStatus(`/v1/staff/bonus-settings/status`, {
            "status": status,
            "bonusSettingId": bonusSettingId
        });
    }

    private createStartDateParameter( date: string, format = this.momentService.formatDateTimeWithZone ): string {
        return this.momentService.formatDate( moment( date ).startOf( 'day' ), format );
    }

    private createEndDateParameter( date: string, format = this.momentService.formatDateTimeWithZone ): string {
        return this.momentService.formatDate( moment( date ).endOf( 'day' ), format );
    }
}
