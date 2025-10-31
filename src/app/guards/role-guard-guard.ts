import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authservice } from '../services/authservice';

export const roleGuardGuard: CanActivateFn = (route, state) => {
  const router=inject(Router);
  const authservice=inject(Authservice);
  const expectedRole = route.data?.['Role'] as string[];
  const userRole=authservice.getRole();
  if(authservice.IsLoggedIn() && expectedRole.includes(userRole))
  {
    return true;
  }
  else{
    router.navigate(['/login1']);
    return false;
  }
};
