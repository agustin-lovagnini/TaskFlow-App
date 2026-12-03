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
- **ProfileScreen:** muestra mi nombre, rol y foto mediante el mismo componente de tarjeta.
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

### Corrección posterior

Se agregó un color de superficie a `ProfileCard` y se incorporaron sombras con `elevation` para Android y propiedades `shadow` para iOS. La apariencia se verificó en un celular Android con Expo Go; la sombra en iOS queda pendiente de probar.

## Checkpoint 3 - Formulario de creación de tareas

Se agregó `AddTaskScreen`, que se muestra temporalmente desde `App.tsx`. Las pantallas anteriores se conservan y todavía no hay navegación.

El formulario usa estados locales para el título, la descripción y la categoría. El título requiere al menos 5 caracteres y la descripción al menos 10; se descartan los espacios de los extremos para validar. La categoría inicial es Personal y también se puede elegir Trabajo o Estudio. Los errores aparecen al salir de un campo o intentar guardar, y se actualizan al corregirlo.

Al guardar datos válidos, se crea un objeto con los campos y la fecha `createdAt`, se muestra en consola y aparece la alerta «Éxito: Tarea capturada localmente». Después se restablece el formulario. La tarea no se guarda de forma permanente.

### Capturas

**Formulario inicial**

![Formulario de creación de tareas vacío](docs/screenshots/entrega-3/formulario-inicial.jpg)

**Validación del título**

![Mensaje de error por título corto](docs/screenshots/entrega-3/validacion-titulo.jpg)

**Formulario completado**

![Formulario completado con la categoría Trabajo](docs/screenshots/entrega-3/formulario-completado.jpg)

**Alerta de éxito**

![Alerta de tarea capturada localmente](docs/screenshots/entrega-3/alerta-exito.jpg)

### Verificaciones realizadas

- En Expo Go para Android: errores en campos vacíos y con espacios, límites de 4 y 5 caracteres para el título y de 9 y 10 para la descripción.
- Selección de las tres categorías, alerta y objeto en consola, limpieza después de guardar y acceso al formulario con el teclado abierto.
- TypeScript y lint ejecutados sin errores. Las pruebas en iOS quedan pendientes.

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
npx expo lint
```

En la entrega anterior fue necesario ejecutar `npx eslint .` directamente por un problema de detección de versión. Para el Checkpoint 3, después de instalar las dependencias, `npx expo lint` se ejecutó correctamente.

