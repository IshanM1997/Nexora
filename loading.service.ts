import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private count = 0;
  private subject = new BehaviorSubject<boolean>(false);
  isLoading$ = this.subject.asObservable();

  show(): void { this.count++; this.subject.next(true); }
  hide(): void { if (--this.count <= 0) { this.count = 0; this.subject.next(false); } }
}
