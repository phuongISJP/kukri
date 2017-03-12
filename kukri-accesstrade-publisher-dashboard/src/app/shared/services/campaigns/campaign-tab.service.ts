import { Injectable } from '@angular/core';
import { Subject }    from 'rxjs/Subject';

@Injectable()
export class CampaignTabService {
  private selectedCampaignSource = new Subject<{id: number, tab: string}>();
  selectedCampaign = this.selectedCampaignSource.asObservable();
  
  selectCampaign(id: number, tab: string) {
    this.selectedCampaignSource.next({id, tab});
  }
}