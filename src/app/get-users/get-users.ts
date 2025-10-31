import { Component, OnInit } from '@angular/core';
import { Userservice } from '../services/userservice';
import { User } from '../models/user';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-get-users',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './get-users.html',
  styleUrls: ['./get-users.css'],
})
export class GetUsers implements OnInit {
    [x: string]: any;
    constructor(private service:Userservice, private cdr: ChangeDetectorRef){}
    users:User[]=[];
    //users1: User[] = [{UserId: 1, UserName: 'TestUser', Email: 'test@example.com', Password: '123', Role: 'Admin'}];
    ngOnInit():void{
      this.service.getUsers().subscribe({
        next:data=>{
          console.log(data);
          this.users=data;
          console.log(this.users);
          this.cdr.detectChanges();
        }
      });
    }
}
