import { Component, OnInit } from '@angular/core';
import { CustomCreative, Item } from 'src/app/shared';

@Component({
  selector: 'app-custom-creative',
  templateUrl: './custom-creative.component.html',
  styleUrls: ['./custom-creative.component.css']
})
export class CustomCreativeComponent implements OnInit {
  isMultipleCustomCreative: boolean;
  newCustomCreative: CustomCreative = new CustomCreative();

  constructor() { }

  ngOnInit() {
    this.isMultipleCustomCreative = true;
  }
}
