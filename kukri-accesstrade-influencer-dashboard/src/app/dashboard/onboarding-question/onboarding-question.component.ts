import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-onboarding-question',
  templateUrl: './onboarding-question.component.html',
  styleUrls: ['./onboarding-question.component.css']
})
export class OnboardingQuestionComponent implements OnInit {
  private componentRef;

  constructor() {
  }

  ngOnInit() {
  }

  private get titlePage() {
    return this.componentRef && this.componentRef.titlePage;
  }

  onActivate(componentRef) {
    this.componentRef = componentRef;
  }
}
