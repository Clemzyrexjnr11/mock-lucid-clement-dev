import { Component } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { Iprofilemenu } from '../../../core/interfaces/ui-items';
import { ProfileMenuComponent } from "../components/profile-menu/profile-menu.component";
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { AuthFacade } from '../../../../store/auth/auth.facade';
import { ChangePasswordComponent } from '../components/change-password/change-password.component';

@Component({
  selector: 'app-home',
  imports: [ProfileMenuComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
 profileMenu:Iprofilemenu[] = [
    {
      icon:'notification',
      name:'Notification',
      iconUrl:'icons/notification.svg',
      callbackfn:()=>{
        this.router.navigate(['app/profile/notifications']);
      }
    },
    {
      icon:'password',
      name:'Change Password',
      iconUrl:'icons/password.svg',
      callbackfn:()=>{
        this.changePassword()
      }
    },
    {
      icon:'support',
      name:'Support Information',
      iconUrl:'icons/info.svg',
      callbackfn:()=>{
        this.router.navigate(['app/profile/support']);

      }
    },
    {
      icon:'logout',
      name:'LogOut',
      iconUrl:'icons/logout.svg',
      callbackfn:()=>{
        this.logOut();
      }
    }
  ];
  pageTitlte!:string;
  destroy$:Subject<void> = new Subject();
 constructor(
 private iconRegistry:MatIconRegistry,
 private sanitizer:DomSanitizer,
 private router:Router,
 private route:ActivatedRoute,
 private dialog:MatDialog,
 private authFacade: AuthFacade

 ){
   this.profileMenu.forEach((item)=> {
    this.iconRegistry.addSvgIcon(item.icon , this.sanitizer.bypassSecurityTrustResourceUrl(item.iconUrl))
   });

 }
 ngOnInit(){}

 logOut(){
     const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
        width: '300px',
        data: {
          title: 'Confirm Logout',
          message: 'Are you sure you want to logout?',
          confirmOption: 'Accept',
          cancelOption: 'Decline',
        },
      });
  
      dialogRef.afterClosed().subscribe((res) => {
        if (res === 'confirm') {
          this.authFacade.autoLogout();
        }
      });
 }

 changePassword(){
  this.dialog.open(ChangePasswordComponent,{
    width:'400px',
    height:'80%',
  })
 }

 ngOnDestroy(): void {}
}
