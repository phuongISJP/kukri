import { NgModule } from '@angular/core';
import { AddClicksForCampaignComponent } from './add-clicks-for-campaign.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertModule } from '../../shared/modules/alert.module';
import { DragDropFileUploadDirectiveModule } from '../../shared/modules/drag-drop-directive.module';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@NgModule({
    declarations: [AddClicksForCampaignComponent],
    imports: [
        CommonModule,
        MatProgressBarModule,
        FormsModule,
        MatIconModule,
        AlertModule,
        DragDropFileUploadDirectiveModule,
    ],
    exports: [AddClicksForCampaignComponent]
})
export class AddClicksForCampaignModule { }
