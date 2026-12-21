<div align="center">
 
# 🧭 COMPASS BANK
### Sistema de Tickets · Departamento de Tecnología
 
*Control, seguimiento y trazabilidad de los casos de soporte tecnológico*
 
![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?style=for-the-badge&logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
 
</div>
 
---
 
## 📋 Descripción
 
Sistema web desarrollado para el **Departamento de Tecnología de Compass Bank**, que permite registrar, asignar, dar seguimiento y cerrar los casos de soporte técnico de la institución, manteniendo un control ordenado y un historial completo de cada solicitud.
 
## 🎯 Objetivos
 
- Centralizar todas las solicitudes de soporte en una sola plataforma.
- Llevar el control de cada caso desde su creación hasta su cierre.
- Asignar los casos al personal técnico responsable.
- Mantener un historial auditable de las actuaciones realizadas.
- Generar información que permita medir la carga de trabajo y los tiempos de atención.
 
## ✨ Funcionalidades
 
- 🔐 **Acceso seguro** con inicio de sesión y control de roles.
- 🎫 **Gestión de tickets:** creación, edición, asignación y cierre.
- 🚦 **Estados y prioridades** configurables (abierto, en proceso, resuelto, cerrado).
- 🗂️ **Categorías** de incidencias por tipo de servicio o área.
- 💬 **Comentarios y seguimiento** dentro de cada ticket.
- 🔎 **Búsqueda y filtros** por estado, prioridad, fecha o responsable.
- 📊 **Reportes y estadísticas** del departamento.
- 📱 **Diseño responsive**, adaptable a escritorio y móvil.
 
> Ajusta esta lista según los módulos que tenga tu versión del sistema.
 
## 🛠️ Tecnologías utilizadas
 
| Capa | Tecnologías |
|------|-------------|
| **Backend** | PHP 8.3 · Laravel |
| **Base de datos** | PostgreSQL |
| **Frontend** | HTML5 · CSS3 · JavaScript (ES6) · Blade |
| **Gestión del proyecto** | Git · Trello |
 
<div align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" height="55" alt="PHP" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" height="55" alt="Laravel" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" height="55" alt="PostgreSQL" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" height="55" alt="JavaScript" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" height="55" alt="HTML5" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" height="55" alt="CSS3" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" height="55" alt="Linux" />
  <img width="14" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg" height="55" alt="Trello" />
</div>
 
## ⚙️ Requisitos
 
- PHP 8.3 o superior
- Composer
- PostgreSQL 16 o superior
- Node.js y npm (para compilar los recursos)
- Servidor web (Apache o Nginx)
 
## 🚀 Instalación
 
```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd <nombre-del-proyecto>
 
# 2. Instalar dependencias
composer install
npm install && npm run build
 
# 3. Configurar el entorno
cp .env.example .env
php artisan key:generate
```
 
Edita el archivo `.env` con los datos de tu base de datos:
 
```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=compass_tickets
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_contraseña
```
 
```bash
# 4. Crear tablas y datos iniciales
php artisan migrate --seed
 
# 5. Iniciar el servidor de desarrollo
php artisan serve
```
 
El sistema quedará disponible en `http://127.0.0.1:8000`.
 
## 👥 Roles de usuario
 
| Rol | Descripción |
|-----|-------------|
| **Administrador** | Gestiona usuarios, categorías, configuración y reportes. |
| **Técnico** | Atiende, actualiza y cierra los tickets asignados. |
| **Usuario** | Crea solicitudes y consulta el estado de sus tickets. |
 
## 📁 Estructura del proyecto
 
```
├── app/            # Lógica de la aplicación (modelos, controladores)
├── database/       # Migraciones y seeders
├── public/         # Recursos públicos (CSS, JS, imágenes)
├── resources/      # Vistas Blade, estilos y scripts
├── routes/         # Definición de rutas
└── .env.example    # Plantilla de configuración
```
 
## 👨‍💻 Autor
 
<div align="center">
 
**DANNY JOSÉ JIMÉNEZ GUTIÉRREZ**
🖥️ *Ingeniero en Informática* 💻
 
[![Teléfono](https://img.shields.io/badge/Phone-0424--281--44--55-0078D4?style=for-the-badge&logo=phone&logoColor=white)](tel:04242814455)
[![Email](https://img.shields.io/badge/Email-dennaly88@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:dennaly88@gmail.com)
 
</div>
 
---
 
<div align="center">
 
**Compass Bank** · Departamento de Tecnología · 2026
*Innovación · Servicio · Confianza*
 
</div>
 
