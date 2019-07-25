import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { apiParamSeparator, EmailType } from '../../constants';
import { EmailTemplate, EmailTemplateDeliveryUpdate } from '../../models';
import { EmailTemplateContent } from "../../models/email-template/email-template-content.model";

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

    submitEmailTemplateBy( subject: string, body: string, countryCode: string, type: EmailType ): Observable<boolean> {
        const emailTemplateContent: EmailTemplateContent = new EmailTemplateContent( subject, body, countryCode, type );
        return this.apiService.putDataAndExtractResult( '/v1/staff/email-template/template', emailTemplateContent );
    }
}