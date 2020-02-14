import { Component, OnInit } from '@angular/core';
import { slideInOutAnimation } from '../../shared/animations/index';
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
//make slide in/out animation available to this component
  animations: [slideInOutAnimation],

  // attach the slide in/out animation to the host (root) element of this component
  host: { '[@slideInOutAnimation]': '' }
})
export class ProductComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
