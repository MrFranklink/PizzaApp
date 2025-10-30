import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',

  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})

export class Login {
  error:string='';
 
  constructor(private r: Router) {}
  validate()
  {
    var a = (document.getElementById("uid") as HTMLInputElement).value;
    var b = (document.getElementById("pwd") as HTMLInputElement).value;

    console.log(a);
    console.log(b);

    if(a=="admin" && b=="admin")
    { 
      sessionStorage.setItem("uid",a);
     
      this.r.navigate(['menu']);
      this.error="Login Successful";
    }
    else
    {
      this.error="Login Failed";
      
    }
  }
}
