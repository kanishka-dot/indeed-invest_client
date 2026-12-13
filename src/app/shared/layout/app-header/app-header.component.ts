import { Component, ElementRef, ViewChild } from '@angular/core';
import { SidebarService } from '../../services/sidebar.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ThemeToggleButtonComponent } from '../../components/common/theme-toggle/theme-toggle-button.component';
import { NotificationDropdownComponent } from '../../components/header/notification-dropdown/notification-dropdown.component';
import { UserDropdownComponent } from '../../components/header/user-dropdown/user-dropdown.component';
import { CacheService } from '../../../services/CacheService';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterModule,
    ThemeToggleButtonComponent,
    NotificationDropdownComponent,
    UserDropdownComponent,
    FormsModule
  ],
  templateUrl: './app-header.component.html',
})
export class AppHeaderComponent implements OnInit {
  isApplicationMenuOpen = false;
  readonly isMobileOpen$;
  searchText = '';
  suggestions: string[] = [];

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  constructor(public sidebarService: SidebarService, private cache: CacheService, private router: Router) {
    this.isMobileOpen$ = this.sidebarService.isMobileOpen$;
  }

  ngOnInit() {
    this.initTestData();
  }


  handleToggle() {
    if (window.innerWidth >= 1280) {
      this.sidebarService.toggleExpanded();
    } else {
      this.sidebarService.toggleMobileOpen();
    }
  }

  onSearchChange() {
    const query = this.searchText.toLowerCase();
    const symbols = this.cache.getReadonly<string[]>('symbols');

    if (query && symbols) {
      this.suggestions = symbols.filter(symbol => symbol.toLowerCase().includes(query)).slice(0, 10); // limit results
    } else {
      this.suggestions = [];
      return;
    }
    
  }

  selectSuggestion(item:string) {
    this.searchText = item;
    this.suggestions = [];
    this.router.navigate(['/stock', item]);
  }

  toggleApplicationMenu() {
    this.isApplicationMenuOpen = !this.isApplicationMenuOpen;
  }

  ngAfterViewInit() {
    document.addEventListener('keydown', this.handleKeyDown);
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  initTestData() {
    const symbols: string[] = [
      'COMB.N0000',
      'JKH.N0000',
      'JXG.N0000',
      'RENU.N0000',
      'REAL.N0000',
      'DIAL.N0000'
    ];

    this.cache.setReadOnly('symbols', symbols);
  }


  handleKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
      event.preventDefault();
      this.searchInput?.nativeElement.focus();
    }
  };


}
