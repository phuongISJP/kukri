/**
 * Created by n_ngo on 2017/05/10.
 */
import {TranslateService} from 'ng2-translate';
import {Injectable} from "@angular/core";

@Injectable()
export class LoadTranslateService {

    constructor(private translate: TranslateService) {
    }

    loadTranslate(StringArray: string[]): string[] {
        for (let index in StringArray) {
            this.translate.get(StringArray[index]).subscribe((res: string) => {
             StringArray[index] = res;
             });
        }
        return StringArray;
    }
    loadTranslateString(String:string):string {
        this.translate.get(String).subscribe(
            (res: string) => {
                String = res;
            });
        return String;
    }
    loadTranslateID(string:string):string{

        return "";
    }
}