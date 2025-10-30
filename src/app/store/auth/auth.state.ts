export const AUTH_SELECTOR_NAME = 'auth';

export interface authState{
    isLoading:boolean;
    error:any;
    response:any;
    user:any;
}

export const initialAuthState:authState = {
 isLoading:false,
 error:null,
 response:null,
 user:null
}