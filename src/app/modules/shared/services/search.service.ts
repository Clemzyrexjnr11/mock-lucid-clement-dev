import { Injectable } from '@angular/core';
import { routeMeta, ROUTES } from '../../core/interfaces/route-meta';

Injectable()

export class SearchService {
  private routes = ROUTES;
  routeSearch(term: string):routeMeta[] {
    if (!term) {
      return [];
    } else {
      return this.routes.filter((item) => 
        item.path.toLowerCase().includes(term) ||
          item.label.toLowerCase().includes(term) ||
          item.keywords.some((e) => e.includes(term))
      );
    }
  }
}
