import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { apiParamSeparator, EmailTemplateType } from '../../constants';
import { EmailTemplate, EmailTemplateDeliveryUpdate } from '../../models';

@Injectable()
export class EmailTemplateService {

    constructor( private apiService: ApiService ) { }

    getEmailTemplateBy( countryCode: string, emailTemplateType: EmailTemplateType ): Observable<EmailTemplate> {
        const parameters: string[] = [
            `countryCode=${countryCode}`,
            `emailTemplateType=${emailTemplateType}`];
        return this.apiService.getData( `/v1/staff/email-template?${parameters.join( apiParamSeparator )}` );
    }

    updateEmailTemplateDeliveryBy( countryCode: string, emailTemplateType: EmailTemplateType, isDeliveryEnabled: boolean ): Observable<boolean> {
        const updateDelivery: EmailTemplateDeliveryUpdate =
            new EmailTemplateDeliveryUpdate( countryCode, emailTemplateType, isDeliveryEnabled );
        return this.apiService.putDataAndExtractResult( '/v1/staff/email-template/delivery', updateDelivery );
    }
}