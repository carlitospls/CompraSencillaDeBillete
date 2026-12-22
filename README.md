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

La web ya arranca y se puede elegir el viaje y el día en Paso a paso, mientras el billete se va rellenando. Todavía no se puede terminar una compra.

| Bloque | Al terminarlo, la persona puede… | Estado |
|---|---|---|
| Diseño | Ver cómo será la web: pantallas, wireframes y UI Kit | Hecho |
| Base | Abrir la web y recorrer sus pantallas | Hecho |
| A. Paso a paso | Preparar su compra, con trenes de ejemplo | En marcha |
| B. Servidor | Elegir entre trenes que salen de una base de datos | Pendiente |
| C. Pago y billete | Pagar en modo de prueba y recibir su billete con QR | Pendiente |
| D. Estilo Cartulina | Usar la web con su diseño definitivo, también en el móvil | Pendiente |
| E. Asistente | Comprar escribiendo o hablando | Pendiente |
| F. Cuenta y revisor | Guardar sus billetes en un álbum | Pendiente |

Al cerrar el bloque C habrá una primera versión completa, sin IA.

## Cómo arrancarla

Hace falta [Node.js](https://nodejs.org) 26, o la versión más reciente de Node 22 o 24.

```
cd frontend
npm install
npm start
```

Después se abre `http://localhost:4200` en el navegador.

## Tecnología

| Parte | Con qué | Estado |
|---|---|---|
| Front | Angular 22 y Bootstrap 5 | En uso |
| Back | Node.js y Express con TypeScript | Previsto |
| Base de datos | MongoDB | Previsto |
| Pagos | Stripe, en modo de prueba | Previsto |
| Asistente | CopilotKit con Gemini | Previsto |

## Documentación

- [Memoria](docs/memoria.md): el proyecto contado de principio a fin.
- [Álbum del proyecto](docs/album/README.md): una página por cada decisión importante.
- [Pantallas](docs/pantallas/README.md): cómo se ve la web.
- [UI Kit](docs/ui-kit/README.md): colores, letra y piezas.
- [Wireframes](docs/wireframes/README.md): el esqueleto, con su mapa.
- [Referencias](docs/referencias.md): estudios y guías consultados.

## Autor

Carlos Jaén. Proyecto de 2.º de Desarrollo de Aplicaciones Web (DAW).
