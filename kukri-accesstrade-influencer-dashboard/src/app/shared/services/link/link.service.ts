import { Injectable } from '@angular/core';
import {ApiService} from '../common';
import {BehaviorSubject, Observable} from 'rxjs';
import {Link, LinkCreationRequest} from '../../models';
import {localStorageName} from '../../constants';

@Injectable()
export class LinkService {

  // private link$ = new BehaviorSubject<any>({});
  private message$ = new BehaviorSubject<any>({});
  // selectedLink$ = this.link$.asObservable();
  successMessage$ = this.message$.asObservable();

  constructor( private apiService: ApiService ) { }

  listLinks( siteId: string ): Observable<Link[]> {
    return this.apiService.getData( `/v1/publishers/me/influencer/${siteId}/creatives/custom-links` );
  }

  getCurrentSiteId(): string {
    return localStorage.getItem( localStorageName.currentSiteId );
  }

  addLink( siteId: string, request: LinkCreationRequest ): Observable<any> {
    return this.apiService.postDataAndExtractData(`/v1/publishers/me/influencer/${siteId}/creatives/custom`, request);
  }

  updateLink( siteId: string, request: Link ): Observable<any> {
    return this.apiService.putDataAndExtractData(`/v1/publishers/me/influencer/${siteId}/creatives/custom`, request);
  }

  getLinkDetails( creativeId: number ): Observable<Link> {
    return this.apiService.getData(`/v1/publishers/me/creatives/${creativeId}`);
  }

  // setLink(link: Link) {
  //   this.link$.next(link);
  // }

  setMessage(message: string) {
    this.message$.next(message);
  }
}
