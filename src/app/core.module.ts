import { APP_INITIALIZER, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Actions } from '@ngneat/effects-ng';
import { devTools } from '@ngneat/elf-devtools';


export function initElfDevTools(actions: Actions) {
  return () => {
    devTools({
      name: 'JobSpot',
      actionsDispatcher: actions,
    });
  };
}


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: initElfDevTools,
      deps: [Actions],
    }
  ]
})
export class CoreModule { }
