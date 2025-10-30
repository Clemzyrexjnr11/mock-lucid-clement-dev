import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AUTH_SELECTOR_NAME, authState } from "./auth.state";


const authSelectFeature = createFeatureSelector<authState>(AUTH_SELECTOR_NAME);

const selectIsLoading = createSelector(
    authSelectFeature, 
    (state)=> state.isLoading
);

const selectUser = createSelector(
    authSelectFeature,
    (state)=> state.user
);

const selectError = createSelector(
    authSelectFeature,
    (state)=> state.error
);

export const authSelector = {
    selectIsLoading,
    selectUser,
    selectError
}