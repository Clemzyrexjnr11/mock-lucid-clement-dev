import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthenticationService } from '../../modules/core/services/authentication.service';
import { authActions } from './auth.actions';
import { catchError, exhaustMap, map, of, switchMap, tap } from 'rxjs';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  constructor(private authService: AuthenticationService) {}
  login$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(authActions.loginStart),
      exhaustMap((action) => {
        return this.authService
          .login(action.username, action.email, action.password)
          .pipe(
            map((response: any) => {
              let token = response.accesstoken;
              this.authService.storeUserInfoInLocalStorage(token);
              return authActions.loginSuccess({ response });
            }),
            catchError((error) => {
              return of(authActions.loginFailed({ error }));
            })
          );
      })
    );
  });

  logout$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(authActions.autoLogout),
        tap(() => {
          this.authService.logOut();
        })
      );
    },
    { dispatch: false }
  );

  changePassword$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(authActions.changePassword),
      exhaustMap((action) => {
        return this.authService
          .changePassword(
            action.username,
            action.currentPassword,
            action.newPassword
          )
          .pipe(
            map((response) => {
              return authActions.changePasswordSuccess({ response });
            }),
            catchError((error) => {
              return of(authActions.changePasswordFailed({ error }));
            })
          );
      })
    );
  });
}
