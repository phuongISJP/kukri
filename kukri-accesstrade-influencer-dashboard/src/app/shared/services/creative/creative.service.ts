import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiParamSeparator, apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetails, Brand } from '../../models';

@Injectable({
  providedIn: 'root'
})
export class CreativeService {

  constructor(private apiService: ApiService) { }

  getCreativesAvailableForInfluencers(brand: string): Observable<any> {
    const parameters: string[] = [
      `brand=${brand}`
    ]
    return this.apiService.getData(`/v1/creatives/availableForInfluencers?${parameters.join(apiParamSeparator)}`);
  }
}
