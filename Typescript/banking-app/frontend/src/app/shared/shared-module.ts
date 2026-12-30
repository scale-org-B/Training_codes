import { NgModule } from '@angular/core';
import { MaskAccountPipe } from '../pipes/mask.account-pipe';

@NgModule({
  imports: [
    MaskAccountPipe
  ],
  exports: [
    MaskAccountPipe
  ]
})
export class SharedModule { }