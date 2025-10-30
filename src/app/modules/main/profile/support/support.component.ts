import { Component, OnInit } from '@angular/core';
import { CustomEmptyStateComponent } from "../../../shared/components/custom-empty-state/custom-empty-state.component";

@Component({
  selector: 'app-support',
  imports: [CustomEmptyStateComponent],
  templateUrl: './support.component.html',
  styleUrl: './support.component.scss'
})
export class SupportComponent implements OnInit {
  emptyStateObj:any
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
