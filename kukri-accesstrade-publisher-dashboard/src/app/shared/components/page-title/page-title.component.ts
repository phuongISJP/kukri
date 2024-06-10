import { AfterViewChecked, Component, OnInit } from "@angular/core";
import { PagesService } from "../../services/common/pages.service";

@Component( {
    selector: 'at-page-title',
    templateUrl: 'page-title.component.html',
    styleUrls: ['page-title.component.scss']
} )
export class PageTitleComponent implements OnInit {
    title: string;

    constructor(
        public pagesService: PagesService,
    ) {

    }

    ngOnInit() {
        this.pagesService.pageTitle$.subscribe( title => {
            this.title = title;
        } );
    }
}
