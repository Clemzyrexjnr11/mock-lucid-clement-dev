import { Component, OnInit } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MenuItem } from '../../core/interfaces/ui-items';
import { NgFor, NgClass, NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { AvatarModule } from 'ngx-avatars';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { StringHelper } from '../../core/helpers/string-helpers';
import { AuthFacade } from '../../../store/auth/auth.facade';

@Component({
  selector: 'app-navigation',
  imports: [
    MatListModule,
    MatIconModule,
    MatDialogModule,
    NgFor,
    RouterLink,
    RouterLinkActive,
    AvatarModule,
    NgClass,
    NgIf,
  ],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent implements OnInit {
  menuItems: MenuItem[] = [
    {
      icon: 'icons/dashboard.svg',
      activeIcon: 'icons/dashboard-active.svg',
      name: 'Dashboard',
      route: 'dashboard',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/paper.svg',
      activeIcon: 'icons/paper-active.svg',
      name: 'Transfers',
      route: 'transfers',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/personal-card.svg',
      activeIcon: 'icons/personal-card-active.svg',
      name: 'Accounts',
      route: 'accounts',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/wallet-add.svg',
      activeIcon: 'icons/wallet-add-active.svg',
      name: 'Savings',
      route: 'savings',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/two-users.svg',
      activeIcon: 'icons/two-users-active.svg',
      name: 'Employee Payment',
      route: 'employee-payment',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/tick-square.svg',
      activeIcon: 'icons/tick-square-active.svg',
      name: 'Approvals',
      route: 'approvals',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/three-users.svg',
      activeIcon: 'icons/three-users-active.svg',
      name: 'Users & Role Manage...',
      route: 'users-and-roles-mgt',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/profile-nav-icon.svg',
      activeIcon: 'icons/profile-nav-icon-active.svg',
      name: 'Profile',
      route: 'profile',
      enabled: true,
      show: true,
    },
    {
      icon: 'icons/document.svg',
      activeIcon: 'icons/document-active.svg',
      name: 'Audit Trail',
      route: 'audit-trail',
      enabled: true,
      show: true,
    },
  ];

  currentIcon: { [key: string]: any } = {};
  userName = 'Clement eteka';
  constructor(
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer,
    private dialog: MatDialog,
    private authFacade: AuthFacade,
    private router: Router
  ) {
    this.menuItems.forEach((item) => {
      this.iconRegistry
        .addSvgIcon(
          item.route as string,
          this.sanitizer.bypassSecurityTrustResourceUrl(item.icon as string)
        )
        .addSvgIcon(
          `${item.route}-active` as string,
          this.sanitizer.bypassSecurityTrustResourceUrl(
            item.activeIcon as string
          )
        );
      this.currentIcon[item.route] = item.route;
    });

    this.iconRegistry.addSvgIcon(
      'logout',
      this.sanitizer.bypassSecurityTrustResourceUrl('icons/logout.svg')
    );
  }

  private updateIconForActiveRoutes() {
    this.menuItems.forEach((item) => {
      let isActive = this.router.url.includes(item.route);
      if (isActive) {
        this.currentIcon[item.route] = `${item.route}-active`;
      } else {
        this.currentIcon[item.route] = item.route;
      }
    });
  }

  ngOnInit() {
    this.updateIconForActiveRoutes();

    this.router.events.subscribe(()=> this.updateIconForActiveRoutes())
    
  }

  onHover(route: string, isHovering: boolean) {
    let item = this.menuItems.find(
      (item) => item.route === route && item.enabled
    );
    if (!item) {
      return;
    } else {
      let isActive = this.router.url.includes(item.route);

      if (isActive || isHovering) {
        this.currentIcon[item.route] = `${route}-active`;
      }else{
        this.currentIcon[item.route] = item.route
      }
    }
  }
  openLogOutConfirmationDialog() {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '300px',
      data: {
        title: 'Confirm Logout',
        message: 'Are you sure you want to logout?',
        confirmOption: 'Accept',
        cancelOption: 'Decline',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'confirm') {
        this.authFacade.autoLogout();
      }
    });
  }
  logout() {
    this.openLogOutConfirmationDialog();
  }

  get userFullName() {
    return StringHelper.toTitleCase(this.userName);
  }
}
