/**
 * Created by n_ngo on 2017/06/09.
 */
export class PopupConfiguration{
    public title:string;
    public message: string;
    public dataToShow: any;
    public successButtonName: string;
    public dangerButtonName: string;

    constructor(){
        this.title = "No Name";
        this.message = "Ok?";
        this.dataToShow = "";
        this.successButtonName = "Ok";
        this.dangerButtonName = "";
    }

}