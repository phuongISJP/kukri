import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PipesModule } from './pipes.module';
import { MatDialogModule } from '@angular/material/dialog';
import { NotificationDetailsModalComponent } from '../components';

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule],
    declarations: [NotificationDetailsModalComponent],
    exports: [NotificationDetailsModalComponent]
} )

export class NotificationDetailsModalModule {
}