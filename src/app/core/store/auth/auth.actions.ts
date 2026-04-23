/**
 * Auth Actions
 * 
 * Actions for managing authentication state
 */

export namespace AuthActions {
  export class SetToken {
    static readonly type = '[Auth] Set Token';
    constructor(public token: string) {}
  }

  export class ClearToken {
    static readonly type = '[Auth] Clear Token';
  }
}
