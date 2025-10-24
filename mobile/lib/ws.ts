import { Platform } from "react-native";

let socket: WebSocket | null = null;
let lastRegisterMsisdn: string | null = null;
let reconnectTimer: any = null;

// Ajuste o HOST para o IP da sua máquina se for testar no CELULAR.
const HOST = Platform.select({ web: "localhost", default: "192.168.0.147" }); // <-- troque para o IP local
const WS_URL = `ws://${HOST}:8080/ws`;

export function wsEnsure() {
  if (socket && socket.readyState === WebSocket.OPEN) return;
  if (socket && socket.readyState === WebSocket.CONNECTING) return;

  try {
    socket = new WebSocket(WS_URL);
  } catch {
    scheduleReconnect();
    return;
  }

  socket.onopen = () => {
    if (lastRegisterMsisdn) {
      wsSend({ type: "register", msisdn: lastRegisterMsisdn });
    }
  };

  socket.onmessage = (ev) => {
    try {
      const msg = JSON.parse(ev.data);
      if (msg.type === "deliver") {
        import("../store/chat").then(({ useChatStore }) => {
          const g = getStoreAccess(useChatStore);
          g.addIncoming(msg.from, msg.text, msg.ts);
        });
      }
    } catch {}
  };

  socket.onclose = scheduleReconnect;
  socket.onerror = scheduleReconnect;
}

function scheduleReconnect() {
  if (reconnectTimer) return;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    wsEnsure();
  }, 1500);
}

export function wsRegister(msisdn: string) {
  lastRegisterMsisdn = msisdn;
  wsSend({ type: "register", msisdn });
}

export function wsSend(payload: any) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    wsEnsure();
    return;
  }
  socket.send(JSON.stringify(payload));
}

function getStoreAccess(hook: any): any {
  let api: any = null;
  // Minimal proxy; in RN we don't mount a Reader component here.
  return api || { addIncoming: (_f: string, _t: string, _ts: number) => {} };
}
