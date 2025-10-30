import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { DomSanitizer, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { NgFor, NgIf } from '@angular/common';
import { CustomSearchInputComponent } from '../custom-input/custom-search-input/custom-search-input.component';
import { AvatarModule } from 'ngx-avatars';
import { StringHelper } from '../../../core/helpers/string-helpers';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { AuthFacade } from '../../../../store/auth/auth.facade';
import { routeMeta } from '../../../core/interfaces/route-meta';
import { SearchService } from '../../services/search.service';
@Component({
  selector: 'app-header',
  imports: [
    MatToolbarModule,
    NgIf,
    NgFor,
    MatIconModule,
    CustomSearchInputComponent,
    AvatarModule,
    MatDialogModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  pageTitle: string = '';
  sub?: Subscription;
  @Input() mode!: string;
  @Input() opened!: boolean;
  @Output() toggleSidenav = new EventEmitter<void>();
  userName = 'Clement Eteka';
  searchResults!:routeMeta[]
  constructor(
    private title: Title,
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
    private iconRegistry: MatIconRegistry,
    private dialog: MatDialog,
    private authFacade: AuthFacade,
    private searchService:SearchService
  ) {
    this.iconRegistry.addSvgIcon(
      'logout',
      this.sanitizer.bypassSecurityTrustResourceUrl('icons/logout.svg')
    );
  }
  setPageTitle() {
    this.sub = this.route.firstChild?.data.subscribe((res) => {
      this.pageTitle = res['title'];
      this.title.setTitle(this.pageTitle);
      // console.log(res);
    });
  }
  ngOnInit() {
    this.setPageTitle();
    this.router.events.subscribe(() => this.setPageTitle());
  }

  sideNavToggle() {
    this.toggleSidenav.emit();
  }

  onSearch(searchterm: string) {
    searchterm ? this.searchResults = this.searchService.routeSearch(searchterm) : [];
    // console.log(this.searchResults, searchterm);
  }

  get userFirstName() {
    return this.userName.split(' ')[0];
  }

  openLogoutConfirmationDialog() {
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

  navigateTo(path:string){
    this.router.navigate([path]);
    this.searchResults = []
  }

  onClickLogout() {
    this.openLogoutConfirmationDialog();
  } 

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
