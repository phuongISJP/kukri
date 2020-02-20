import { slideInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';
import { Location } from '@angular/common';
@Component( {
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' 
        }
    }
})
export class SearchComponent implements OnInit {
    
    keysearch: string;
    public constructor( private route: ActivatedRoute, private location: Location, private router: Router  ) {
    }
    
    ngOnInit() {
    }
    public back() {
        this.location.back();
    }
    onChange( event: any ) {
        this.keysearch = event.target.value;
        
    }
    onSubmit() {
        if ( this.keysearch.trim() ) {
            this.router.navigate( ['/dashboard'], { queryParams: { name: this.keysearch } });
        }
    }
}
