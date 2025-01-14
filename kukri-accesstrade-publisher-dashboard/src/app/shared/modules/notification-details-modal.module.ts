import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PipesModule } from './pipes.module';
import { MatDialogModule } from '@angular/material/dialog';
import { NotificationDetailsModalComponent } from '../components';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule, TranslateModule, RouterModule, MatTabsModule],
    declarations: [NotificationDetailsModalComponent],
    exports: [NotificationDetailsModalComponent],
} )

export class NotificationDetailsModalModule {
}
