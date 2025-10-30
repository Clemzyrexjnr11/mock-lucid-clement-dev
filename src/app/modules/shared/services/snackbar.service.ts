import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { SnackBarComponent } from "../ui-elements/snackbar/snackbar.component";

@Injectable({
    providedIn:'root'
})

export class snackBarService{
    constructor(private snackbar:MatSnackBar){}
  openSnackBar(message:string, panelClass:string){
   this.snackbar.openFromComponent(SnackBarComponent,{
      data:message,
      verticalPosition:'top',
      horizontalPosition:'center',
      duration:3000,
      panelClass:[panelClass]
   })
  }
}