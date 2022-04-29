import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { BaseComponent } from '../../../shared/components/base.component';
import { OnboardingQuestionProgresses } from '../../../shared/constants';
import { PublisherAccountService } from '../../../shared/services';
import { forkJoin } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-third-question',
  templateUrl: './third-question.component.html',
  styleUrls: ['./third-question.component.css']
})
export class ThirdQuestionComponent extends BaseComponent implements OnInit {
  titlePage = OnboardingQuestionProgresses.QUESTION_3_TITLE;
  isLoading: boolean;
  thirdQuestionForm: FormGroup;
  message: string;
  messageClass: string;

  constructor(private router: Router, private formBuilder: FormBuilder, private publisherAccountService: PublisherAccountService) {
    super();
    this.createThirdQuestionForm();
   }

  ngOnInit() {
  }

  createThirdQuestionForm(): void {
    this.thirdQuestionForm = this.formBuilder.group({
      firstName: ['', Validators.compose([
        Validators.required
      ])],
      lastName: ['', Validators.compose([
        Validators.required
      ])],
      phoneNumber: ['', Validators.compose([
        Validators.required
      ])]
    });
  }

  getAccountInfo(): any {
    return {
        firstName: this.thirdQuestionForm.get('firstName').value,
        lastName: this.thirdQuestionForm.get('lastName').value,
        phoneNumber: this.thirdQuestionForm.get('phoneNumber').value
      };
  }

  update(): void {
    this.showLoader();
    const accountInfo = this.getAccountInfo();
    forkJoin([this.publisherAccountService.updateAccountInformation( accountInfo ),
      this.publisherAccountService.updateQuestionProcess( OnboardingQuestionProgresses.FINISH )]).subscribe(([accountRes, QuestionRes]) => {
        if (accountRes && QuestionRes == true) {
          this.router.navigate(['/dashboard']);
          this.hideLoader();
        }
      },
      error => {
        this.messageClass = 'alert-danger';
        this.message = 'Somethings went wrong.';
        this.hideLoader();
      });
  }
}
