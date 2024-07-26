import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-collapsible-group',
  templateUrl: './collapsible-group.component.html',
  styleUrls: ['./collapsible-group.component.scss']
})
export class CollapsibleGroupComponent {
  @Input() isExpanded = false;
  @Input() title = '';

  @Output() toggle = new EventEmitter<boolean>();

  onToggle() {
    this.isExpanded = !this.isExpanded;
    this.toggle.emit(this.isExpanded);
  }

}
