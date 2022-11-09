import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {ApiService} from '../common';
import {RegisterFixedBonusCsvConditions} from '../../models';

@Injectable()
export class BonusService {
    constructor(private apiService: ApiService) {
    }

    registerFixedBonus(conditions: RegisterFixedBonusCsvConditions): Observable<boolean> {
        let formData = new FormData();
        formData.append('file', conditions.uploadedFile);
        return this.apiService.postFormDataAndExtractResult('/v1/staff/bonus/fixed-bonus/register-csv', formData);
    }
}
