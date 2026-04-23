import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { AuthActions } from './auth.actions';

/**
 * Auth State Model
 */
export interface AuthStateModel {
  token: string | null;
}

/**
 * Auth State
 * 
 * NGXS state for managing authentication (JWT token)
 */
@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    token: null,
  },
})
@Injectable()
export class AuthState {
  @Selector()
  static token(state: AuthStateModel): string | null {
    return state.token;
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    return !!state.token;
  }

  @Action(AuthActions.SetToken)
  setToken(ctx: StateContext<AuthStateModel>, action: AuthActions.SetToken) {
    ctx.patchState({
      token: action.token,
    });
  }

  @Action(AuthActions.ClearToken)
  clearToken(ctx: StateContext<AuthStateModel>) {
    ctx.patchState({
      token: null,
    });
  }
}
