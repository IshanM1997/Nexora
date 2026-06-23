import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with no user logged in', () => {
    expect(service.isLoggedIn).toBeFalse();
    expect(service.currentUser).toBeNull();
  });

  it('should login as user with role user', () => {
    service.loginAsUser();
    expect(service.isLoggedIn).toBeTrue();
    expect(service.currentUser?.role).toBe('user');
    expect(service.isAdmin).toBeFalse();
  });

  it('should login as admin with role admin', () => {
    service.loginAsAdmin();
    expect(service.isAdmin).toBeTrue();
    expect(service.currentUser?.role).toBe('admin');
  });

  it('should logout and clear user', () => {
    service.loginAsAdmin();
    service.logout();
    expect(service.isLoggedIn).toBeFalse();
    expect(service.currentUser).toBeNull();
  });

  it('should emit user updates via observable', (done) => {
    const emissions: (string | null)[] = [];
    service.user$.subscribe(u => emissions.push(u?.role ?? null));
    service.loginAsUser();
    service.loginAsAdmin();
    service.logout();
    setTimeout(() => {
      expect(emissions).toEqual([null, 'user', 'admin', null]);
      done();
    }, 0);
  });
});
