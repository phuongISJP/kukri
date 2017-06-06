import {Injectable} from "@angular/core";
import {TranslateService} from "ng2-translate";
import {Item} from "../../models/common/item.model";
/**
 * Created by n_ngo on 2017/05/22.
 */

@Injectable()
export class LanguageSwitchService{
    langAvailables = {"ja":"日本語", "vn":"Tiếng Việt", "th":"Thailand", "id":"Bahasa", "en":"English"};
    langAvailable = [];
    constructor(private translate: TranslateService){
        this.makeLangAvailableToArray();
    }
    makeLangAvailableToArray(){
        for (let key in this.langAvailables) {
            if (this.langAvailables.hasOwnProperty(key)) {
                this.langAvailable.push(new Item(key,this.langAvailables[key]));
            }
        }
    }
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
                currentLangName = this.langAvailables.ja;
                break;
            case "vn":
                currentLangName = this.langAvailables.vn;
                break;
            case "th":
                currentLangName = this.langAvailables.th;
                break;
            case "id":
                currentLangName = this.langAvailables.id;
                break;
            default:
                currentLangName = this.langAvailables.en;
                break;

        }
        return currentLangName;
    }
}