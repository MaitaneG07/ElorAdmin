import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { User } from '../../models/user-model';
import { TranslatePipe } from '../../pipe/translate-pipe';
import { TranslateService } from '../../services/translate';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule,TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  user: User | null = null; // Usamos la interfaz User
  administradores: any;
  currentLanguage: string = 'es';
  showLanguageMenu: boolean = false;

  languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'eu', name: 'Euskera', flag: '🔵' },
    { code: 'en', name: 'English', flag: '🇬🇧' }
  ];
  

  constructor(private router: Router,public translateService: TranslateService) {}

  ngOnInit() {
    const data = localStorage.getItem('user');
    if (data) {
      this.user = JSON.parse(data);
    }
    this.currentLanguage = this.translateService.getCurrentLanguage();
    
    // Suscribirse a cambios de idioma
    this.translateService.currentLanguage$.subscribe(lang => {
      this.currentLanguage = lang;
    });
  }

  changeLanguage(langCode: string) {
    this.translateService.setLanguage(langCode);
    this.showLanguageMenu = false;
  }

  toggleLanguageMenu() {
    this.showLanguageMenu = !this.showLanguageMenu;
  }

  getCurrentLanguageName(): string {
    const lang = this.languages.find(l => l.code === this.currentLanguage);
    return lang ? lang.flag + ' ' + lang.name : '';
  }

  onLogout() {
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']);
  }
}
