import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';


@Component({
  selector: 'app-custom-button',
  imports: [NgIf],
  templateUrl: './custom-button.component.html',
  styleUrl: './custom-button.component.scss'
})
export class CustomButtonComponent {
@Input() btnText!:string;
@Input() type: 'submit' | 'reset' | 'button' = 'submit';
@Input() disabled:boolean | null = false;
@Input() width:string = '100%';
@Input() loading:boolean | null = false;
@Input() icon!:string;
@Input() extraStyles!:string;
@Output() btnClicked = new EventEmitter<void>();

onClick(){
  this.btnClicked.emit();
}
}
