import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { apiParamSeparator, EmailType } from '../../constants';
import { EmailTemplate, EmailTemplateDeliveryUpdate, TestingEmailContent, TestingEmail } from '../../models';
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

    submitEmailTemplateBy( subject: string, body: string, countryCode: string, type: EmailType, format: string ): Observable<boolean> {
        const emailTemplateContent: EmailTemplateContent = new EmailTemplateContent( subject, body, countryCode, type, format );
        return this.apiService.putDataAndExtractResult( '/v1/staff/email-template/template', emailTemplateContent );
    }

    sendTestingEmail ( countryCode: string, type: EmailType ): Observable<TestingEmail> {
        const testingEmailContent: TestingEmailContent = new TestingEmailContent( countryCode, type );
        return this.apiService.postDataAndExtractData( '/v1/staff/email-test/send', testingEmailContent );
    }
}