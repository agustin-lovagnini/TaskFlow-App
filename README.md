# TaskFlow

TaskFlow es una aplicación móvil que estoy desarrollando como proyecto final del curso de Desarrollo de Aplicaciones de Coderhouse.

La idea del proyecto es crear una aplicación que permita organizar y administrar tareas.

## Tecnologías utilizadas

- React Native
- Expo
- TypeScript

## Checkpoint 1 - Estructura base

En esta primera entrega realicé la configuración inicial del proyecto y organicé las carpetas para continuar desarrollando la aplicación en las próximas entregas.

También creé una pantalla de bienvenida utilizando `View`, `Text` y `StyleSheet`.

Como corrección de esta entrega, ajusté los textos de bienvenida para mostrar el subtítulo exacto `Checkpoint 1: Estructura Base` y verifiqué la ejecución en Expo Go en un celular.

![Pantalla de bienvenida del Checkpoint 1](docs/screenshots/entrega-1/entrega-1-bienvenida.webp)

## Checkpoint 2 - Pantallas iniciales

En esta entrega desarrollé las primeras pantallas y un componente reutilizable, manteniendo TypeScript y los estilos definidos con `StyleSheet.create()`.

- **HomeScreen:** muestra el título “Mis tareas” y una tarjeta de perfil con datos de prueba. La administración de tareas queda para futuras entregas.
- **ProfileScreen:** muestra mi nombre, rol y foto mediante el mismo componente de tarjeta. Es la pantalla que se muestra actualmente desde `App.tsx`.
- **ProfileCard:** recibe las props `name`, `role` e `image`, todas de tipo `string`. Muestra un avatar circular, el nombre y el rol sin incluir datos de usuario fijos dentro del componente.
- **Estilos compartidos:** los colores están centralizados en `src/constants/colors.ts` y los espaciados en `src/constants/spacing.ts`.

Las pantallas se probaron individualmente cambiando el componente que renderiza `App.tsx`. Todavía no se implementó navegación.

### Organización del código

```text
src/
├── assets/
├── components/
│   └── ProfileCard.tsx
├── constants/
│   ├── colors.ts
│   └── spacing.ts
├── screens/
│   ├── PantallaBienvenida.tsx
│   ├── HomeScreen.tsx
│   └── ProfileScreen.tsx
└── theme/
```

### Capturas

**HomeScreen**

![Home con el título Mis tareas y el perfil de Lucía](docs/screenshots/entrega-2/entrega-2-home.webp)

**ProfileScreen**

![Pantalla de perfil de Agustín](docs/screenshots/entrega-2/entrega-2-profile.webp)

### Verificaciones realizadas

- Apertura de ambas pantallas en Expo Go en un celular.
- Carga de los avatares remotos, incluida la foto del perfil desde Google Drive.
- Reutilización de `ProfileCard` con diferentes nombres, roles e imágenes.
- Comprobación de TypeScript y ESLint sin errores con los comandos indicados abajo.

## Instalación y ejecución

Primero, instalar las dependencias:

```bash
npm install
```

Después, iniciar el proyecto:

```bash
npx expo start
```

Para visualizar la aplicación, conectar la computadora y el celular a la misma red Wi-Fi, abrir **Expo Go** y escanear el código QR que aparece en la terminal. Mantener el servidor en ejecución mientras se utiliza la aplicación. Las pruebas de esta entrega se realizaron en un celular; todavía no se configuró un emulador en la computadora.

La carga de las imágenes remotas requiere conexión a Internet y que las URLs sigan siendo accesibles.

## Verificación del código

Comprobar los tipos sin generar archivos JavaScript:

```bash
npx tsc --noEmit
```

Ejecutar ESLint:

```bash
npx eslint .
```

En el entorno de esta entrega, `npx expo lint` configuró ESLint, pero luego mostró un error de detección de versión. La revisión se completó ejecutando `npx eslint .` directamente.

