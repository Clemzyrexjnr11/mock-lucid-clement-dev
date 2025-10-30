import { Component, OnInit } from '@angular/core';
import { CustomEmptyStateComponent } from "../../../shared/components/custom-empty-state/custom-empty-state.component";

@Component({
  selector: 'app-notification',
  imports: [CustomEmptyStateComponent],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent implements OnInit {
  emptyStateObj:any
 ngOnInit(): void {

   this.onEmptyState();
 }

 onEmptyState(){
    this.emptyStateObj = {
      title: 'No Notifications available',
      subtitle: 'Notifications would show up here when they are added',
      iconUrl: 'icons/empty-state-clock.svg',
    };
 }
}
