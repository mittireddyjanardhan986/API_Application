import { HttpInterceptorFn } from '@angular/common/http';

export const userinterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const token=localStorage.getItem('authToken');
  const autreq=token?req.clone({
    setHeaders:{
      Authorization: `Bearer ${token}`
    }
  }):req
  return next(autreq);
};
