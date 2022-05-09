import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-add-account-question',
  templateUrl: './add-account-question.component.html',
  styleUrls: ['./add-account-question.component.css']
})
export class AddAccountQuestionComponent implements OnInit {
  submitButtonText = 'Add account';

  constructor() { }

  ngOnInit() {
  }

}
