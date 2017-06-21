/**
 * Created by n_ngo on 2017/06/09.
 */
export class PopupConfiguration{
    public title:string;
    public message: string;
    public actionConfirmationButtonName: string;
    public actionCancellationButtonName: string;
    public isActionConfirmationButtonLeft: boolean;

    constructor(){
        this.title = "";
        this.message = "";
        this.actionConfirmationButtonName = "";
        this.actionCancellationButtonName = "";
        this.isActionConfirmationButtonLeft = true;
    }
}
