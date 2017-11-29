import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
    SupportInquiry
} from '../../models';
import {
    apiParamSeparator
} from '../../constants';
import { ApiService } from '../common/api.service';
import { LocalizationService } from "../common/localization.service";

@Injectable()
export class SupportService {
    constructor(
        private apiService: ApiService,
        private localizationService: LocalizationService ) { }

    sendSupportEmail( support: SupportInquiry ): Observable<boolean> { 

        return this.apiService.postDataAndExtractResult(`/v1/publishers/me/support/inquiry`, 
        {
            "inquiry": support.inquiry,
            "message": support.message
        });
    }
}

 