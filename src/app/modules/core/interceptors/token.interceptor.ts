import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LocalStorageService } from '../../shared/services/local-storage.service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  let storeservice = inject(LocalStorageService);
  let currentUser = storeservice.get('currentUser');

  // console.log(authtoken)

  if (currentUser) {
  let authtoken = JSON.parse(currentUser).accesstoken;
   
    let clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authtoken}`,
      },
    });

    return next(clonedReq);
  }

  return next(req);
};
