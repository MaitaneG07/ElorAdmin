import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '../services/translate';


@Pipe({
  name: 'translate',
  standalone: true,
  pure: false  // Para que se actualice cuando cambie el idioma
})
export class TranslatePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {}

  transform(key: string): string {
    return this.translateService.translate(key);
  }
}