# SaaS TODO API Challenge - 1MillionBot

Esta es una solución profesional para el reto técnico de una API de tareas (TODOs), construida con **Node.js**, **Express** y **PostgreSQL**. La arquitectura ha sido diseñada bajo principios de **Clean Architecture** y **SOLID**, garantizando que el sistema sea escalable, mantenible y robusto.

## Arquitectura y Decisiones Técnicas

A diferencia de un CRUD convencional, este proyecto implementa:

1.  **Patrón Repository/Service:** Separación clara entre la lógica de negocio y el acceso a datos. Esto permite cambiar la base de datos o añadir capas de caché (como Redis) sin afectar el resto de la aplicación.
2.  **Validación con Zod:** Los datos de entrada son validados y saneados antes de llegar a los controladores, evitando inyecciones y errores de tipo.
3.  **Manejo Global de Errores:** Un middleware centralizado captura cualquier excepción, garantizando respuestas JSON consistentes y evitando fugas de información sensible.

## 📈 ¿Cómo escala esta solución a 1 Millón de Requests?

Este es el punto diferencial de la implementación:

* **Indexación en Base de Datos:** Se ha incluido un índice B-Tree en la columna `user_id`. En una tabla con millones de filas, esto permite que las consultas pasen de ser un escaneo secuencial (lento) a una búsqueda logarítmica (instantánea).
* **Paginación Forzada:** Los endpoints de lectura están limitados mediante esquemas. Ningún cliente puede solicitar un volumen de datos que comprometa la memoria del servidor o el ancho de banda.
* **Pool de Conexiones:** Se utiliza un pool configurado para gestionar la saturación de conexiones a PostgreSQL, evitando el colapso de la base de datos ante picos de tráfico.
* **Stateless Design:** La API es totalmente stateless, lo que permite escalarla horizontalmente en clusters (Kubernetes/AWS ECS) de forma inmediata.

## 🛠️ Instalación y Ejecución

### Opción A: Con Docker (Recomendado)
Para levantar todo el entorno (API + PostgreSQL) con un solo comando:
```bash
docker-compose up --build

La API estará disponible en http://localhost:3000