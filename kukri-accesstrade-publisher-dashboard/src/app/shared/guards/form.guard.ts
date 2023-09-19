/**
 * * Title: FormGuard
 * * Description: FormGuard is a guard that can be used to prevent the user from navigating away from a page with unsaved changes.
 * * Created by: Tan Nguyen
 * * Version: 1.0
 * * Usage: Can refer to update-bank-account.component.ts & bank-account.routes.ts
 */
import {Injectable} from '@angular/core';
import { CanDeactivate, NavigationEnd, Router} from '@angular/router';
import {filter} from "rxjs/operators";

export interface CanComponentDeactivate {
    canDeactivate: () => boolean;
}

@Injectable({
    providedIn: 'root',
})
export class FormGuard implements CanDeactivate<CanComponentDeactivate> {
    private targetUrl: string | null;

    constructor(private router: Router) {
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe((event) => {
                this.targetUrl = event['url'];
            });
    }
    canDeactivate(
        component: CanComponentDeactivate
    ): boolean {
        return component.canDeactivate();
    }

    reDirectToTargetUrl() {
        console.log(this.targetUrl)
        this.router.navigateByUrl(this.targetUrl);
    }
}
