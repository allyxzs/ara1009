import { createServer, type Server } from "node:http";
import { DEMO_SCENARIO, simulate, validate, type Scenario } from "./core.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA = 10090;

function json(res: import("node:http").ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA_HTML);
    } else if (url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1009", porta: PORTA });
    } else if (url === "/api/demo") {
      json(res, 200, simulate(DEMO_SCENARIO));
    } else if ((url === "/api/simulate" || url === "/api/simular") && req.method === "POST") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        try {
          const s = JSON.parse(data) as Scenario;
          const err = validate(s);
          if (err) return json(res, 400, { error: err });
          json(res, 200, simulate(s));
        } catch {
          json(res, 400, { error: "invalid JSON scenario" });
        }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
}

export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1009 Forest Lab at http://127.0.0.1:${PORTA} (local only)`));
}
