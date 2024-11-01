import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { showingItemsText } from '../../constants';
import { LocalizationService } from '../../services';

@Component({
    selector: 'app-pagination-group',
    templateUrl: './pagination-group.component.html',
    styleUrls: ['./pagination-group.component.scss'],
})
export class PaginationGroupComponent {
    @Input() currentPageData: any[] = [];
    @Input() fromItem = 0;
    @Input() toItem = 0;
    @Input() totalItems = 0;
    @Input() pageSize = 0;
    @Input() firstText = 'First';
    @Input() lastText = 'Last';
    @Input() emptyDataMessage = 'No data is available for these criteria at the moment.';
    @Output() pageChanged: EventEmitter<any> = new EventEmitter<any>();

    constructor(
        private localizationService: LocalizationService
    ) {
    }

    showingItemsTextLocalization(fromItem: number, toItem: number, totalItems: number): Observable<string> {
        const message: { [key: string]: string } = {};
        message[showingItemsText.fromItem] = fromItem.toString();
        message[showingItemsText.toItem] = toItem.toString();
        message[showingItemsText.totalItems] = totalItems.toString();
        return this.localizationService.localizeWithParameters(showingItemsText.showingItems, message);
    }

    onPageChanged($event: any) {
        this.pageChanged.emit($event);
    }

}
