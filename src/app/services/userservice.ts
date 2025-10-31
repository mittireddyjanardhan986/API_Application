import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
    private url='https://localhost:7192/api/Users';
    constructor(private http:HttpClient){}
    getUsers():Observable<User[]>{
      return this.http.get<User[]>(this.url);
    }
    private curl='https://localhost:7192/api'
    createUser(user:User):Observable<User>{
      return this.http.post<User>(`${this.curl}/Token/register`,user);
    }
}
