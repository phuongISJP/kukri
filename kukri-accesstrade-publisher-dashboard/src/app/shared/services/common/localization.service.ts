import { Injectable } from "@angular/core";
import { TranslateService } from "ng2-translate";
import { Item } from "../../models/common/item.model";
import { availableLanguages } from "../../constants/common";
import { Observable } from 'rxjs';

@Injectable()
export class LocalizationService {

  constructor(private translateService: TranslateService) {}
  
  /**
   * Load translation of multiple strings at once
   * @params {StringArray} array of string
   * @result translate all elements of StringArray
   * 
   */
  
  localizeMultiple(messages: string[]): void {
    for (let index in messages) {
      this.translateService.get(messages[index]).subscribe((localizedMessage: string) => {
        messages[index] = localizedMessage;
      });
    }
  }
  
  /**
   * Load translation of single string at once
   */
  localize(message: string): string {
    this.translateService.get(message).subscribe(
      (localizedMessage: string) => {
        message = localizedMessage;
      });
    return message;
  }
  
  /**
   * load translation of 1 string contains parameters
   * @param {localizationString} the key string in json file;
   * @param {parameters} is json type variable with key and value 
   */
  
  localizeWithParameters(localizationString: string, parameters = {}): Observable<string> {
        if ( Object.keys(parameters).length > 0 ) {
          return this.translateService.get(localizationString, parameters);
        } else {
          return this.translateService.get(localizationString);
        }
    }

  /**
   * Switch language to other language
   * @param{toLang} is the destination language
   */
  setLanguage(toLanguage: string): void {
    localStorage['locale'] = toLanguage;
    this.translateService.use(toLanguage);
  }
  
  /**
   * Get current language 
   * @return language name string
   */
  getCurrentLanguageName(): string {
    let currentLanguageCode: string;
    if (!localStorage['locale']) {
      currentLanguageCode = this.translateService.getDefaultLang();
    } else {
      currentLanguageCode = localStorage['locale'];
    }
    for(let language of availableLanguages){
      if (language.name === currentLanguageCode) {
        return language.value;
      }
    }    
  }

}
