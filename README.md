# AzuGroup App

App movil multiplataforma para AzuGroup. Centraliza los servicios del grupo (seguros, envios, tienda, repuestos, taxes, courier e IT) en una sola aplicacion. Los usuarios pueden explorar cada linea de negocio, ver detalles de sub-servicios y enviar solicitudes de cotizacion por email. Los servicios externos (Tienda y Envios) redirigen a sus plataformas web.


## Stack

React Native con Expo SDK 54 como base, lo que permite compilar para iOS, Android y web desde un solo codebase. TypeScript en todo el proyecto. Expo Router maneja la navegacion basada en archivos. NativeWind (Tailwind para React Native) se usa junto con estilos inline para el layout. Zustand esta disponible como state manager global. Los formularios de contacto y solicitud usan React Hook Form con Zod para validacion. Las animaciones corren sobre Reanimated. El envio de emails usa Expo Mail Composer (abre el cliente de correo del dispositivo). Los builds se generan con EAS Build.


## Estructura del proyecto

```
app/                    # Rutas (Expo Router, file-based routing)
  (tabs)/               # Pantallas con tab bar (Inicio, Servicios, Contacto)
  servicio/             # Detalle de servicio y formulario de solicitud
assets/images/          # Logo, iconos, splash
components/             # Componentes compartidos (PressableScale, FormInput, ResultModal, Skeleton)
constants/              # Colores, tokens de diseno, datos de servicios
hooks/                  # useHaptics
utils/                  # Helpers de email, linking, formato
```


## Como correr

```
git clone <repo-url>
cd azugroup
npm install
npx expo start
```

Desde la terminal de Expo: `w` para abrir en el navegador, escanear el QR con Expo Go en el telefono, o `a` para abrir en emulador Android.


## Como generar el APK

```
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

El perfil `preview` genera un APK release firmado que se puede enviar directo por WhatsApp o email. El perfil `development` genera un APK debug para testing.


## Configuracion

Los datos de contacto (telefono, WhatsApp, email, redes sociales) se editan en los archivos de cada pantalla (`app/(tabs)/contacto.tsx`, `app/servicio/[slug].tsx`). La lista de servicios, sub-servicios y sus descripciones estan en `constants/services.ts`. Para reemplazar el logo, sustituir `assets/images/logo.png` asegurandose de que la imagen sea cuadrada (1024x1024). Si se quiere envio automatico de emails sin abrir el cliente de correo, en `app/servicio/solicitud.tsx` hay instrucciones comentadas para integrar EmailJS.


## Servicios incluidos

- Seguros: seguros de carro, casa, negocio y salud con formulario de solicitud
- Envios: redirige a azuenvio.com
- Tienda: redirige a azutienda.com
- Repuestos: repuestos de motor, carroceria, combustible y accesorios vehiculares
- Taxes: taxes personales, corporativos, ITIN y notarizaciones
- Courier Plus Cargo: plataforma SaaS de gestion para couriers internacionales (bodega, clientes, casilleros, dashboard, multi-tenancy, landing pages)
- AzuTech: desarrollo de apps, web, sistemas contables, soporte IT, email corporativo, courier tech, IA y ciberseguridad


## Errores conocidos y soluciones

**Logo no cuadrado.** El logo original tenia dimensiones 1024x1040. Expo requiere que icon y adaptiveIcon.foregroundImage sean imagenes cuadradas. Se redimensiono a 1024x1024 usando sharp. Si se reemplaza el logo en el futuro, debe ser cuadrado.

**@types/react-native instalado directamente.** Este paquete no debe instalarse por separado porque los tipos ya vienen incluidos con react-native. Se elimino con `npm uninstall @types/react-native`.

**TypeScript desactualizado.** expo doctor reporto mismatch de version (5.8.3 vs 5.9.2 esperado por SDK 54). Se resolvio con `npx expo install --fix`.

**Warnings de dependencias deprecadas al instalar expo-cli.** npm muestra warnings sobre versiones viejas de glob, tar y otras dependencias internas de expo-cli. Son informativos, no errores. No afectan el funcionamiento. Se pueden ignorar mientras la instalacion termine sin errores.


## Licencia

Proyecto privado. AzuGroup 2025.
