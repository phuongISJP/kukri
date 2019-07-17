import { EmailType } from '../../constants';

export class EmailTemplateDeliveryUpdate {

    public readonly countryCode: string;
    public readonly type: EmailType;
    public readonly deliveryEnabled: boolean;

    public constructor( countryCode: string, type: EmailType, deliveryEnabled: boolean ) {
        this.countryCode = countryCode;
        this.type = type;
        this.deliveryEnabled = deliveryEnabled;
    }
}