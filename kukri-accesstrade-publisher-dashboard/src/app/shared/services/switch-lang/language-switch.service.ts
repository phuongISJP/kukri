import {Injectable} from "@angular/core";
import {TranslateService} from "ng2-translate";
import {Item} from "../../models/common/item.model";
/**
 * Created by n_ngo on 2017/05/22.
 */

@Injectable()
export class LanguageSwitchService{
    availableLanguagesInit = {"en":"English", "ja":"日本語", "vn":"Tiếng Việt", "th":"Thailand", "id":"Bahasa"};
    availableLanguagesPublic = [];
    constructor(private translate: TranslateService){
        this.makeLangAvailableToArray();
    }
    makeLangAvailableToArray(){
        for (let key in this.availableLanguagesInit) {
            if (this.availableLanguagesInit.hasOwnProperty(key)) {
                this.availableLanguagesPublic.push(new Item(key,this.availableLanguagesInit[key]));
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
                currentLangName = this.availableLanguagesInit.ja;
                break;
            case "vn":
                currentLangName = this.availableLanguagesInit.vn;
                break;
            case "th":
                currentLangName = this.availableLanguagesInit.th;
                break;
            case "id":
                currentLangName = this.availableLanguagesInit.id;
                break;
            default:
                currentLangName = this.availableLanguagesInit.en;
                break;

        }
        return currentLangName;
    }
}