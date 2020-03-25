import { DOCUMENT } from '@angular/common';
import { Component, HostListener, Inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from '../../../shared/models';
import { BankAccountService } from '../../../shared/services';
import { BankAccount } from '../../../shared/models';
declare var $: any;

@Component( {
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    providers: [BankAccountService]
})
export class HeaderComponent {

    @Input() customClass = '';
    @Input() selectedPage = 'Home';

    menus: MenuItem[] = [
        new MenuItem( 'Home', 'ti-home', '/dashboard', false ),
        new MenuItem( 'Search', 'ti-search', '/dashboard/product-search', false ),
        new MenuItem( 'Report', 'ti-bar-chart', '/dashboard/reports', false ),
        new MenuItem( 'Account', 'ti-user', '/dashboard/bank-account', false )
    ];
    constructor( @Inject( DOCUMENT ) private document: Document,
                private router: Router,
                private bankAccountService: BankAccountService) {
    }
    
    ngOnInit() {
        this.bankAccountService.getBankAccount().subscribe( (res: BankAccount) => {
            const isBankAccountFullFilled = !!(res.bankName && res.branchName && res.accountType && res.accountHolderName &&res.accountNumber);
            this.menus.forEach(menu => {
                if (menu.name == 'Account') {
                    menu.badge = !isBankAccountFullFilled;
                }
            });
        } );
    }
    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }

    @HostListener( 'window:scroll', [] )
    onWindowScroll() {
        const pageYOffset = window.pageYOffset && this.document.documentElement.scrollTop && this.document.body.scrollTop && 0;
        if ( pageYOffset >= 100 ) {
            this.document.getElementById( 'sticky' ).classList.add( 'fixed' );
        } else {
            this.document.getElementById( 'sticky' ).classList.remove( 'fixed' );
        }
    }
}
