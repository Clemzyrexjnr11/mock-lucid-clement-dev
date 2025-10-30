import { Component, Inject } from '@angular/core';
import {MatIconModule} from '@angular/material/icon'
import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarRef,
} from '@angular/material/snack-bar';

@Component({
  selector: 'app-snackbar',
  imports:[MatIconModule],
  template: `<div class="snack-content">
      <span>{{ data }}</span>
      <mat-icon (click)="snackbarRef.dismiss()">close</mat-icon>
  </div>`,
  styles:[
    `
    .snack-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        overflow: hidden;
        font-family: 'Cabin', sans-serif !important;
      }
    `
  ]
})
export class SnackBarComponent {
  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: string,
    public snackbarRef: MatSnackBarRef<SnackBarComponent>
  ) {}
}
