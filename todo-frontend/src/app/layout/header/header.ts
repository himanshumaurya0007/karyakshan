import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  @Output() menuToggle = new EventEmitter<void>();

  searchQuery = '';

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value;
  }
}
