import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TutorialOverlayComponent } from "../components";

@NgModule( {
    imports: [CommonModule],
    declarations: [TutorialOverlayComponent],
    exports: [TutorialOverlayComponent]
} )

export class TutorialOverlayModule {
}