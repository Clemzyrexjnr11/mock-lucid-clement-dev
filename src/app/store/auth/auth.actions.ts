import { createAction, props } from '@ngrx/store';

const loginStart = createAction(
  '[Login page] Login user',
  props<{ username: string; email: string; password: string }>()
);

const loginSuccess = createAction(
  '[Login page] Login success',
  props<{ response: any }>()
);

const loginFailed = createAction(
  '[Login page] Login failed',
  props<{ error: any }>()
);

const autoLogout = createAction(
  '[Auth page] Logout user'
);

const changePassword = createAction(
  '[Profile page] Change Password',
  props<{username:string, currentPassword:string, newPassword:string}>()
);

const changePasswordSuccess = createAction(
  '[Profile page] Change Password Success',
  props<{response:any}>()
);

const changePasswordFailed = createAction(
  '[Profile page] Change Password Failed',
  props<{error:any}>()
);

export const authActions = {
  loginStart,
  loginFailed,
  loginSuccess,
  autoLogout,
  changePassword,
  changePasswordSuccess,
  changePasswordFailed
};
