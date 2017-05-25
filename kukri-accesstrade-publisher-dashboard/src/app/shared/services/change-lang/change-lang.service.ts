import {Injectable} from "@angular/core";
import {TranslateService} from "ng2-translate";
/**
 * Created by n_ngo on 2017/05/22.
 */

@Injectable()
export class ChangeLang{
    langAvailable = {"ja":"日本語", "vn":"Tiếng Việt", "th":"Thailand", "id":"Indonesia", "en":"English"};
    constructor(private translate: TranslateService){}
    setLang(toLang : string):void{
        localStorage['locale'] = toLang;
        this.translate.use(toLang);
    }
    getCurrentLanguage():string {
        let currentLangCode:string;
        if (!localStorage['locale'])
        {
            currentLangCode = this.translate.getDefaultLang();
        }else{
            currentLangCode = localStorage['locale'];
        }

        let currentLangName:string;
        switch (currentLangCode){
            case "ja":
                currentLangName = this.langAvailable.ja;
                break;
            case "vn":
                currentLangName = this.langAvailable.vn;
                break;
            case "th":
                currentLangName = this.langAvailable.th;
                break;
            case "id":
                currentLangName = this.langAvailable.id;
                break;
            default:
                currentLangName = this.langAvailable.en;
                break;

        }
        return currentLangName;
    }
}