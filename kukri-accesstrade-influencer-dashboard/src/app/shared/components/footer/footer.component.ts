import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html'
})
export class FooterComponent {
    isActiveHome = false;
    isActiveReport = false;
    isActiveAccount = false;
    @Input() selectedPage = 'home';

    ngOnInit(): void {
        switch (this.selectedPage) {
            case 'report': {
                this.isActiveReport = true;
                break;
            }
            case 'bank': {
                this.isActiveAccount = true;
                break;
            }
            default: {
                this.isActiveHome = true;
                break;
            }
        }
    }
}
