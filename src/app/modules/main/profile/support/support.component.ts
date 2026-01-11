import { Component, OnInit } from '@angular/core';
import { CustomEmptyStateComponent } from "../../../shared/components/custom-empty-state/custom-empty-state.component";
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-support',
  imports: [MatIconModule],
  templateUrl: './support.component.html',
  styleUrl: './support.component.scss'
})
export class SupportComponent implements OnInit {
  emptyStateObj:any

  constructor(private iconRegistry:MatIconRegistry, private sanitizer:DomSanitizer){
    this.iconRegistry.addSvgIcon('calling', this.sanitizer.bypassSecurityTrustResourceUrl('icons/calling.svg')).addSvgIcon('location', this.sanitizer.bypassSecurityTrustResourceUrl('icons/location.svg')).addSvgIcon('message', this.sanitizer.bypassSecurityTrustResourceUrl('icons/message.svg'))
  }
 ngOnInit(): void {

   this.onEmptyState();
 }

 onEmptyState(){
    this.emptyStateObj = {
      title: 'No Support Information available',
      subtitle: 'Support Information would show up here when they are added',
      iconUrl: 'icons/empty-state-clock.svg',
    };
 }
}
