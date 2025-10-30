import { Component } from '@angular/core';
import { CustomInputComponent } from '../../../../shared/components/custom-input/custom-input.component';
import { CustomButtonComponent } from '../../../../shared/components/custom-button/custom-button.component';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  UntypedFormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { customValidators } from '../../../../shared/ui-elements/validators/custom-validator';
import { InputPattern } from '../../../../core/config/input-patterns';
import { NgIf } from '@angular/common';
import { AuthFacade } from '../../../../../store/auth/auth.facade';
import { AuthenticationService } from '../../../../core/services/authentication.service';
import { Observable, Subject, take, takeUntil } from 'rxjs';
import { Actions, ofType } from '@ngrx/effects';
import { authActions } from '../../../../../store/auth/auth.actions';
import { snackBarService } from '../../../../shared/services/snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-change-password',
  imports: [
    CustomInputComponent,
    CustomButtonComponent,
    MatDialogModule,
    MatIconModule,
    NgIf,
    ReactiveFormsModule,
  ],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
})
export class ChangePasswordComponent {
  destroy$ = new Subject<void>();
  changePasswordComplete$!: Observable<any>;
  changePasswordFailed$!: Observable<any>;
  isLoading$!: Observable<any>;
  submitting: boolean = false;
  form!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private authFacade: AuthFacade,
    private authservice: AuthenticationService,
    private action$: Actions,
    private snackService: snackBarService,
    private router: Router,
    private dialogRef: MatDialogRef<ChangePasswordComponent>,
    private route: ActivatedRoute
  ) {
    this.changePasswordComplete$ = this.action$.pipe(
      ofType(authActions.changePasswordSuccess)
    );

    this.isLoading$ = this.authFacade.isLoading$;
    this.isLoading$
      .pipe(takeUntil(this.destroy$))
      .subscribe((r) => (this.submitting = r));

    this.changePasswordFailed$ = this.action$.pipe(
      ofType(authActions.changePasswordFailed)
    );

    this.form = this.fb.group({
      cupassword: new FormControl(
        '',
        Validators.compose([
          customValidators.patternValidator(InputPattern.PASSWORD),
          Validators.required,
        ])
      ),
      password: new FormControl(
        '',
        Validators.compose([
          customValidators.patternValidator(InputPattern.PASSWORD),
          Validators.required,
          Validators.minLength(8),
        ])
      ),
      cpassword: new FormControl('', [Validators.required]),
    });

    this.form.setValidators(customValidators.passwordMatchValidator);
  }
  ngOnInit() {
    this.changePasswordComplete$.pipe(takeUntil(this.destroy$)).subscribe({
      next: ({ res }) => {
        console.log(res)
        this.snackService.openSnackBar(
          'Password Changed Successfully',
          'success-snackbar'
        );
        this.dialogRef.close();
        this.router.navigate(['/login']);
      },
    });

    this.changePasswordFailed$.pipe(takeUntil(this.destroy$)).subscribe({
      next: ({ error }) => {
        this.snackService.openSnackBar(
          `Password Change Failed; ${error}`,
          
          'error-snackbar'
        );
        this.dialogRef.close();
        console.log('change password error', error);
      },
    });
  }

  getContorl(control: string): UntypedFormControl {
    return this.form.get(control) as UntypedFormControl;
  }
  onSubmit() {
    let username = '';
    this.authservice.currentUserSubject
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          let parsedResponse = JSON.parse(res);
          username = parsedResponse.email;
        },
      });
    let currentPassword = this.form.controls['cupassword'].value;
    let newPassword = this.form.controls['password'].value;

    console.log(username, currentPassword, newPassword);

    this.authFacade.changePassword(username, currentPassword, newPassword);
    this.form.reset();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
