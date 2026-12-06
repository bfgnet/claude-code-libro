# Soluciones · Capítulo 8

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ejecutar

**Parte A.** Salen **8** líneas `[!!]`:

| Frase | Aviso por palabra vaga | Aviso por regla sin número |
| --- | --- | --- |
| 1. «…se confirma rápidamente» | sí («rápidamente») | sí |
| 2. «…en menos de 2 segundos» | no | no |
| 3. «…fácil de usar» | sí («fácil») | sí |
| 4. «…más de 3 reservas activas al día» | no | no |
| 5. «…las reservas, etc.» | sí («etc») | sí |
| 6. «Normalmente se cancela…» | sí («normalmente») | sí |

Las frases 2 y 4 son las únicas comprobables: llevan un número. Si
has contado menos, probablemente olvidaste el segundo aviso (el de
la regla sin número), que se aplica a las reglas pero no a los
requisitos.

**Parte B.** Genera **3** pruebas pendientes, una por encabezado
`### RF-`:

```text
test.todo("RF-01 Reservar");
test.todo("RF-02 Cancelar");
test.todo("RF-02 Consultar");
```

Fíjate en que el generador **no avisa** del identificador repetido:
quien lo avisa es `npm run requisitos` (ejercicio 4). Cada
herramienta mira una cosa.

## Ejercicio 2 · Rómpelo a propósito

No hay un número correcto: depende del agente. Una lista honesta
suele incluir algunas de estas decisiones, que **nadie le dio**:

- Si hay inicio de sesión o no.
- Dónde se guardan los datos y en qué formato.
- Qué dependencias instala (o si instala alguna).
- Si es consola, API o web.
- Cuánto dura como máximo una reserva y en qué tramos.
- Qué pasa al cancelar y quién puede hacerlo.
- Cómo se escriben las fechas y las horas.
- Cómo se llaman los errores y en qué idioma.

Lo que debes ver al repetir con «construye solo RF-01»: la lista de
decisiones propias del agente **se acorta**, porque cada una de las
anteriores la responde ahora un ejemplo de tu página. Si no se
acorta, apunta cuál sigue sin respuesta: es una pregunta abierta o
un requisito mal escrito.

## Ejercicio 3 · Completa

Una versión válida (los números son una elección; lo importante es
que el mismo número aparezca en la regla y en el ejemplo):

```text
### RF-01 Prestar un libro
Un socio se lleva un libro durante 14 días.
Ejemplo 1: Ana pide «Dune», libre → préstamo, vence en 14 días
Ejemplo 2: Ana pide «Dune», ya prestado → error «libro no disponible»
Ejemplo 3: Ana tiene 3 préstamos y pide otro → error «máximo de préstamos»
```

La petición:

```text
Quiero una aplicación para gestionar los préstamos de una biblioteca
de barrio. Todavía no he decidido los detalles.
Entrevístame con preguntas de opción múltiple hasta que puedas
rellenar docs/requisitos.md. No escribas código.
```

## Ejercicio 4 · Revisa una página ajena

Con `npm run requisitos -- plantilla/requisitos-malo.md`:

```text
[!!] línea 4: «fácil» es vago; di cuánto o con qué ejemplo
[!!] línea 4: «moderna» es vago; di cuánto o con qué ejemplo
[!!] línea 10: «etc» es vago; di cuánto o con qué ejemplo
[!!] línea 18: «razonable» es vago; di cuánto o con qué ejemplo
[!!] línea 29: «cuando sea posible» es vago; ...
[XX] «Fuera de la v1» tiene 1 elemento(s): ...
[!!] línea 18: regla sin ningún número ni ejemplo
[!!] línea 24: RF-01 Reservar no tiene ningún ejemplo de error
[XX] línea 28: RF-02 Cancelar no tiene ningún ejemplo
[XX] línea 31: el identificador RF-02 está repetido
[XX] línea 33: el ejemplo no dice «entrada → resultado»
[!!] línea 31: RF-02 Consultar no tiene ningún ejemplo de error
[!!] línea 36: una pregunta abierta se escribe «¿…?»

Fallos: 4 · Avisos: 9
```

