import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-edit-account-question',
  templateUrl: './edit-account-question.component.html',
  styleUrls: ['./edit-account-question.component.css']
})
export class EditAccountQuestionComponent implements OnInit {
  submitButtonText = 'Update account';

  constructor() { }

  ngOnInit() {
  }

}
