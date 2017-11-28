import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
    SupportInquiry
} from '../../models';
import {
    apiParamSeparator
} from '../../constants';
import { ApiService } from './api.service';
import { LocalizationService } from "../common/localization.service";

@Injectable()
export class EmailService {
    constructor(
        private apiService: ApiService,
        private localizationService: LocalizationService ) { }

    sendSupportEmail( support: SupportInquiry ): Observable<boolean> { 

        return this.apiService.postDataAndExtractResult(`/v1/publishers/me/support/inquiry`, 
        {
            "recipient": support.recipient,
            "inquiry": support.inquiry,
            "message": support.message,
            "bodyTemplateFileName": support.bodyTemplateFileName,
            "locale": support.locale
        });
    }

}

 