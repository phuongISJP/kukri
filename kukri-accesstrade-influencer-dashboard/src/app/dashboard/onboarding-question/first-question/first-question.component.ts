import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-first-question',
  templateUrl: './first-question.component.html',
  styleUrls: ['./first-question.component.css']
})
export class FirstQuestionComponent implements OnInit {
  titlePage = 'Can we know more about your social media account?';

  constructor() { }

  ngOnInit() {
  }

}
