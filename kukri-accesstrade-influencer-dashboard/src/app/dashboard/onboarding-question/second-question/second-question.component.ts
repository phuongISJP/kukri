import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-second-question',
  templateUrl: './second-question.component.html',
  styleUrls: ['./second-question.component.css']
})
export class SecondQuestionComponent implements OnInit {
  titlePage = 'Do you know "affiliate marketing"?';

  constructor() { }

  ngOnInit() {
  }

}
