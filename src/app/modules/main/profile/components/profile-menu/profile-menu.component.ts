import { Component, Input } from '@angular/core';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { Iprofilemenu } from '../../../../core/interfaces/ui-items';
import { NgFor } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';


@Component({
  selector: 'app-profile-menu',
  imports: [MatIconModule, NgFor],
  templateUrl: './profile-menu.component.html',
  styleUrl: './profile-menu.component.scss'
})
export class ProfileMenuComponent {
 @Input() meunItems:Iprofilemenu[]  = [
  {
    icon:'',
    name:'',
    iconUrl:'',
    callbackfn:()=> {},
  }
 ]
 constructor(
 private iconRegistry:MatIconRegistry,
 private sanitizer:DomSanitizer
 ){
  this.iconRegistry.addSvgIcon('chevron-right', this.sanitizer.bypassSecurityTrustResourceUrl('icons/arrow-right.svg'))
 }
}
