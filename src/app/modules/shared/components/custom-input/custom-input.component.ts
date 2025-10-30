import { NgIf } from '@angular/common';
import { Component, EventEmitter, forwardRef, Input, OnInit, Output } from '@angular/core';
import { NG_VALUE_ACCESSOR, UntypedFormControl, ReactiveFormsModule, ControlValueAccessor } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-custom-input',
  imports: [ReactiveFormsModule, NgIf, MatIconModule],
  providers:[
    {
      provide:NG_VALUE_ACCESSOR,
      useExisting: forwardRef(()=> CustomInputComponent) ,
      multi:true
    }
  ],
  templateUrl: './custom-input.component.html',
  styleUrl: './custom-input.component.scss'
})
export class CustomInputComponent implements OnInit {
@Input() type!:string;
@Input() name!:string; 
@Input() placeholder!:string;
@Input() control!:UntypedFormControl;
@Input() extraStyles!:string;
@Output() onchanges = new EventEmitter<any>();
public _value: any = '';
showPassword:boolean = false;

ngOnInit(){}

  value: any;

  private onChange = (value: any) => {};

  private onTouched: () => void = () => {};

  writeValue(value: any): void {
    if (value !== undefined) {
      this._value = value;
      this.onChange(this._value);
    }
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this._value = value;
    this.onChange(value);
    this.control.setValue(value);
  }

  changeEvent(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this._value = value;
    this.onChange(value);
    this.onchanges.emit(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

}
