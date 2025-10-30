import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private storeKeys: Array<any> = [];

  get(key: string): any {
    return localStorage.getItem(key);
  }

  save(key: string, value: any): boolean {
    localStorage.setItem(key, value);
    this.storeKeys.push(key);
    return true;
  }

  getAll(): any {
    let obj: any = {};
    this.storeKeys.forEach((key) => {
      obj[key] = this.get(key);
    });

    return obj;
  }

  saveAll(obj: any = {}): boolean {
    for (let i in obj) {
      if (Object.hasOwn(obj, i)) {
        localStorage.setItem(i, obj[i]);
        this.storeKeys.push(i);
      }
    }

    return true;
  }

  delete(key: string): boolean {
    localStorage.removeItem(key);
    return true;
  }

  deleteAll(): boolean {
    localStorage.clear();
    return true;
  }
}
