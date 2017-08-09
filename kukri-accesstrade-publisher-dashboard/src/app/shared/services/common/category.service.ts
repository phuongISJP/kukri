import { Injectable } from "@angular/core";
import { siteCategoriesPath } from "../../constants/";
import { Observable } from "rxjs/Observable";
import { ApiService } from "./api.service";

/**
 * Created by n_ngo on 2017/07/31.
 */
@Injectable()
export class CategoryService{
	siteCategoriesPath = siteCategoriesPath;
	constructor(private apiService: ApiService){}
	/**
	 * Get site categories from Gurkha API
	 * @returns {Observable<any>}
	 */
	getCategories(): Observable<any> {
		return this.apiService.getData( siteCategoriesPath );
	}
}
