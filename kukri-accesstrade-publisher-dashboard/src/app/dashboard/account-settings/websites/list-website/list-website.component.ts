import { Component } from '@angular/core';
import { websiteStatus } from "../../../../shared/constants";
import { Website } from "../../../../shared/models";
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'list-website.component.html'
})

export class ListWebsiteComponent { 
    websites: Website[];
    websiteStatus = websiteStatus;
    isLoading: boolean;
    isFailed: boolean;
    isDeletionFailed: boolean;
    isDeletionModalVisible = false;
    websiteToDelete: Website = new Website();
    
    constructor( private websiteService: WebsiteService ) { }
    
    ngOnInit() {
        this.isLoading = true;
        this.isFailed = false;
        this.isDeletionFailed = false;
        
        this.initWebsiteToDelete();
        this.websiteService.listWebsite().subscribe(
                (websites: Website[]) => {this.websites = websites; this.isLoading = false;},
                error => {this.isFailed = true; this.isLoading = false;}
        );
    }
    
    confirmDeletion(id: number) {
        for (let i:number = 0; i < this.websites.length; i++) {
            if (this.websites[i].id == id) {
                this.websiteToDelete = this.websites[i];
                break;
            }
        }
        
        this.isDeletionModalVisible = true;
    }
    
    cancelDeletion() {
        this.initWebsiteToDelete();
        this.isDeletionModalVisible = false;
    }
    
    processDeletion() {
        this.isDeletionModalVisible = false;
        this.isLoading = true;
        
        this.websiteService.deleteWebsite(this.websiteToDelete.id).subscribe(
                (isDeleted: boolean) => {
                    this.isLoading = true;
                    this.isFailed = false;
                    this.isDeletionFailed = false;
                    
                    for (let i: number = 0; i < this.websites.length; i++) {
                        if (this.websites[i].id == this.websiteToDelete.id) {
                            this.websites.splice(i, 1);
                            break;
                        }
                    }
                    
                    this.initWebsiteToDelete();
                    this.isLoading = false;
                },
                error => {this.isDeletionFailed = true; this.isLoading = false;}
        );
    }
    
    private initWebsiteToDelete(): void {
        this.websiteToDelete = new Website();
    }
}