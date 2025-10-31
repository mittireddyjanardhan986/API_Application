import { ChangeDetectorRef, Component } from '@angular/core';
import { User } from '../models/user';
import { Authservice } from '../services/authservice';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule,CommonModule],
  standalone:true,
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  luser:User={
    userId:0,
    userName:"",
    email:"",
    password:"",
    role:""
  }
  constructor(private auth:Authservice,private router:Router){}
  loginuser():void{
      if(!this.luser.email || !this.luser.password)
      {
        alert("Please fill all the fields");
        return;
      }
      console.log("Login Successful");
      this.auth.login(this.luser).subscribe({
        next:(res)=>{
          console.log(res,"Response");
          this.auth.SetLoggedIn(true);
          this.router.navigate(['/user'])
        },
        error: (err) => {
        console.error('Login failed:', err);
        alert('Invalid email or password');
      },
      });
  }
}
