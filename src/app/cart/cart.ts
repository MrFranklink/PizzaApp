import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
 
@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  pid:any; pname:any;price:any;desc:any;im:any;
  constructor(ob:ActivatedRoute)
  {
    ob.queryParams.subscribe(z => {this.pid=z["a"], this.pname=z["b"],this.im=z["c"],this.desc=z["d"],this.price=z["e"]});
  }
 
}