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
   * @param {localizationString} the key string in json file;
   * @param {parameters} is json type variable with key and value 
   */
  loadLocalizationWithParameters(localizationString: string, parameters = {}): Observable<string> {
        if (Object.keys(parameters).length > 0) {
          return this.translate.get(localizationString, parameters);
        }else {
          return this.translate.get(localizationString);
        }
    }
  /**
   * make AvailableLanguage from json type to array[Item]
   */
  private makeLangAvailableToArray(): void {
    for (let key in availableLanguages) {
      if (availableLanguages.hasOwnProperty(key)) {
        this.availableLanguagesPublic.push(new Item(key, availableLanguages[key]));
      }
    }
  }
  /**
   * Switch language to other language
   * @param{toLang} is the destination language
   */
  setLanguage(toLang: string): void {
    localStorage['locale'] = toLang;
    this.translate.use(toLang);
  }
  /**
   * Get current language 
   * @return language name string
   */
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
