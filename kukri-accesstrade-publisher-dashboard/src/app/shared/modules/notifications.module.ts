import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  PipesModule } from '../../shared/modules';

import { NotificationComponent } from '../components';

@NgModule( {
    imports: [CommonModule, PipesModule],
    declarations: [NotificationComponent],
    exports: [NotificationComponent]
})

export class NotificationsModule { }