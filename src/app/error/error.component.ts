import { Component } from '@angular/core';
import { CustomButtonComponent } from "../modules/shared/components/custom-button/custom-button.component";
import { ActivationEnd, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-error',
  imports: [CustomButtonComponent],
  templateUrl: './error.component.html',
  styleUrl: './error.component.scss'
})
export class ErrorComponent {
  sub!:Subscription
constructor(private router:Router, private pageTitle:Title){
 this.sub =  this.router.events.subscribe({
      next: (res) => {
        if (res instanceof ActivationEnd) {
          const title = res.snapshot.data['title'];
          this.pageTitle.setTitle(title);
        }
        // console.log(res);
      },
    });
}
backToLogin(){
  this.router.navigate(['login'])
}

ngOnDestroy(){
  this.sub.unsubscribe();
}
}
