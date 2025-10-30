import { Component, OnDestroy } from '@angular/core';
import { Iprofilemenu } from '../../core/interfaces/ui-items';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer} from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { Subject} from 'rxjs';
import { ProfileMenuComponent } from "./components/profile-menu/profile-menu.component";

@Component({
  selector: 'app-profile',
  imports: [RouterOutlet],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  
 goBack(){
  window.history.back();
 }
}
