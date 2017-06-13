import {Injectable} from "@angular/core";
import {TranslateService} from "ng2-translate";
import {Item} from "../../models/common/item.model";
import {availableLanguages} from  "../../constants/common";
/**
 * Created by n_ngo on 2017/05/22.
 */

@Injectable()
export class LanguageSwitchService{

    availableLanguagesPublic = [];
    constructor(private translate: TranslateService){
        this.makeLangAvailableToArray();
    }
    makeLangAvailableToArray(){
        for (let key in availableLanguages) {
            if (availableLanguages.hasOwnProperty(key)) {
                this.availableLanguagesPublic.push(new Item(key,availableLanguages[key]));
            }
        }
    }
    setLanguage(toLang : string):void{
        localStorage['locale'] = toLang;
        this.translate.use(toLang);
    }
    getCurrentLanguageName():string {
        let currentLangCode:string;
        if (!localStorage['locale'])
        {
            currentLangCode = this.translate.getDefaultLang();
        }else{
            currentLangCode = localStorage['locale'];
        }
        return availableLanguages[currentLangCode];
    }
}