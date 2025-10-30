import { AuthEffects } from "./auth/auth.effects"
import { AuthReducer } from "./auth/auth.reducer"
import { AUTH_SELECTOR_NAME, authState } from "./auth/auth.state"

export interface appState{
    [AUTH_SELECTOR_NAME]:authState
}
export const authReducer = {
    [AUTH_SELECTOR_NAME]:AuthReducer
}
export const authEffects = [AuthEffects]