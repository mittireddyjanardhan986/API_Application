import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authservice } from '../services/authservice';

export const authGuardGuard: CanActivateFn = (route, state) => {
  console.log('AuthGuard triggered');
  const router=inject(Router);
  const auth=inject(Authservice);
  const loggenin=auth.IsLoggedIn();
  if(loggenin)
  {
    console.log('User logged in ✅');
    return true;
  }
  else{
    console.warn('User not logged in ❌');
    router.navigate(['/login1'])
    return false;
  }
};

