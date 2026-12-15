# 12. Pagar con Stripe

**Fecha:** 15 dic 2026 · **Estado:** Vigente

## El problema

Faltaba el pago, y es la parte donde un fallo cuesta dinero y confianza.

## Las opciones

- Simular el pago con un botón.
- Stripe en modo de prueba.

## La decisión

Stripe en modo de prueba: tiene tarjetas ficticias y no mueve dinero. La web no ve ni guarda la tarjeta, que nunca se dicta en voz alta. El billete se crea cuando Stripe avisa al servidor, no cuando el usuario vuelve a la página.

## Lo que cuesta

Hay más casos que cuidar: tarjeta rechazada, confirmación del banco y pago hecho con el billete sin crear.

## Cómo queda

![4.1 Pagar](../wireframes/img/4-1-pagar.png)

---

[Anterior](11-menos-texto-en-pantalla.md) · [Índice](README.md) · [Siguiente](13-un-qr-que-sirve-de-verdad.md)
