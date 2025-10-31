import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Authservice {
  private url='https://localhost:7192/api';
  constructor(private http:HttpClient){}
  private loggedin=false;
  login(user:User):Observable<{token:string,role:string}>{
    return this.http.post<{token:string,role:string}>(`${this.url}/Token/login`,user).pipe(
      tap((res)=>{
        console.log(res);
        localStorage.setItem('authToken',res.token);
        localStorage.setItem('role',res.role);
      })
    );
  }
  SetLoggedIn(value:boolean){
      this.loggedin=value;
  }

  IsLoggedIn():boolean{
    return this.loggedin || !!localStorage.getItem('authToken');
  }
  getRole(): string {
  const token = localStorage.getItem('authToken');
  if (!token) return '';
  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload['role'] || payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || '';
}
}
// error:(err:any)=>console.log(err);