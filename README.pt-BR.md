<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1009 logo"></p>

# ARA 1009 — Laboratório de Florestas

[English](README.md) · [**Português**](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Plante a floresta na tela primeiro: chuva, mistura de espécies e anos entram — curvas de carbono e biodiversidade saem.

O ARA 1009 é um pequeno laboratório de restauração. Mova os controles — chuva, espécies nativas, horizonte, sobrevivência das mudas — e veja cobertura de copa, estoque de carbono e índice de biodiversidade crescerem ano a ano num modelo logístico transparente. Compare cenários antes de gastar uma muda sequer. Tudo roda localmente; nenhum dado sai da sua máquina.

## O que faz

- **Simulador de cenários** — chuva × mistura de espécies × anos × sobrevivência, com série ano a ano.
- **Curvas de carbono e biodiversidade** — o gráfico principal, recalculado ao vivo enquanto você arrasta.
- **Veredito honesto** — prosperando / se estabelecendo / com dificuldade, a partir da copa e biodiversidade finais.
- **Interface trilíngue** — inglês (padrão), português e espanhol, preferência salva no navegador.
- **API local + CLI** — `POST /api/simulate` ou arquivo JSON de cenário para experimentos repetíveis.

## Demonstração

```console
$ ./bin/ara1009 demo
ARA 1009 — Forest Lab · demo (fictional scenario, 2026-12-17)
scenario: 1450 mm/yr · 48 species · 30 years · 120 ha · survival 82%
  year  0  canopy  18.2%  carbon   27.4 tCO2e/ha  biodiversity  19.6
  year 15  canopy  56.1%  carbon   84.6 tCO2e/ha  biodiversity  38.6
  year 30  canopy  76.5%  carbon  115.3 tCO2e/ha  biodiversity  46.5
final: canopy 76.5% · total carbon 13838.9 tCO2e · biodiversity 46.5 · verdict: thriving
```

<p align="center"><img src="assets/print.png" width="820" alt="Laboratório de Florestas screenshot"></p>

<p align="center"><img src="assets/grafico.svg" width="720" alt="Curvas da demo geradas pelo próprio código"></p>

## Como rodar

```console
./bin/ara1009 demo                           # cenário fictício da demo
./bin/ara1009 simulate exemplo/cenario.json  # seu cenário (JSON)
./bin/ara1009 grafico > assets/grafico.svg   # regenera o gráfico
./bin/ara1009 serve                          # http://127.0.0.1:10090
make check                                    # testes + diff do gráfico
```

Requer Node 22+ (type stripping nativo de TypeScript, zero dependências). O servidor escuta só em `127.0.0.1:10090`.

## API

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1009","porta":10090}` |
| `GET /api/demo` | Série ano a ano completa do cenário da demo |
| `POST /api/simulate` | `{rainfallMm, species, years, areaHa, survivalPct}` → série, valores finais e veredito |

## Testes

```console
make check
```

Os testes Node cobrem determinismo, crescimento monotônico, efeitos de chuva/espécies, validação, gráfico determinístico, API HTTP, chaves idênticas nos dicionários EN/PT/ES e READMEs interligados.

## Privacidade

Local e privado: os cenários nunca saem da sua máquina, sem requisições externas, CDNs nem telemetria; o servidor escuta só em `127.0.0.1`.

## Limites honestos

Este é um **modelo ilustrativo de ensino** (crescimento logístico de copa com coeficientes redondos), **não** um cálculo de crédito de carbono. O sequestro real depende de solo, espécies, manejo, vazamento e padrões de verificação. Não substitui engenheiro florestal, inventário florestal nem órgãos ambientais oficiais.

## Licença

MIT © 2026 allyxzs — use, faça fork, cultive algo.
