import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocalStorageService } from '../../shared/services/local-storage.service';
import { StringHelper } from '../helpers/string-helpers';
import { Router } from '@angular/router';
import { BehaviorSubject, throwError } from 'rxjs';
import { APIROUTES } from '../api/api_routes';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  currentUserSubject!: BehaviorSubject<any>;
  constructor(
    private http: HttpClient,
    private localStorageService: LocalStorageService,
    private router: Router
  ) {
    this.currentUserSubject = new BehaviorSubject(
      this.localStorageService.get('currentUser')
    );
  }

  storeUserInfoInLocalStorage(token: string) {
    if (!token) {
      // console.log('no auth token')
      return;
    }

    let decodedJwtToken = JSON.parse(atob(token.split('.')[1]));
    // console.log(decodedJwtToken)
    
    if (!decodedJwtToken) {
      console.log('Unable to decode accesstoken');
    }
    let tokenExpiryDate = new Date(decodedJwtToken.exp * 1000);
    let currentDate = new Date();

    if (tokenExpiryDate <= currentDate) {
      throwError(() => new Error('Token is already expired'));
      console.log('Expired token');
    } else {
      try {
        this.localStorageService.save(
          'currentUser',
          JSON.stringify({ ...decodedJwtToken, accesstoken: token })
        );
        console.log('currentUser info saved successfully');
      } catch (error) {
        console.log('Unable to save currentUser info', error);
      }
    }
    
    this.currentUserSubject.next(JSON.stringify(decodedJwtToken));
  }

  login(username: string, email: string, password: string) {
    let requestBody = { username, email, password };
    let url = APIROUTES.Login;
    return this.http.post(url, requestBody);
  }

  changePassword(
    username: string,
    currentPassword: string,
    newPassword: string
  ) {
    let requestBody = { username, currentPassword, newPassword };
    let url = APIROUTES.changePassword;
    return this.http.put(url, requestBody);
  }

  isUserLoggedIn(): boolean {
    let currentUser = this.localStorageService.get('currentUser');
    let accessToken = JSON.parse(currentUser).accesstoken;
    if (StringHelper.isValidString(accessToken)) {
      return true;
    } else {
      console.log('not valid');
      return false;
    }
    return false;
  }

  logOut() {
    this.localStorageService.deleteAll();
    this.currentUserSubject.next(null);
    this.router.navigate(['login']);
  }
}
