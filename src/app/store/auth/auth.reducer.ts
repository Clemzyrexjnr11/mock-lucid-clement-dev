import { Action, createReducer, on } from "@ngrx/store";
import { authState, initialAuthState } from "./auth.state";
import { authActions } from "./auth.actions";

const authReducer = createReducer(
    initialAuthState,
    on(authActions.loginStart, (state, action)=>({
        ...state,
        isLoading:true
    })),
    on(authActions.loginSuccess, (state, action)=> ({
        ...state,
        isLoading:false,
        response:state.response
    })),
    on(authActions.loginFailed,(state, {error})=>({
        ...state,
        isLoading:false,
        error
    })),
    on(authActions.autoLogout, (state, action)=>({
        ...state,
        user:null
    })),
    on(authActions.changePassword, (state)=>({
        ...state,
        isLoading:true
    })),
    on(authActions.changePasswordSuccess, (state, {response})=>({
      ...state,
      isLoading:false,
      response
    })),
   on(authActions.changePasswordFailed, (state, {error})=>({
     ...state,
     isLoading:false,
     error
   }))

);

export function AuthReducer(state:authState | undefined, action:Action){
  return authReducer(state, action)
}