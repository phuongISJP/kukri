import { Injectable } from "@angular/core";
import { TranslateService } from "ng2-translate";
import { Item } from "../../models/common/item.model";
import { availableLanguages } from "../../constants/common";
import { Observable } from 'rxjs';

@Injectable()
export class LocalizationService {

  availableLanguagesPublic = [];
  constructor(private translate: TranslateService) {
    this.makeLangAvailableToArray();
  }
  
  /**
   * Load translation of multiple strings at once
   * @params {StringArray} array of string
   * @result translate all elements of StringArray
   * 
   */
  loadLocalization(StringArray: string[]): void {
    for (let index in StringArray) {
      this.translate.get(StringArray[index]).subscribe((res: string) => {
        StringArray[index] = res;
      });
    }
  }
  /**
   * Load translation of single string at once
   */
  loadLocalizationString(String: string): string {
    this.translate.get(String).subscribe(
      (res: string) => {
        String = res;
      });
    return String;
  }
  /**
   * load translation of 1 string contains parameters
   */
  loadLocalizationWithParam(localizationString: string, parameters = {}): Observable<string> {
        if (Object.keys(parameters).length > 0) {
          return this.translate.get(localizationString, parameters);
        }else {
          return this.translate.get(localizationString);
        }
    }
  
  makeLangAvailableToArray() {
    for (let key in availableLanguages) {
      if (availableLanguages.hasOwnProperty(key)) {
        this.availableLanguagesPublic.push(new Item(key, availableLanguages[key]));
      }
    }
  }
  
  setLanguage(toLang: string): void {
    localStorage['locale'] = toLang;
    this.translate.use(toLang);
  }
  
  getCurrentLanguageName(): string {
    let currentLangCode: string;
    if (!localStorage['locale']) {
      currentLangCode = this.translate.getDefaultLang();
    } else {
      currentLangCode = localStorage['locale'];
    }
    return availableLanguages[currentLangCode];
  }
  
}
