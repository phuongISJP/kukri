import { LoaderModule } from '../../modules/loader.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DecisionTreeService } from '../../services/common/decision-tree.service';

import { DecisionTreeComponent } from './decision-tree.component';

@NgModule( {
    imports: [
        CommonModule,
        LoaderModule
    ],
    declarations: [
        DecisionTreeComponent
    ],
    providers: [ DecisionTreeService ],
    exports: [ DecisionTreeComponent ]
} )
export class DecisionTreeModule {}