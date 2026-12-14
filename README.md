# AEA2 Assistant

Aplicación de apoyo para la práctica AEA2-PT1 de MP0483 Sistemas Informáticos (1.º DAM/DAW).

## Requisitos
- Node.js 20.9 o superior
- npm

## Ejecutar en local
```bash
npm install
npm run dev
```
Abre http://localhost:3000.

## Publicar en Vercel
1. Sube el contenido de esta carpeta a un repositorio GitHub.
2. En Vercel, selecciona **Add New → Project** e importa el repositorio.
3. Framework: Next.js. No hacen falta variables de entorno ni servicios externos.
4. Pulsa **Deploy**.

También puedes ejecutar `npm run build` antes de subirlo para comprobar la compilación.

## Datos y privacidad
El progreso y las notas se guardan en `localStorage`; las capturas se guardan en IndexedDB del navegador. No se envían a ningún servidor. Usa **Exportar copia** para guardar progreso y evidencias en un archivo JSON, y **Importar copia** para recuperarlo. Las imágenes pueden hacer que la copia ocupe bastante.

Los datos permanecen en el navegador y dispositivo donde se introducen. Abrir la web desde otro ordenador no sincroniza automáticamente el contenido.

## Alcance
La guía reproduce la estructura C1-C26, las instrucciones de la práctica y los pesos de la rúbrica. La prueba concreta de Quad9 debe consultarse en la documentación oficial enlazada desde la aplicación, porque el enunciado remite a esa documentación sin transcribir el comando.

La aplicación organiza y documenta el trabajo, pero no ejecuta comandos en la máquina virtual ni verifica por sí sola que una configuración se haya aplicado.

## Funcionalidades incluidas
- Guía por apartados y tareas, con numeración de evidencias C1-C26.
- Tarea adicional BAT para el script que contempla la rúbrica y apartado de documentación final.
- Marcado de tareas, notas y pies de captura con guardado automático.
- Varias imágenes por tarea (útil para C15a, C15b, etc.).
- Panel de progreso, rúbrica, búsqueda y exportación/importación de copias.
