import {Component} from '@angular/core';
import {Link, LinkService} from '../../../shared';
import {NavigationExtras, Router} from '@angular/router';
import {HttpErrorResponse} from '@angular/common/http';
import {LinkAddComponent} from '../link-add/link-add.component';

@Component({
  templateUrl: '../link-add/link-add.component.html',
  styleUrls: ['../link.component.scss']
})
export class LinkEditComponent extends LinkAddComponent {

  constructor(protected linkService: LinkService,
              protected router: Router) {
      super(linkService, router);
  }

  ngOnInit() {
      // this.updateLinkForm();
  }

  // updateLinkForm() {
  //   const siteId = this.linkService.getCurrentSiteId();
  //   const link = new Link(this.creativeId, this.productLinkName, this.productLinkUrl);
  //   this.linkService.updateLink(siteId, link).subscribe(( response ) => {
  //         if ( response.data !== 0 ) {
  //           const navigationExtras: NavigationExtras = {state: {data: this.successfulMessage}};
  //           this.router.navigate(['/dashboard/links'], navigationExtras);
  //         } else {
  //           this.handleError(this.failedMessage);
  //         }
  //       },
  //       ( error: HttpErrorResponse ) => {
  //         this.handleError( `${JSON.stringify( error.error )}` );
  //       });
  // }
  //
  // handleError( errorMessage: string = '' ): void {
  //     this.errorMessage = errorMessage;
  // }
}
