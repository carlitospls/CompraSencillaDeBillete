# Compra Sencilla de Billete

Una web para comprar un billete de tren sin perderse. Está pensada para personas mayores, o para cualquiera que se atasque con los formularios de siempre.

![Pantalla de inicio: un taquillero pregunta a dónde quiere ir](docs/pantallas/img/0-1-inicio.png)

## Tres formas de comprar

| Modo | Para quién | Cómo funciona |
|---|---|---|
| **Hablar** | Quien no quiere pantallas ni botones | Toca una vez y habla |
| **Paso a paso** | Quien prefiere hacerlo por su cuenta | Una pregunta por pantalla |
| **Escribir con ayuda** | Quien se maneja bien y quiere ir rápido | Escribe y el billete se rellena delante de él |

En los tres se ve el mismo billete, que se va completando. Se puede cambiar de modo a mitad de la compra sin perder nada. El asistente prepara la compra, pero quien paga siempre es la persona.

## En qué punto está

| Fase | Estado |
|---|---|
| Idea y anteproyecto | Hecha |
| Wireframes | Hecha |
| UI Kit y diseño visual | Hecha |
| Nivel 1: compra paso a paso, sin IA | Siguiente |
| Nivel 2: chat con el asistente | Pendiente |
| Nivel 3: el asistente rellena el billete | Pendiente |
| Nivel 4: confirmación humana antes de pagar | Pendiente |
| Nivel 5: voz | Pendiente |

Todavía no hay código que ejecutar.

## Tecnología prevista

- **Front:** Angular
- **Back:** Node.js y Express con TypeScript
- **Base de datos:** MongoDB
- **Asistente:** CopilotKit con Gemini
- **Pagos:** Stripe, en modo de prueba

## Documentación

- [Memoria](docs/memoria.md): el proyecto contado de principio a fin.
- [Álbum del proyecto](docs/album/README.md): una página por cada decisión importante.
- [Pantallas](docs/pantallas/README.md): cómo se ve la web.
- [UI Kit](docs/ui-kit/README.md): colores, letra y piezas.
- [Wireframes](docs/wireframes/README.md): el esqueleto, con su mapa.
- [Referencias](docs/referencias.md): estudios y guías consultados.

## Autor

Carlos Jaén. Proyecto de 2.º de Desarrollo de Aplicaciones Web (DAW).
