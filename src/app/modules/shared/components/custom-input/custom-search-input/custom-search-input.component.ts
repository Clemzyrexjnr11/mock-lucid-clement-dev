import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { debounceTime, distinctUntilChanged, filter, fromEvent, map, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-custom-search-input',
  imports: [MatIconModule],
  templateUrl: './custom-search-input.component.html',
  styleUrl: './custom-search-input.component.scss'
})
export class CustomSearchInputComponent {
@Input() extraStyles!:string;
@Input() searchPlaceholder!:string;
@Output() emitSearchValue = new EventEmitter<string>();
@ViewChild('searchInput') searchinput!:ElementRef<HTMLInputElement>;
destroy$:Subject<void> = new Subject();
constructor(private iconRegistry:MatIconRegistry, private sanitizer:DomSanitizer){
 this.iconRegistry.addSvgIcon('search', this.sanitizer.bypassSecurityTrustResourceUrl('icons/search.svg'))
}

ngAfterViewInit(){
  this.executeSearch();
}

 executeSearch(){
    fromEvent(this.searchinput.nativeElement, 'keyup').pipe(
    takeUntil(this.destroy$),
    map((e)=> (e.target as HTMLInputElement).value.toLowerCase().trim()),
    debounceTime(500),
    filter(Boolean),
    distinctUntilChanged()
  ).subscribe((value)=> this.emitSearchValue.emit(value))
 }

ngOnDestroy(){
  this.destroy$.next();
  this.destroy$.complete();
}
}
