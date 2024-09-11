import { AfterViewInit, ChangeDetectionStrategy, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';

import { Subscription } from 'rxjs/Subscription';

import { Item } from '../../models';
import { DeviceService } from '../../services';

@Component({
  selector: 'app-item-tags',
  templateUrl: './item-tags.component.html',
  styleUrls: [ './item-tags.component.scss' ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemTagsComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() items: Item[] = [];
  @Input() searchedKeyword = '';
  @Output() removeItem = new EventEmitter<Item>();

  isMobile = false;
  private isMobileSubscription: Subscription;

  constructor(private readonly deviceService: DeviceService) {
  }

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
      this.isMobile = isMobile;
    });
  }

  ngOnDestroy() {
    if (this.isMobileSubscription) {
      this.isMobileSubscription.unsubscribe();
    }
  }

  onRemoveItem(item: Item) {
    this.removeItem.emit(item);
  }
}
