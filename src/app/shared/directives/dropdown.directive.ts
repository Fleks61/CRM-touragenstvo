import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

/** Лаб. №6_2: выпадающее меню — по клику добавляется/убирается класс open */
@Directive({ selector: '[tcrmDropdown]', standalone: false })
export class DropdownDirective {
  @HostBinding('class.open') isOpen = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  @HostListener('click') onClick(): void {
    this.isOpen = !this.isOpen;
  }

  @HostListener('document:click', ['$event']) onDocumentClick(event: Event): void {
    if (!this.el.nativeElement.contains(event.target as Node)) {
      this.isOpen = false;
    }
  }
}
