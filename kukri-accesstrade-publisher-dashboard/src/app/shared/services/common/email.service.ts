import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import {
    ConversionReport,
	SupportInquiry
} from '../../models';
import {
    apiParamSeparator,
    exportConversionHeaderKeys,
    conversionStatus,
    deviceType
} from '../../constants';
import { LocalizationService } from "../common/localization.service";

@Injectable()
export class EmailService {
    constructor(
        private apiService: ApiService,
        private localizationService: LocalizationService ) { }

    sendSupportEmail( support: SupportInquiry ): Observable<boolean> {
        let parameters: string[] = [`inquiry=${support.inquiry}`,
                                    `message=${support.message}`];
        
        // return this.apiService.getData(`/v1/publishers/me/reports/conversion?${parameters.join( apiParamSeparator )}`);
        //obs: Observable = new 
        return this.apiService.postDataAndExtractResult(`/v1/publishers/me/reports/conversion?`, parameters);
    }

}

 