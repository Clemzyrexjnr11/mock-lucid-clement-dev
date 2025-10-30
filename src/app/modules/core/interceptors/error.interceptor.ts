import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { snackBarService } from '../../shared/services/snackbar.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  let router = inject(Router);
  let snackbar = inject(snackBarService);
  return  next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'An unknown error occured';
      if (error.status == 401 || error.status == 403 ||  error.status == 500) {
        errorMessage = error.error.message || error.statusText || error.message;
        snackbar.openSnackBar(errorMessage, 'error-snackbar');
        router.navigate(['/error']);
      }

      if(error.status == 400 || error.status == 404){
        errorMessage = error.error.message || error.statusText || error.message;
        snackbar.openSnackBar(errorMessage, 'error-snackbar');
      }

      return throwError(() => errorMessage);
    })
  );
};
