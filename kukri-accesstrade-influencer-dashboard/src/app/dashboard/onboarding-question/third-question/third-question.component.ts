import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-third-question',
  templateUrl: './third-question.component.html',
  styleUrls: ['./third-question.component.css']
})
export class ThirdQuestionComponent implements OnInit {
  titlePage = 'How can we contact you?';

  constructor() { }

  ngOnInit() {
  }

}
