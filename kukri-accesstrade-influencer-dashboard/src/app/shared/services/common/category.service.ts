import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "./api.service";

/**
 * Created by Nam on 2022/04/15.
 */
@Injectable()
export class CategoryService{
	constructor(private apiService: ApiService){}

	/**
	 * Get site categories from Gurkha API
	 * @returns {Observable<any>}
	 */
	getCategories(): Observable<any> {
		return this.apiService.getData( '/v1/categories' );
	}
}
