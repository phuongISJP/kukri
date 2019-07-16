import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { apiParamSeparator, EmailType } from '../../constants';
import { EmailTemplate, EmailTemplateDeliveryUpdate } from '../../models';

@Injectable()
export class EmailTemplateService {

    constructor( private apiService: ApiService ) { }

    getEmailTemplateBy( countryCode: string, type: EmailType ): Observable<EmailTemplate> {
        const parameters: string[] = [
            `countryCode=${countryCode}`,
            `type=${type}`];
        return this.apiService.getData( `/v1/staff/email-template?${parameters.join( apiParamSeparator )}` );
    }

    updateEmailTemplateDeliveryBy( countryCode: string, type: EmailType, isDeliveryEnabled: boolean ): Observable<boolean> {
        const updateDelivery: EmailTemplateDeliveryUpdate =
            new EmailTemplateDeliveryUpdate( countryCode, type, isDeliveryEnabled );
        return this.apiService.putDataAndExtractResult( '/v1/staff/email-template/delivery', updateDelivery );
    }
}