import {Component} from "@angular/core";
import {MatDialogRef} from "@angular/material/dialog";
import mockHistoryData from "./mockHistoryData";

@Component({
    selector: "app-rank-history",
    templateUrl: "./rank-history.component.html",
    styleUrls: ["./rank-history.component.scss"],
})
export class RankHistoryComponent {

    data: any[] = mockHistoryData;
    constructor(
        private dialogRef: MatDialogRef<RankHistoryComponent>,
    ) {
    }

    close() {
        this.dialogRef.close(false);
    }
}