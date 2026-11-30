// Configuración para el despliegue en AWS (se usa con: ng build --configuration production)
export const environment = {
  production: true,
  azure: {
    clientId: '43903083-a004-42f2-b933-49291d86c8f6',
    tenantId: '2c0cebc1-13dd-4019-a6cc-ea325b462603',
    authority: 'https://login.microsoftonline.com/2c0cebc1-13dd-4019-a6cc-ea325b462603',
    protectedResourceScopes: [
      'api://evaluacion1cloud.onmicrosoft.com/pedidos360/Pedidos.Create'
    ]
  },
  // URL del API Gateway de AWS (API Manager). Reemplazar por la "Invoke URL" del stage, SIN "/" al final.
  apiBaseUrl: 'https://REEMPLAZAR.execute-api.us-east-1.amazonaws.com'
};
