import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  UntypedFormControl,
  Validators,
} from '@angular/forms';
import { CustomInputComponent } from '../modules/shared/components/custom-input/custom-input.component';
import { CustomButtonComponent } from '../modules/shared/components/custom-button/custom-button.component';
import { NgIf } from '@angular/common';
import { ActivatedRoute, ActivationEnd, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { customValidators } from '../modules/shared/ui-elements/validators/custom-validator';
// import {CookieService} from 'ngx-cookie-service';
import { ClientJS } from 'clientjs';
import { AuthFacade } from '../store/auth/auth.facade';
import { Observable, Subject, Subscription, takeUntil } from 'rxjs';
import { Actions, ofType } from '@ngrx/effects';
import { authActions } from '../store/auth/auth.actions';
import { snackBarService } from '../modules/shared/services/snackbar.service';
import { LocalStorageService } from '../modules/shared/services/local-storage.service';
import { InputPattern } from '../modules/core/config/input-patterns';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    CustomInputComponent,
    CustomButtonComponent,
    NgIf,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  public loginForm!: FormGroup;
  deviceId!: string;
  loginComplete$!: Observable<any>;
  loginFailed$!: Observable<any>;
  destroy$:Subject<void> = new Subject();
  loading$!:Observable<any>;
  submitting!: boolean;
  sub:Subscription
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private title: Title,
    private route: ActivatedRoute,
    private authFacade: AuthFacade,
    private actions$: Actions,
    private snackbar: snackBarService,
    private localStorageService:LocalStorageService
  ) {
    this.loginForm = this.fb.group({
      username: new FormControl('', [Validators.email, Validators.required]),
      password: new FormControl('', Validators.compose(
         [
        customValidators.patternValidator(InputPattern.PASSWORD),
        Validators.required,
        Validators.minLength(8),
      ]
      )),
    });

   this.sub =  this.router.events.subscribe({
      next: (res) => {
        if (res instanceof ActivationEnd) {
          const title = res.snapshot.data['title'];
          this.title.setTitle(title);
        }
        // console.log(res);
      },
    });

    this.loginComplete$ = this.actions$.pipe(ofType(authActions.loginSuccess));
    this.loginFailed$ = this.actions$.pipe(ofType(authActions.loginFailed));
    this.loading$ = authFacade.isLoading$
  }
  ngOnInit() {
    // const deviceId = this.cookie.get('deviceId');
    // if(deviceId){
    //   this.deviceId = deviceId
    // }else{
    //   let client = new ClientJS();
    //   let deviceId = client.getFingerprint().toString();
    //   this.cookie.set(this.deviceId, deviceId, 60);
    //   localStorage.setItem('deviceId', this.deviceId);
    // }
    this.loading$.subscribe(res=> this.submitting = res)
    this.loginComplete$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        if (data.response.response === 'success') {
          // let accessToken = data.response.accesstoken;
          this.snackbar.openSnackBar('Login successful', 'success-snackbar');
          // this.localStorageService.save('accesstoken', accessToken)
          this.router.navigate(['/app']);
        }
        console.log(data)
      },
    });

    this.loginFailed$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.snackbar.openSnackBar('Unable to login', 'error-snackbar');
        console.log(data);
      },
    });
  }

  getControl(control: string) {
    return this.loginForm.get(control) as UntypedFormControl;
  }

  goToForgotPassword() {
    this.router.navigate(['auth/forgot-password/enter-username']);
  }

  onSubmitForm() {
    if (this.loginForm.invalid) {
      customValidators.ValidateAllFormFields(this.loginForm);
      return;
    }
    const username = this.loginForm.value.username;
    const email = username;
    const password = this.loginForm.value.password;

    this.authFacade.Login(username, email, password);
  }

  ngOnDestroy(){
    this.sub.unsubscribe();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
