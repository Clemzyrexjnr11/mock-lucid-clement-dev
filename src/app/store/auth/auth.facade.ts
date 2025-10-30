import { inject, Injectable } from '@angular/core';
import { Action, select, Store } from '@ngrx/store';
import { authActions } from './auth.actions';
import { appState } from '../app.state';
import { authSelector } from './auth.selector';

@Injectable({
  providedIn: 'root',
})
export class AuthFacade {
  private store = inject(Store<appState>)
  isLoading$ = this.store.pipe(select(authSelector.selectIsLoading));

  dispatch(action: Action) {
    this.store.dispatch(action);
  }

  Login(username:string, email:string, password:string){
    this.dispatch(authActions.loginStart({username, email, password}))
  }

  autoLogout(){
    this.dispatch(authActions.autoLogout())
  }
  changePassword(username:string, currentPassword:string, newPassword:string){
    this.dispatch(authActions.changePassword({username, currentPassword, newPassword}))
  }
}
