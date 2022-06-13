import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { DateRangePickerService } from 'src/app/shared';

import { CampaignClosure } from 'src/app/shared/models/campaign-closure/campaign-closure.model';


@Component({
  templateUrl: 'validating-action.component.html',
  styleUrls: ['./validating-action.component.css']
})
export class ValidatingActionComponent {
  dateRangePicker: any;
  campaignClosure: CampaignClosure;

}
