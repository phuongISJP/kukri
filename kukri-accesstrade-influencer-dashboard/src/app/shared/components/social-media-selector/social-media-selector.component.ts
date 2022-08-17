import { Component, Input, Output, EventEmitter, OnInit, ViewEncapsulation } from "@angular/core";
import { socialMediaType } from "../..";
import { Item, Site } from "../../models"
import { SiteService } from "../../services";

@Component({
    selector: "social-media-selector",
    templateUrl: 'social-media-selector.component.html',
    styleUrls: ['./social-media-selector.component.css']
})

export class SocialMediaSelectorComponent implements OnInit {
    siteId: string = '';
    sites: Map<string, Site[]> = new Map();
    selectedSite: Site;
    @Input() haveAllSelector: boolean = false;
    @Input() shouldShowOverlay: boolean = true;
    @Input() defaultSiteId: string;
    @Output() onItemChanged: EventEmitter<Site> = new EventEmitter<Site>();

    constructor(private siteService: SiteService) {
    }

    ngOnInit(): void {
        if (this.defaultSiteId) {
            this.siteId = this.defaultSiteId;
            this.selectedSite = new Site( 0, 'All' );
        } else {
            this.siteId = this.siteService.getCurrentSiteId();
        }
        this.siteService.listSites().subscribe(sites => {
            this.setSite(sites);
        });
    }

    setSite(sites: Site[]) {
        const sortedSites = sites.sort( ( site1, site2 ) => {
            return site1.socialMediaType.localeCompare( site2.socialMediaType ) ||
            site1.name.localeCompare( site2.name )
        });
        sortedSites.forEach((site: Site) =>{
            if ( site.id.toString() == this.siteId) {
                this.selectedSite = site;
            }
            if (this.sites.has( site.socialMediaType )) {
                this.sites.set( site.socialMediaType, this.sites.get( site.socialMediaType ).concat(site));
            } else {
                this.sites.set(site.socialMediaType, [site]);
            }
        });
        if (this.sites.has( socialMediaType.other )) {
            const otherSites = this.sites.get( socialMediaType.other );
            this.sites.delete( socialMediaType.other );
            this.sites.set( socialMediaType.other, otherSites );
        }
    }

    switchSite( site: Site ) {
        this.selectedSite = site;
        this.siteService.setCurrentSiteId( site.id );
        this.siteId = site.id.toString();
        this.onItemChanged.emit( site );
    }

    getOtherName(): string {
        if ( this.selectedSite ) {
            return this.selectedSite.name.split(' ').map(i => i.trim().charAt(0)).join('').toString().toUpperCase().slice(0, 3);
        }
        return '';
    }

    sortNull() {}

    clickAll() {
        this.selectedSite = new Site( 0, 'All' );
        this.onItemChanged.emit( this.selectedSite );
    }
}