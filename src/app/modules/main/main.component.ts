import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import {MatSidenav, MatSidenavModule} from '@angular/material/sidenav';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { NavigationComponent } from "./navigation/navigation.component";
import { HeaderComponent } from "../shared/components/header/header.component";
import { BreakpointObserver } from '@angular/cdk/layout';
import { SearchService } from '../shared/services/search.service';

@Component({
  selector: 'app-main',
  imports: [MatSidenavModule, NavigationComponent, HeaderComponent, RouterOutlet],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
  providers:[SearchService]
})
export class MainComponent {
  @ViewChild(MatSidenav) sidenav!:MatSidenav
constructor(private pageTitle:Title, private route:ActivatedRoute, private breakObserver:BreakpointObserver, private cdref:ChangeDetectorRef ){
  route.data.subscribe({
    next:(res)=> {
      // console.log(res)
        if (res) {
          const title = res['title'];
          this.pageTitle.setTitle(title);
        }
    }
  })
}

ngOnInit(){}

ngAfterViewInit(){
  this.breakObserver.observe(['(max-width:850px)']).subscribe((res)=>{
      if(res.matches){
        this.sidenav.mode = 'over';
        this.sidenav.close();
      }else{
        this.sidenav.mode = 'side';
        this.sidenav.open()
      }
  })
  this.cdref.detectChanges();

}

onToggleSideNav(){
  this.sidenav.toggle();
}
}
