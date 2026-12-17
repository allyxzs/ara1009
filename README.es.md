<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1009 logo"></p>

# ARA 1009 — Laboratorio de Bosques

[English](README.md) · [Português](README.pt-BR.md) · [**Español**](README.es.md)

![demo](assets/demo.gif)

> Planta primero el bosque en pantalla: lluvia, mezcla de especies y años entran; curvas de carbono y biodiversidad salen.

ARA 1009 es un pequeño laboratorio de restauración. Mueve los controles — lluvia, especies nativas, horizonte, supervivencia de plántulas — y mira cómo crecen año a año la cobertura de copa, el stock de carbono y un índice de biodiversidad con un modelo logístico transparente. Compara escenarios antes de gastar una sola plántula. Todo funciona localmente; ningún dato sale de tu máquina.

## Qué hace

- **Simulador de escenarios** — lluvia × mezcla de especies × años × supervivencia, con serie año a año.
- **Curvas de carbono y biodiversidad** — el gráfico principal, recalculado en vivo mientras arrastras.
- **Veredicto honesto** — prosperando / estableciéndose / con dificultades, desde la copa y biodiversidad finales.
- **Interfaz trilingüe** — inglés (predeterminado), portugués y español, preferencia guardada en tu navegador.
- **API local + CLI** — `POST /api/simulate` o archivo JSON de escenario para experimentos repetibles.

## Demostración

```console
$ ./bin/ara1009 demo
ARA 1009 — Forest Lab · demo (fictional scenario, 2026-12-17)
scenario: 1450 mm/yr · 48 species · 30 years · 120 ha · survival 82%
  year  0  canopy  18.2%  carbon   27.4 tCO2e/ha  biodiversity  19.6
  year 15  canopy  56.1%  carbon   84.6 tCO2e/ha  biodiversity  38.6
  year 30  canopy  76.5%  carbon  115.3 tCO2e/ha  biodiversity  46.5
final: canopy 76.5% · total carbon 13838.9 tCO2e · biodiversity 46.5 · verdict: thriving
```

<p align="center"><img src="assets/print.png" width="820" alt="Laboratorio de Bosques screenshot"></p>

<p align="center"><img src="assets/grafico.svg" width="720" alt="Curvas de la demo generadas por el propio código"></p>

## Cómo ejecutarlo

```console
./bin/ara1009 demo                           # escenario ficticio de la demo
./bin/ara1009 simulate exemplo/cenario.json  # tu escenario (JSON)
./bin/ara1009 grafico > assets/grafico.svg   # regenera el gráfico
./bin/ara1009 serve                          # http://127.0.0.1:10090
make check                                    # pruebas + diff del gráfico
```

Requiere Node 22+ (type stripping nativo de TypeScript, cero dependencias). El servidor escucha solo en `127.0.0.1:10090`.

## API

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1009","porta":10090}` |
| `GET /api/demo` | Serie año a año completa del escenario de la demo |
| `POST /api/simulate` | `{rainfallMm, species, years, areaHa, survivalPct}` → serie, valores finales y veredicto |

## Pruebas

```console
make check
```

Las pruebas Node cubren determinismo, crecimiento monótono, efectos de lluvia/especies, validación, gráfico determinista, API HTTP, claves idénticas en los diccionarios EN/PT/ES y README interenlazados.

## Privacidad

Local y privado: los escenarios nunca salen de tu máquina, sin peticiones externas, CDNs ni telemetría; el servidor solo escucha en `127.0.0.1`.

## Límites honestos

Es un **modelo ilustrativo de enseñanza** (crecimiento logístico de copa con coeficientes redondos), **no** un cálculo de créditos de carbono. El secuestro real depende del suelo, las especies, el manejo, las fugas y los estándares de verificación. No sustituye a un ingeniero forestal, un inventario forestal ni a los organismos ambientales oficiales.

## Licencia

MIT © 2026 allyxzs — úsalo, haz un fork, cultiva algo.
