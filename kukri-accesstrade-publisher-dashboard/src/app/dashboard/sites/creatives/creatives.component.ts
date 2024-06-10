import { Component, OnInit } from '@angular/core';
import { PagesService } from "../../../shared";

@Component({
  selector: 'app-creatives',
  templateUrl: './creatives.component.html',
  styleUrls: ['./creatives.component.css']
})
export class CreativesComponent implements OnInit {

  constructor(
      private pagesService: PagesService,
  ) { this.pagesService.pageTitle.next('Creatives'); }

  ngOnInit() {
  }

}
