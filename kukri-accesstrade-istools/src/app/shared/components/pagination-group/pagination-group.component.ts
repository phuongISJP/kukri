import {
    AfterViewChecked,
    ChangeDetectorRef,
    Component,
    EventEmitter,
    Input,
    OnChanges,
    Output,
    SimpleChanges
} from '@angular/core';
import { Observable } from 'rxjs';
import { showingItemsText } from '../../constants';
import { LocalizationService } from '../../services';

@Component( {
    selector: 'app-pagination-group',
    templateUrl: './pagination-group.component.html',
    styleUrls: ['./pagination-group.component.scss'],
} )
export class PaginationGroupComponent<T> implements OnChanges {
    @Input() currentPageData: T[] = [];
    @Input() fromItem = 0;
    @Input() toItem = 0;
    @Input() totalItems = 0;
    @Input() pageSize = 0;
    @Input() firstText = 'First';
    @Input() lastText = 'Last';
    @Input() emptyDataMessage = 'No data is available for these criteria at the moment.';
    @Input() isShowEmptyMessage = true;
    @Output() pageChanged: EventEmitter<any> = new EventEmitter<any>();
    data: T[] = [];

    constructor(
        private localizationService: LocalizationService,
    ) {
    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( changes.currentPageData && changes.currentPageData.currentValue ) {
            this.data = changes.currentPageData.currentValue;
        }
        if ( changes.fromItem && changes.fromItem.currentValue ) {
            this.fromItem = changes.fromItem.currentValue;
        }
        if ( changes.toItem && changes.toItem.currentValue ) {
            this.toItem = changes.toItem.currentValue;
        }
        if ( changes.totalItems && changes.totalItems.currentValue ) {
            this.totalItems = changes.totalItems.currentValue;
        }
    }

    showingItemsTextLocalization( fromItem: number, toItem: number, totalItems: number ): Observable<string> {
        const message: { [key: string]: string } = {};
        message[showingItemsText.fromItem] = fromItem.toString();
        message[showingItemsText.toItem] = toItem.toString();
        message[showingItemsText.totalItems] = totalItems.toString();
        return this.localizationService.localizeWithParameters( showingItemsText.showingItems, message );
    }

    onPageChanged( $event: any ) {
        this.pageChanged.emit( $event );
    }

}