- **Palabras vagas (5 avisos):** moderna, fácil, etc, razonable y
  «cuando sea posible». Cada una necesita un número o un ejemplo.
- **«Fuera de la v1» con una sola cosa:** el agente decidirá el resto.
- **Regla sin número (línea 18):** «un tiempo razonable» es dos
  problemas a la vez.
- **RF-01 sin ejemplo de error:** solo existe el caso feliz.
- **RF-02 Cancelar sin ejemplo:** no se puede escribir su prueba.
- **RF-02 repetido:** dos requisitos con el mismo identificador
  acabarían con pruebas ambiguas.
- **Ejemplo sin flecha (línea 33):** «resultado correcto» no es un
  resultado.
- **Pregunta abierta sin `¿…?`:** «Ninguna.» además sospechosa.

**Lo que el comprobador no ve** (basta con tres):

1. **Contradicción entre regla y ejemplo.** La regla dice «Duración
   máxima de 4 horas» y el ejemplo de RF-01 reserva de 09:00 a
   15:00, que son 6 horas, y dice «reserva creada».
2. **«Panel de estadísticas»** está dentro de la v1 y no tiene
   ningún requisito. Dentro y requisitos no coinciden.
3. **«Alta de recursos»** está dentro de la v1 y tampoco tiene
   requisito.
4. **«La gente de la oficina»** no distingue quién reserva y quién
   administra, y no dice cuántas son.
5. **«Horario de 08:00 a 20:00»** sin decir si cada día o solo los
   laborables.

## Ejercicio 5 · Reescribe

1. Una versión de cada frase:
   - «Rápida» → «Reservar responde en menos de 1 segundo con 30
     personas usando la aplicación a la vez.»
   - «Gestionar sus reservas» → tres requisitos, no uno: reservar,
     cancelar y consultar, cada uno con sus ejemplos (como RF-02,
     RF-04 y RF-05 de la referencia).
   - «Funcionar bien con muchos usuarios» → «Con 30 personas
     reservando a la vez no se pierde ninguna reserva ni se crea un
     solape.»
   - «Avisará cuando haga falta» → **«Fuera de la v1»**: los avisos
     no entran. Si entraran, habría que escribir cuándo (60 minutos
     antes), por qué canal y con qué texto, con su ejemplo.
   - «Mensajes de error claros» → «Los mensajes de error van en
     español, en una frase y sin punto final; cada requisito
     escribe el suyo entre comillas en sus ejemplos.»
2. La petición:

```text
Quiero una aplicación para reservar salas y equipos de una
oficina pequeña. Todavía no he decidido los detalles.
Entrevístame con preguntas de opción múltiple hasta que puedas
rellenar docs/requisitos.md. No escribas código.
```

   «Con todo lo necesario» es justo la frase que el agente
   interpreta por ti.

## Ejercicio 6 · Reto con entregable

### Criterios

- [ ] `npm run requisitos`: 0 fallos.
- [ ] `npm run esqueleto`: 0 fallos.
- [ ] De 3 a 8 requisitos; cada uno con un ejemplo normal, uno límite
      y uno de error.
- [ ] «Fuera de la v1» con al menos 2 cosas.
- [ ] Al menos 1 pregunta abierta, con su fecha o condición.
- [ ] `npm test` termina con `# todo` igual al número de requisitos.
- [ ] El entregable cuenta las preguntas nuevas y las decisiones que
      el agente había tomado por ti.
- [ ] `git tag` muestra `inicio` y `v1-cap08`.

### Referencia

La página de requisitos de referencia está en
`proyecto-referencia/docs/requisitos.md`. No es «la correcta»: es
una de las páginas posibles que pasa los dos comprobadores. Si la
tuya es distinta y los pasa, la tuya también vale.
