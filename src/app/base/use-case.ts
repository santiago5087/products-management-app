import { Observable } from 'rxjs';

/**
 * Generic UseCase interface for all business logic operations
 * 
 * @template S - Input parameters type
 * @template T - Return type
 */
export interface UseCase<S, T> {
  execute(params: S): Observable<T>;
}
