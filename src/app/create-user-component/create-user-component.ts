import { ChangeDetectorRef, Component } from '@angular/core';
import { User } from '../models/user';
import { Userservice } from '../services/userservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-user-component',
  imports: [FormsModule,CommonModule],
  templateUrl: './create-user-component.html',
  standalone:true,
  styleUrl: './create-user-component.css',
})
export class CreateUserComponent {
    cuser:User={
      userId:0,
      userName:"",
      email:"",
      password:"",
      role:""
    }
    constructor(private service:Userservice,private cdr:ChangeDetectorRef){}
    adduser():void{
      if(!this.cuser.email || !this.cuser.userName || !this.cuser.role || !this.cuser.password)
      {
        alert("Please fill out all the fields");
        return;
      }
      console.log("user added successfully");
      alert("user added");
      this.service.createUser(this.cuser).subscribe();
    }
}
