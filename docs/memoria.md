# Memoria del proyecto

Última actualización: 15 de diciembre de 2026. Fase actual: diseño cerrado, antes de empezar el código.

## De dónde sale

La idea parte de una persona concreta: un hombre de 89 años con un móvil de los de llamar y una tele de las de siempre. Si mañana quisiera ir en tren a ver a alguien, ¿podría comprar el billete él solo?

Hoy, seguramente no. Y no es que le falte capacidad: las webs y las máquinas dan por hecho que ya sabes usarlas. De ahí sale [la idea](album/01-la-idea.md): una web que solo haga una cosa, vender un billete sencillo, y que la haga fácil para cualquiera.

## Cómo se usa

Se abre la web y un taquillero pregunta: «Buenos días. ¿A dónde quiere ir?». A partir de ahí hay [tres modos](album/04-tres-modos-de-comprar.md): hablar, ir paso a paso o escribir con ayuda. En los tres se ve el mismo billete, que empieza vacío y se va rellenando.

Cuando está completo, se revisa, se paga y se recibe en el teléfono, en el correo o en papel. Quien tenga cuenta lo guarda además en su álbum de viajes.

![Recorrido de una compra](wireframes/img/recorrido-de-una-compra.png)

## Cómo ha ido cambiando

**Un proyecto con otro nombre.** El anteproyecto se entregó en noviembre como «Viaje Sencillo». Ahora se llama «Compra Sencilla de Billete», que dice mejor lo que hace.

**De dos modos a tres.** Al principio eran el formulario y el asistente. El tercero apareció al ver que lo interesante no era el chat, sino [ver cómo el asistente rellena el billete](album/05-el-asistente-rellena-no-solo-charla.md).

**Del micrófono a una persona.** La primera pantalla era un micrófono enorme. Funcionaba, pero era fría. La cambié por [un taquillero](album/08-del-microfono-al-taquillero.md), que además encaja con el tema.

**De la vitrina al álbum.** Quería que los billetes se coleccionaran. «Vitrina» sonaba a trofeos, así que acabó siendo [un álbum de viajes](album/10-mi-album-de-viajes.md).

**De mucho a poco.** Al repasar las pantallas, el billete repetía la misma información. Quitarlo dejó [un 25 % menos de palabras](album/11-menos-texto-en-pantalla.md).

**Lo que se me había pasado.** Los primeros wireframes no tenían pago. Al añadirlo salieron los casos difíciles: tarjeta rechazada, aviso del banco y el peor de todos, haber cobrado y que el billete no llegue. También ahí el [QR pasó de adorno a servir para algo](album/13-un-qr-que-sirve-de-verdad.md).

## Normas que no se tocan

1. **La compra funciona sin IA.** Si el asistente falla, se sigue paso a paso.
2. **El asistente no paga.** Siempre pulsa una persona.
3. **Cada pantalla pregunta una cosa.**
4. **Se dice la verdad.** Si se ha cobrado y el billete tarda, se dice, y se avisa de que no hay que pagar otra vez.
5. **Se guarda lo mínimo.** Ni tarjetas ni grabaciones de voz.
6. **Las claves no se suben al repositorio.**

## Alcance

Respecto al anteproyecto se han añadido la cuenta con su álbum, el pago con Stripe y la pantalla del revisor. Si no llego a todo, el orden manda: primero la compra paso a paso completa, después el asistente y al final la voz.

## Lo que falta por comprobar

- El asistente con Gemini de verdad. La unión de Angular y CopilotKit solo se ha probado con un agente simulado.
- La voz en un navegador real.
- El diseño con personas mayores. Hasta ahora se apoya en guías y estudios, no en pruebas propias.
- La accesibilidad con teclado y lector de pantalla, cuando haya código.

## Uso de IA

He usado un asistente de IA para dibujar los wireframes y el UI Kit, buscar referencias, contrastar opciones y redactar esta documentación. La idea y las decisiones que recoge el álbum son mías.

## El estilo

Se llama [Cartulina](album/14-el-estilo-cartulina.md) y sale de los billetes de tren antiguos. Está explicado pieza a pieza en el [UI Kit](ui-kit/README.md).

## Siguiente paso

El nivel 1: comprar un billete paso a paso, sin IA.
