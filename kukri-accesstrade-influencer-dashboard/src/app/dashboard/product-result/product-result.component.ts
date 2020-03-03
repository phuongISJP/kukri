import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-product-result',
  templateUrl: './product-result.component.html',
  styleUrls: ['./product-result.component.css'],
  animations: [fadeInOutAnimation],
  host: { '[@fadeInOutAnimation]': '' }
})
export class ProductResultComponent implements OnInit {

    sortItems: any[] = ['reward', 'price'];
    lowToHigh = 'text-danger ti-arrow-up-after';
    highToLow = 'text-danger ti-arrow-down-after';

    constructor( private location: Location ) { }

    ngOnInit() {
        this.sortItems.forEach( key => {
            this.sortItems[key] = 'text-secondary';
        } );
    }

    public back() {
        this.location.back();
    }

    sort( sortKey: string ) {
        if (this.sortItems[sortKey] == this.highToLow ) {
            this.sortItems[sortKey] = this.lowToHigh;
        } else {
            this.sortItems[sortKey] = this.highToLow;
        }
        this.sortItems.forEach( key => {
            if ( key != sortKey ) {
                this.sortItems[key] = 'text-secondary';
            }
        } );
    }
}
