import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {StepStatus} from '../../constants';

@Component({
    selector: 'sequence-step',
    templateUrl: 'sequence-step.component.html',
    styleUrls: ['./sequence-step.component.scss']
})
export class SequenceStepComponent implements OnInit {
    @Input() step: number;
    @Input() status: number = StepStatus.TODO;
    @Input() stepTitle: string;
    @Input() isLasted: boolean = false;
    @Input() buttonText: string;
    @Output() onButtonClick: EventEmitter<any> = new EventEmitter<any>();
    protected readonly stepStatus = StepStatus;

    constructor() {
    }

    ngOnInit(): void {
    }

    click() {
        this.onButtonClick.emit();
    }
}
