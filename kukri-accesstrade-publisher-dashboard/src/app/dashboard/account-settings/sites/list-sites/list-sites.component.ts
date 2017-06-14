import { Component } from '@angular/core';
import { siteStatus } from "../../../../shared/constants";
import { Site, PopupConfiguration } from "../../../../shared/models";
import { SiteService } from '../../../../shared/services';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'list-sites.component.html'
})

export class ListSiteComponent { 
    sites: Site[];
    siteStatus = siteStatus;
    isLoading: boolean;
    isFailed: boolean;
    isDeletionFailed: boolean;
    isVisible = false;
    siteToDelete: Site = new Site();
    popupConfiguration = new PopupConfiguration();

    constructor( private siteService: SiteService, private translate: TranslateService ) { }
    
    ngOnInit() {
        this.isLoading = true;
        this.isFailed = false;
        this.isDeletionFailed = false;
        
        this.initSiteToDelete();
        this.siteService.listSites().subscribe(
                (sites: Site[]) => {this.sites = sites; this.isLoading = false;},
                error => {this.isFailed = true; this.isLoading = false;}
        );
    }

    setPopupConfiguration(){
        this.popupConfiguration.title = "Confirmation";
        this.popupConfiguration.message = "Delete site";
        this.popupConfiguration.dataToShow = this.siteToDelete.name;
        this.popupConfiguration.dangerButtonName = "Delete";
        this.popupConfiguration.successButtonName = "Cancel";
    }

    confirmDeletion(id: number) {
        for (let i:number = 0; i < this.sites.length; i++) {
            if (this.sites[i].id == id) {
                this.siteToDelete = this.sites[i];
                break;
            }
        }
        this.isVisible = true;
        this.setPopupConfiguration();
    }

    confirmPopup(decided: boolean){
        let cancelValue: boolean = true;
        this.isVisible = false;
        if(cancelValue == decided){
            this.cancelDeletion();
        }else{
            this.processDeletion();
        }

    }

    cancelDeletion() {
        this.initSiteToDelete();
    }
    
    processDeletion() {
        this.isLoading = true;
        
        this.siteService.deleteSite(this.siteToDelete.id).subscribe(
                (isDeleted: boolean) => {
                    this.isLoading = true;
                    this.isFailed = false;
                    this.isDeletionFailed = false;
                    
                    for (let i: number = 0; i < this.sites.length; i++) {
                        if (this.sites[i].id == this.siteToDelete.id) {
                            this.sites.splice(i, 1);
                            break;
                        }
                    }
                    
                    this.initSiteToDelete();
                    this.isLoading = false;
                },
                error => {this.isDeletionFailed = true; this.isLoading = false;}
        );
    }
    
    private initSiteToDelete(): void {
        this.siteToDelete = new Site();
    }
}