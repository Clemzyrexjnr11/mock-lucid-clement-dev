import { Component } from '@angular/core';
import { CustomInputComponent } from "../../../shared/components/custom-input/custom-input.component";
import { FormBuilder, FormGroup, ReactiveFormsModule, UntypedFormControl, Validators } from '@angular/forms';
import { CustomButtonComponent } from "../../../shared/components/custom-button/custom-button.component";
import { AuthFacade } from '../../../../store/auth/auth.facade';
import { Observable, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-enter-username',
  imports: [CustomInputComponent, ReactiveFormsModule, CustomButtonComponent],
  templateUrl: './enter-username.component.html',
  styleUrl: './enter-username.component.scss'
})
export class EnterUsernameComponent {
  submitting:boolean = false;
  isLoading$!:Observable<any>;
  destroy$:Subject<void> = new Subject()
  form!:FormGroup;
  constructor(private fb:FormBuilder, private authFacade:AuthFacade){
   this.form = this.fb.group({
    username: new FormGroup('', Validators.compose([
      Validators.email,
      Validators.required
    ]))
   });

  //  this.isLoading$ = this.authFacade.isLoading$;
  //  this.isLoading$.pipe(takeUntil(this.destroy$)).subscribe( res => this.submitting = res )
  }
 getControl(control:string): UntypedFormControl{
  return this.form.get(control) as UntypedFormControl
 }
}
