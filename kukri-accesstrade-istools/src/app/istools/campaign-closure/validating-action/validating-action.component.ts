import { Component } from '@angular/core';
import { CampaignClosure } from 'src/app/shared/models/campaign-closure/campaign-closure.model';

@Component({
  templateUrl: 'validating-action.component.html',
  styleUrls: ['./validating-action.component.css']
})
export class ValidatingActionComponent {
  dateRangePicker: any;
  note: string;
  campaignClosure: CampaignClosure;
}
