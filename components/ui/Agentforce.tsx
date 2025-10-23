'use client';

import { useEffect } from 'react';

export default function AgentforceChat() {
  useEffect(() => {
    // Evitar duplicar el script si ya fue agregado
    if (document.getElementById('embedded-messaging-bootstrap')) return;

    // Función global de inicialización
    const initEmbeddedMessaging = () => {
      try {
        // Configura el idioma (puede ser 'es' o 'es-CL' si prefieres español)
        window.embeddedservice_bootstrap.settings.language = 'es';

        // Inicializa el chat con los datos de tu deployment
        window.embeddedservice_bootstrap.init(
          '00DKd00000F3dY8', // orgId
          'Bot_Quintum', // name API del deployment
          'https://enterprise-java-8562.my.site.com/ESWTestChatquintum1747948694127', // Site Endpoint
          {
            scrt2URL: 'https://enterprise-java-8562.my.salesforce-scrt.com'
          }
        );
      } catch (err) {
        console.error('Error loading Embedded Messaging: ', err);
      }
    };

    // Crear el script de bootstrap
    const script = document.createElement('script');
    script.id = 'embedded-messaging-bootstrap';
    script.type = 'text/javascript';
    script.src =
      'https://enterprise-java-8562.my.site.com/ESWTestChatquintum1747948694127/assets/js/bootstrap.min.js';
    script.onload = initEmbeddedMessaging;

    document.body.appendChild(script);
  }, []);

  return null; // No renderiza nada visual
}

// Declarar el tipo global para evitar errores de TypeScript
declare global {
  interface Window {
    embeddedservice_bootstrap: any;
  }
}
