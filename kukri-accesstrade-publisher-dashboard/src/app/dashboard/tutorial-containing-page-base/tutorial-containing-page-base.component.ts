import {
    googleChartsChartWidthForSmartPhone,
    isTutorialActivated,
    LocalStorageService,
    tutorialStep, tutorialStepName
} from "../../shared";
import { Component } from "@angular/core";
import {
    TutorialBaseComponent
} from "../../shared/components/tutorial/tutorial-base.component";

@Component({
    selector: "app-tutorial-containing-page-base",
    template: ``
})
export class TutorialContainingPageBaseComponent extends TutorialBaseComponent {
    switchTutorial = 0;
    tutorialStep = tutorialStep;

    constructor(protected localStorageService: LocalStorageService) {
        super(localStorageService);
    }

    goToStep( step: string, event: {} = {} ): void {
        this.doSwitchTutorial();
        this.setCurrentStep( step );
    }

    doSwitchTutorial(): void {
        this.switchTutorial++;
    }

    startApplyCampaignTutorial(): void {
        this.activateTutorial();
        if ( this.isSmartPhone() ) {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapMenuIcon] );
        } else {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapCampaigns] );
        }
    }
    
    startGetAffiliateLinkTutorial(): void {
        this.activateTutorial();
        if ( this.isSmartPhone() ) {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapMenuIcon] );
        } else {
            this.setCurrentStep( this.tutorialStep[this.tutorialStep.tapCampaigns] );
        }
    }

    isSmartPhone(): boolean {
        return window.innerWidth <= googleChartsChartWidthForSmartPhone;
    }

    endApplyCampaignTutorial(): void {
        if ( this.getCurrentStep() != this.tutorialStep[this.tutorialStep.tapCopy] && this.getCurrentStep() != this.tutorialStep[this.tutorialStep.tapApply] ) {
            this.endCampaignTutorial();
        }
    }
}
