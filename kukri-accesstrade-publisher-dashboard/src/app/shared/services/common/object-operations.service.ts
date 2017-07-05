/**
 * Created by n_ngo on 2017/07/05.
 */
import {Injectable} from "@angular/core";

@Injectable()
export class ObjectOperationsService{
    clone(originalObject: Object): Object {
        let cloneObj = {};
        for (let attribute in originalObject) {
            if (originalObject[attribute] instanceof Object) {
                cloneObj[attribute] = this.clone(originalObject[attribute]);
            } else {
                cloneObj[attribute] = originalObject[attribute];
            }
        }
        return cloneObj;
    }

}
