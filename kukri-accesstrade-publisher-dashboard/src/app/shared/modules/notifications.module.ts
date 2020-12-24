import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificationComponent } from '../components';

@NgModule( {
    imports: [CommonModule],
    declarations: [NotificationComponent],
    exports: [NotificationComponent]
})

export class NotificationsModule { }