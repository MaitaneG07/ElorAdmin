
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideTranslateService } from "@ngx-translate/core";
import { provideTranslateHttpLoader } from "@ngx-translate/http-loader";
import {provideZoneChangeDetection } from '@angular/core';
import { HttpClient, withInterceptorsFromDi } from'@angular/common/http';



export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    //provideHttpClient(),
    //provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptorsFromDi()),
    provideTranslateService({
    lang: "en", // idioma inicial
    fallbackLang: "es", // idioma de reserva

    loader: provideTranslateHttpLoader({
    prefix: "./assets/i18n/", // carpeta donde tienes en.json, es.json, eu.json
    suffix: ".json"
     })
 })


  ]
};
