import { IPublicClientApplication } from '@azure/msal-browser';
import { APP_INITIALIZER, Provider } from '@angular/core';
import { MSAL_INSTANCE } from '@azure/msal-angular';

export function initializeMsal(instance: IPublicClientApplication) {
  return () => instance.initialize();
}

export const MsalInitProvider: Provider = {
  provide: APP_INITIALIZER,
  useFactory: initializeMsal,
  deps: [MSAL_INSTANCE],
  multi: true
};
