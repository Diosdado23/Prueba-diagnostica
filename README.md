# Prueba Diagnóstica - Lenguajes y Compiladores (2026-1)

## Descripción del Proyecto
Este repositorio contiene la solución a la prueba diagnóstica dividida en tres problemas fundamentales:
1. **Analizador Léxico de Expresiones Aritméticas:** Clasificación de componentes (NUMERO, OPERADOR, PAREN, OPERANDO) y verificación de balanceo.
2. **Validador de Notación FEN:** Validación de cadenas en notación Forsyth-Edwards para ajedrez.
3. **Conjetura de Collatz:** Verificación de la conjetura en un intervalo $[p, q]$ bajo la regla $q \ge 100p$.

## Estructura del Repositorio
El proyecto está organizado en las siguientes carpetas según los lineamientos:
- `/problema1`: Código fuente del analizador léxico.
- `/problema2`: Código fuente del validador FEN.
- `/problema3`: Código fuente de la conjetura de Collatz.
- `/scripts`: Scripts de instalación de entorno.

## Requisitos e Instalación
### Opción A: Instalación Automatizada
Para ejecutar estas soluciones se requiere **Node.js** y **Visual Studio Code**. 
Consulte la carpeta `/scripts` para ejecutar las instalaciones automáticas.
para ejecutar estos scripts seguri los siguientes pasos:
1. Hacer clic derecho en el botón de Inicio y seleccionar Terminal (Administrador) o PowerShell (Administrador).
2. Asegurarse de Navegar hasta la carpeta donde se guardó el archivo (ejemplo: cd C:\tu-proyecto\scripts).
3. Ejecutar el siguiente comando para permitir la ejecución de scripts locales:
    Set-ExecutionPolicy RemoteSigned -Scope Process
4. Ejecutar el script con: ./install_env.ps1

### Opción B: Instalación Manual (Páginas Oficiales) (Recomendado)
Si prefiere no usar scripts, puede descargar e instalar los componentes directamente desde sus sitios oficiales:
1. **Node.js:** Descargue la versión LTS desde [nodejs.org](https://nodejs.org/).
2. **Visual Studio Code:** Descargue el instalador para su sistema operativo en [code.visualstudio.com](https://code.visualstudio.com/).

## Defensa Audiovisual
El video explicativo con la demostración práctica se encuentra en el siguiente enlace:
- [Enlace a YouTube (No Short)](https://youtu.be/vGgqFtZDkO0)