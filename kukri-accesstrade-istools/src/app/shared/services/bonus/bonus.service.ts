import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { ApiService } from "../common";

@Injectable()
export class BonusService {
  constructor(private apiService: ApiService, private http: HttpClient) {}

  getBonusSettingData(conditions : any): Observable<any> {
    return this.http.get('assets/mock-data/mockBonusSettingData.json').pipe(
        map( response => response),
        catchError(err => err)
    )
  }

  getBonusSettingDetails(campaignId : number): Observable<any> {
    return this.http.get('assets/mock-data/mockBonusSettingDetails.json').pipe(
        map( response => response),
        catchError(err => err)
    )
  }

  getSiteIds(): Observable<any> {
    return this.http.get('assets/mock-data/siteIds.json').pipe(
        map( response => response),
        catchError(err => err)
    )
  }
}
