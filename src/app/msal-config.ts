import { PublicClientApplication, IPublicClientApplication } from '@azure/msal-browser';
import { environment } from '../environments/environment';

export function msalInstanceFactory(): IPublicClientApplication {
  return new PublicClientApplication({
    auth: {
      clientId: environment.azure.clientId,
      authority: environment.azure.authority,
      // La misma dirección donde está publicada la página (localhost o AWS).
      // Debe estar registrada como URI de redirección SPA en Entra ID.
      redirectUri: window.location.origin
    },
    cache: {
      cacheLocation: 'localStorage'
    }
  });
}