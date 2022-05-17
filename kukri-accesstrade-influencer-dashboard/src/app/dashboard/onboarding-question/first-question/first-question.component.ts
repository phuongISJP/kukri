import { Component, OnInit } from '@angular/core';
import { OnboardingQuestionProgresses } from 'src/app/shared/constants/onboarding-question-progress';

@Component({
  selector: 'app-first-question',
  templateUrl: './first-question.component.html',
  styleUrls: ['./first-question.component.css']
})
export class FirstQuestionComponent implements OnInit {
  titlePage = OnboardingQuestionProgresses.QUESTION_1_TITLE;

  constructor() { }

  ngOnInit() {
  }

}
