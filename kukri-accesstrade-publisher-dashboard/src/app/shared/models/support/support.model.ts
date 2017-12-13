/**
 * Created by Gregory Chong on 2017/11/17.
 */
export class SupportInquiry{
    public inquiry: string;
    public message: string;
}

export class emailSendingStatus   {
    public isLoading: boolean = false;
    public isApplied: boolean = false;
    public isFailed: boolean = false;
}

export module defaultPopupSettings{
    export const confirmation: string = "OK";
    export const title: string = "Notifications";
}
