import {
    EmailTemplateType
} from '../../constants';

export class EmailTemplateDeliveryUpdate {

    public readonly countryCode: string;
    public readonly emailTemplateType: EmailTemplateType;
    public readonly deliveryEnabled: boolean;

    public constructor( countryCode: string, emailTemplateType: EmailTemplateType, deliveryEnabled: boolean ) {
        this.countryCode = countryCode;
        this.emailTemplateType = emailTemplateType;
        this.deliveryEnabled = deliveryEnabled;
    }
}