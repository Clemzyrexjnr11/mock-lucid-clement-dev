import { Component, Inject, OnInit, } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-confirmation-dialog',
  imports: [],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss'
})
export class ConfirmationDialogComponent implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) public data:any, private dialogRef:MatDialogRef<ConfirmationDialogComponent>){}

  ngOnInit(){

  }

  confirm(){
    this.dialogRef.close('confirm');
  }
  cancel(){
    this.dialogRef.close('cancel');
  }
}
