export class EmailTemplateDeliveryUpdate {

    public readonly countryCode: string;
    public readonly type: number;
    public readonly deliveryEnabled: boolean;

    public constructor( countryCode: string, type: number, deliveryEnabled: boolean ) {
        this.countryCode = countryCode;
        this.type = type;
        this.deliveryEnabled = deliveryEnabled;
    }
}