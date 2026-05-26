# TaskApp - Offline-First

## Arquitectura Offline-First
La aplicación implementa una arquitectura "Offline-First" utilizando **WatermelonDB**. 
Esto significa que la base de datos local es la única fuente de la verdad para la Interfaz de Usuario (UI). 
- Cuando la aplicación inicia y detecta que la BD local está vacía, consume la API externa (`https://dummyjson.com/todos`) y guarda los datos en WatermelonDB.
- Toda la UI se renderiza reactivamente a partir de la BD local utilizando `withObservables`.
- Las mutaciones (como marcar una tarea completada o adjuntar una foto) impactan directamente la base local y actualizan el UI instantáneamente (Optimistic Updates).

## Clean Architecture
El proyecto está dividido en capas lógicas dentro de la carpeta `src`:
- **domain**: Contiene las entidades y modelos puros.
- **data**: Configuración de WatermelonDB (`schema.ts`, `index.ts`), Modelos reactivos, y API de red.
- **presentation**: Componentes de UI, Pantallas (`HomeScreen`) y Manejo de Estado global (`taskStore.ts` con Zustand).

## Manejo de Estado (Zustand + WatermelonDB)
Se optó por **WatermelonDB** debido a su alto rendimiento al manejar colecciones grandes de datos en React Native, operando con SQLite bajo el capó.
Se utilizó **Zustand** para controlar el estado efímero y global de la interfaz, en específico, los filtros de la lista ("Todas", "Pendientes", "Completadas"), permitiendo consultas dinámicas y limpias hacia la BD.

## Módulos Nativos
Se incluyen dos módulos nativos custom:
- `AvatarViewManager`: Un ViewManager de Android que renderiza de manera nativa un avatar con las iniciales del usuario y un color de fondo generado algorítmicamente a partir de un hash de su nombre.
- `CameraModule`: Un Native Module de Android que orquesta el Intent a la cámara del dispositivo, administra permisos y FileProviders, y almacena la foto tomada en el almacenamiento local para ser persistida por WatermelonDB.

## Ejecución
1. Conectar dispositivo Android o iniciar Emulador.
2. `npx react-native run-android` o bien usar Android Studio.
*(Nota: El soporte de iOS requiere Xcode, el cual no está completamente configurado en esta máquina)*

## Uso de IA
Esta aplicación fue desarrollada e iterada con la asistencia de Inteligencia Artificial (Gemini), generando componentes, arquitectura, integración nativa de Android JSI/Modulos y procesos de CI/Release.
