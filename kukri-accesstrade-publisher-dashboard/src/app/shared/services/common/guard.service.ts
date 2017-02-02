import { Injectable } from '@angular/core';
import { Router, CanActivate } from '@angular/router';
import { localStorageName } from '../../constants';
import { AuthService } from './auth.service';

@Injectable()
export class GuardService implements CanActivate {
    constructor( private router: Router, private authService: AuthService ) { }

    canActivate() {

        if ( !this.authService.isSignedIn() ) {
            this.router.navigate( ['/sign-in'] );
            return false;
        }

        return true;
    }
}