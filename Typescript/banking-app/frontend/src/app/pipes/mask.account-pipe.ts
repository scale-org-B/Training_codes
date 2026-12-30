import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskAccount',
  standalone: true
})
export class MaskAccountPipe implements PipeTransform {

  transform(value: string, type: string = 'account'): string {

    if (!value) {
      return '';
    }

    if (type === 'name') {
      if (value.length <= 2) {
        return value;
      }

      return value.charAt(0)
        + '*'.repeat(value.length - 2)
        + value.charAt(value.length - 1);
    }

    // Account Number
    if (value.length <= 4) {
      return value;
    }

    return '*'.repeat(value.length - 4) + value.slice(-4);
  }
}