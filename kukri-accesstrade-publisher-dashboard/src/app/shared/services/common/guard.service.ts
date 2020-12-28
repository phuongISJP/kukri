import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable()
export class GuardService implements CanActivate {
    constructor( private router: Router, private authService: AuthService ) { }

    /**
     * Check user auth and redirect unauthed user to sign in page.
     * @param {ActivatedRouteSnapshot} contains the information about a route at a particular moment.
     * @param {RouterStateSnapshot} the state of the router at a particular moment in time.
     * @return {boolean} Whether user is authed or not.
     */
    canActivate( route: ActivatedRouteSnapshot, state: RouterStateSnapshot ) {

        if ( !this.authService.isSignedIn() ) {
            this.router.navigate( ['/sign-in'], {
                queryParams: { redirectUrl: state.url }
            } );
            return false;
        }
        return true;
    }
}