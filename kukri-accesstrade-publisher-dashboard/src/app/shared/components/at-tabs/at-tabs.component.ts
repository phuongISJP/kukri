import {Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {AccountSettingsTabs, AccountTabName, AccountTabPath, PropertyTabPaths} from '../../constants';
import {ItemTab} from '../../models';
import {ActivatedRoute, Router} from "@angular/router";

@Component({
    selector: 'at-tabs',
    templateUrl: 'at-tabs.component.html',
    styleUrls: ['at-tabs.component.scss']
})

export class  AtTabsComponent implements OnInit {
    @ViewChild('tabContainer', {static: false}) tabContainer: ElementRef;
    @Input() itemTabs: ItemTab[];
    @Output() handleNavigate: EventEmitter<any> = new EventEmitter<any>();

    protected readonly accountSettingsTabs = AccountSettingsTabs;
    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute
    ) {
    }
    ngOnInit(): void {
    }

    navigateTo(event: any, tab: ItemTab) {
        const tabElement = (event.target as Element).closest('li');
        if (tabElement) {
            if (tabElement.offsetLeft < this.tabContainer.nativeElement.scrollLeft) {
                this.tabContainer.nativeElement.scrollLeft = tabElement.offsetLeft - 50;
            }

            const tabRight = tabElement.offsetLeft + tabElement.offsetWidth;
            const containerVisibleRight = this.tabContainer.nativeElement.scrollLeft + this.tabContainer.nativeElement.offsetWidth;
            if (tabRight > containerVisibleRight) {
                this.tabContainer.nativeElement.scrollLeft = tabRight - this.tabContainer.nativeElement.offsetWidth + 50;
            }
        }
        this.handleNavigate.emit(tab);
    }
}
