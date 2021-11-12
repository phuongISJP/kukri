import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { MatDialogModule } from "@angular/material";
import { TranslateModule } from "@ngx-translate/core";
import { PipesModule } from "../../../shared/modules";
import { RewardPendingDetailsComponent } from "./reward-pending-details.component";

@NgModule( {
    imports: [CommonModule, PipesModule, MatDialogModule,TranslateModule.forRoot() ],
    declarations: [RewardPendingDetailsComponent],
    exports: [RewardPendingDetailsComponent]
})
export class RewardPendingDetailsModule { }