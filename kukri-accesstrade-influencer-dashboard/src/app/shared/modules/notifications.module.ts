import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  PipesModule } from '../../shared/modules';
import { MatDialogModule } from '@angular/material/dialog';
import { NotificationComponent } from '../components';

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule ],
    declarations: [NotificationComponent],
    exports: [NotificationComponent]
})

export class NotificationsModule { }