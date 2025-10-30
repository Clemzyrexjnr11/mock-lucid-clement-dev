import { NgIf, TitleCasePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Iemptystate } from '../../../core/interfaces/ui-items';


@Component({
  selector: 'app-custom-empty-state',
  imports: [NgIf, TitleCasePipe],
  templateUrl: './custom-empty-state.component.html',
  styleUrl: './custom-empty-state.component.scss'
})
export class CustomEmptyStateComponent {
@Input() obj!:Iemptystate

constructor(){}

ngOnInit(){}
}
