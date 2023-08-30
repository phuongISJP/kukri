/**
 * Created by n_ngo on 2017/06/09.
 */
export class PopupConfiguration {
    public title: string;
    public message: string;
    public actionConfirmationButtonName: string;
    public actionCancellationButtonName: string;
    public isActionConfirmationButtonLeft: boolean;
    public actionConfirmationButtonClass: string;
    public messageWithInnerHtml: string;
    public leftButtonStyle: string;
    public itemIndex: number;
    constructor() {
        this.title = "";
        this.message = "";
        this.messageWithInnerHtml = "";
        this.actionConfirmationButtonName = "";
        this.actionCancellationButtonName = "";
        this.isActionConfirmationButtonLeft = true;
        this.actionConfirmationButtonClass = '';
        this.leftButtonStyle = 'btn-success';
        this.itemIndex = -1;
    }
}
