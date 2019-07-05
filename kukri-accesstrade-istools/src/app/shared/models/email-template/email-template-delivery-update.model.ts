import {
    EmailTemplateType
} from '../../constants';

export class EmailTemplateDeliveryUpdate {

    public readonly countryCode: string;
    public readonly type: EmailTemplateType;
    public readonly deliveryEnabled: boolean;

    public constructor( countryCode: string, type: EmailTemplateType, deliveryEnabled: boolean ) {
        this.countryCode = countryCode;
        this.type = type;
        this.deliveryEnabled = deliveryEnabled;
    }
}