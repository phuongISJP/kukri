import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PipesModule} from '../../shared/modules';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {NotificationComponent} from '../components';
import {NotificationService} from '../services';
import {NgbCarouselModule} from '@ng-bootstrap/ng-bootstrap';

@NgModule({
    imports: [CommonModule, PipesModule, MatDialogModule, NgbCarouselModule],
    providers: [
        NotificationService,
        {provide: MatDialogRef, useValue: {}},
        {provide: MAT_DIALOG_DATA, useValue: {}},
    ],
    declarations: [NotificationComponent],
    exports: [NotificationComponent],
    entryComponents: [NotificationComponent]
})

export class NotificationsModule {
}
