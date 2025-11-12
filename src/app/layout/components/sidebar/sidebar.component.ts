import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  inject,
  OnInit,
  Renderer2,
} from '@angular/core';
import { SimplebarAngularModule } from 'simplebar-angular';
import { MENU_ITEMS, MenuItemType } from '../../../common/menu.meta';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { findAllParent, findMenuItem } from '../../../helper/utils';
import { basePath } from '@common/constants';

@Component({
  selector: 'app-sidebar',
  imports: [
    SimplebarAngularModule,
    RouterModule,
    CommonModule,
    NgbCollapseModule,
  ],
  templateUrl: './sidebar.component.html',
  styles: ``,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SidebarComponent implements OnInit, AfterViewInit {
  menuItems: MenuItemType[] = [];
  activeMenuItems: string[] = [];
  router = inject(Router);
  trimmedURL = this.router.url?.replaceAll(
    basePath !== '' ? basePath + '/' : '',
    '/'
  );

  constructor(private renderer: Renderer2, private el: ElementRef) {
    this.router.events.forEach((event) => {
      if (event instanceof NavigationEnd) {
        this.trimmedURL = this.router.url?.replaceAll(
          basePath !== '' ? basePath + '/' : '',
          '/'
        );
        this._activateMenu();
      }
    });
  }

  ngOnInit(): void {
    this.initMenu();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this._activateMenu();
    });
  }

  initMenu(): void {
    this.menuItems = MENU_ITEMS;
  }

  /** ✅ Feather icon rendering fix */
  getFeatherIcon(icon: string): string {
    try {
      const icons = (window as any)['feather']?.icons as Record<string, any>;
      return icons && icons[icon] ? icons[icon].toSvg() : '';
    } catch (e) {
      console.warn('Feather icon not found:', icon);
      return '';
    }
  }

  hasSubmenu(menu: MenuItemType): boolean {
    return !!menu.children;
  }
  private _activateMenu(): void {
    const div = this.el.nativeElement.querySelector('.app-sidebar-menu');
    let matchingMenuItem: any = null;
  
    if (div) {
      const items = div.getElementsByClassName('nav-link-ref');
      for (let i = 0; i < items.length; ++i) {
        const pathname = items[i].pathname;
        if (this.trimmedURL === pathname) {
          matchingMenuItem = items[i];
          break;
        }
      }
  
      if (matchingMenuItem) {
        const mid = matchingMenuItem.getAttribute('aria-controls');
        const activeMt = findMenuItem(this.menuItems, mid);
  
        if (activeMt) {
          const matchingObjs = [
            activeMt['key'],
            ...findAllParent(this.menuItems, activeMt),
          ];
  
          // ✅ Preserve previous open states
          const previouslyOpen = this.menuItems
            .filter((m) => m.collapsed === false)
            .map((m) => m.key);
  
          this.activeMenuItems = matchingObjs;
  
          this.menuItems.forEach((menu: MenuItemType) => {
            // Keep open if it's active OR was already open
            menu.collapsed = !(matchingObjs.includes(menu.key!) || previouslyOpen.includes(menu.key!));
          });
        }
      }
    }
  }

  toggleMenuItem(menuItem: MenuItemType, collapse: any): void {
    collapse.toggle();
    let openMenuItems: string[];
    if (!menuItem.collapsed) {
      openMenuItems = [
        menuItem['key'],
        ...findAllParent(this.menuItems, menuItem),
      ];
      this.menuItems.forEach((menu: MenuItemType) => {
        if (!openMenuItems.includes(menu.key!)) {
          menu.collapsed = true;
        }
      });
    }
    // menuItem.collapsed = !menuItem.collapsed;
  }
}
