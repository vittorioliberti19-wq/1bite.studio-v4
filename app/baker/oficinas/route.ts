import { NextRequest, NextResponse } from "next/server";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";
const prefix = "/baker/oficinas";
const cookie = "office_review";
const ttl = 12 * 3600;
const db =
  "https://atxmxihxboswsewdbdgz.supabase.co/rest/v1/studio_office_review";
const ids = ["I1", "I2", "I3", "I4", "I5", "D1", "D2", "D3", "D4", "D5"];
type Row = [string, string, string];
type Layout = { doors: Record<string, Row>; confirmed: boolean };
type Doc<T> = { rev: number; content: T };
type Media = {
  photos: Record<string, string>;
  fonts: string[];
  logo: string;
  refs: object;
};
const item = process.env.OFFICE_REVIEW_TEST === "1" ? "qa" : "layout";
function config(): { password: string; token: string; apikey: string } {
  const cfg = JSON.parse(process.env.OFFICE_REVIEW_CONFIG || "{}");
  if (!cfg.password || !cfg.apikey || !cfg.token)
    throw new Error("Missing configuration");
  return cfg;
}
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy":
    "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  Vary: "Cookie",
};
function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers });
}
function html(body: string, status = 200) {
  return new NextResponse(body, {
    status,
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}
function mac(text: string) {
  return createHmac("sha256", config().token).update(text).digest("hex");
}
function session(r: NextRequest) {
  const [until, nonce, sig] = (r.cookies.get(cookie)?.value || "").split(".");
  if (!sig || sig.length !== 64 || !(Number(until) > Date.now())) return false;
  return equal(sig, mac("session:" + until + "." + nonce));
}
function equal(a: string, b: string) {
  return timingSafeEqual(
    Buffer.from(mac("cmp:" + a)),
    Buffer.from(mac("cmp:" + b)),
  );
}
function signIn(error = false) {
  return html(
    `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Oficinas · 1bite Studio</title>
 <style>*{box-sizing:border-box}body{margin:0;display:grid;place-items:center;min-height:100svh;font:16px Arial,sans-serif;color:#05392f;background:#eef4f1;padding:20px}main{background:white;padding:clamp(24px,5vw,44px);width:min(100%,435px);border-radius:16px;box-shadow:0 16px 58px #05322b0e;border-top:5px solid #008375}b{font-size:13px;letter-spacing:.6px;color:#007564}h1{font-size:28px;letter-spacing:-.9px;margin:24px 0 10px}p{line-height:1.5;color:#50635e;margin:0 0 26px}input,button{padding:14px;border-radius:7px;font:inherit;width:100%;margin-top:9px;border:1px solid #a3bcb3}button{background:#064438;border:0;color:white;font-weight:600;cursor:pointer;margin-top:18px}label{font-size:14px;font-weight:bold}small{display:block;color:#a53320;padding-top:12px}</style>
 <main><b>1bite Studio · Acceso privado</b><h1>Pasillo de oficinas</h1><p>Ingresa la contraseña para revisar los letreros y dejar tus comentarios.</p>
 <form method="post" action="${prefix}"><label>Contraseña<input type="password" name="password" autocomplete="current-password" maxlength="100" required></label>${error ? '<small role="alert">Contraseña incorrecta. Intenta de nuevo.</small>' : ""}<button>Entrar</button></form></main></html>`,
    error ? 401 : 200,
  );
}
async function request<T>(
  selector: string,
  update?: Doc<Layout>,
): Promise<Doc<T> | undefined> {
  const cfg = config();
  const response = await fetch(db + "?select=rev,content&item=eq." + selector, {
    method: update ? "PATCH" : "GET",
    headers: {
      apikey: cfg.apikey,
      "x-review-token": cfg.token,
      "content-type": "application/json",
      Prefer: "return=representation",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    body: update
      ? JSON.stringify({ ...update, changed_at: new Date().toISOString() })
      : undefined,
  });
  if (!response.ok) throw new Error("Review store unavailable");
  return (await response.json())[0];
}
function safe(value: unknown) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
export async function GET(r: NextRequest) {
  try {
    const data = r.nextUrl.searchParams.has("estado");
    if (!session(r)) return data ? json({}, 401) : signIn();
    if (data) {
      const doc = await request<Layout>(item);
      return doc ? json(doc) : json({}, 503);
    }
    const [doc, assets, template] = await Promise.all([
      request<Layout>(item),
      request<Media>("media"),
      readFile(
        path.join(process.cwd(), "app/baker/oficinas/editor.html"),
        "utf8",
      ),
    ]);
    if (!doc || !assets) throw Error();
    const m = assets.content;
    const replacements: Record<string, string> = {
      __STATE__: safe(doc),
      __REFS__: safe(m.refs),
      __PHOTOS__: safe(m.photos),
      __REG__: m.fonts[0],
      __BOLD__: m.fonts[1],
      __LOGO__: m.logo,
    };
    return html(
      template.replace(
        /__(?:STATE|REFS|PHOTOS|REG|BOLD|LOGO)__/g,
        (k) => replacements[k],
      ),
    );
  } catch {
    return html(
      "No se pudo cargar el pasillo. Intenta de nuevo en un momento.",
      503,
    );
  }
}
const failures = new Map<string, { count: number; until: number }>();
export async function POST(r: NextRequest) {
  try {
    const origin = r.headers.get("origin");
    if (
      !origin ||
      origin === "null" ||
      new URL(origin).host !== r.headers.get("host") ||
      (process.env.VERCEL_ENV === "production" &&
        origin !== "https://1bite.studio")
    )
      return json({}, 403);
    if (Number(r.headers.get("content-length")) > 16384) return json({}, 413);
    const type = r.headers.get("content-type") || "";
    if (type.startsWith("application/x-www-form-urlencoded")) {
      const key =
        r.headers.get("x-vercel-forwarded-for") ||
        r.headers.get("x-real-ip") ||
        "local";
      const now = Date.now(),
        last = failures.get(key);
      const bucket =
        last && last.until > now ? last : { until: now + 60000, count: 0 };
      if (bucket.count >= 10)
        return html("Espera un minuto antes de volver a intentar.", 429);
      const password =
        new URLSearchParams(await r.text()).get("password") || "";
      if (!equal(password, config().password)) {
        bucket.count++;
        if (failures.size >= 2000) failures.clear();
        failures.set(key, bucket);
        return signIn(true);
      }
      failures.delete(key);
      const id =
        String(now + ttl * 1000) + "." + randomBytes(18).toString("hex");
      const res = new NextResponse(null, {
        status: 303,
        headers: { ...headers, Location: prefix },
      });
      res.cookies.set(cookie, id + "." + mac("session:" + id), {
        httpOnly: true,
        sameSite: "lax",
        secure: origin.startsWith("https:"),
        path: prefix,
        maxAge: ttl,
      });
      return res;
    }
    if (!session(r)) return json({}, 401);
    if (!type.startsWith("application/json")) return json({}, 415);
    const change = await r.json();
    if (change.action === "logout") {
      const res = json({});
      res.cookies.set(cookie, "", { path: prefix, maxAge: 0 });
      return res;
    }
    const current = await request<Layout>(item);
    if (!current) return json({}, 503);
    const { rev, content } = current;
    if (change.rev !== rev) return json(current, 409);
    if (change.action === "confirm") {
      if (
        !ids.every((id) => content.doors[id][0].trim()) ||
        !content.doors.D5[1].trim()
      )
        return json({}, 422);
      content.confirmed = true;
    } else if (change.action === "reopen") {
      content.confirmed = false;
    } else if (change.action === "edit" && !content.confirmed) {
      const d = change.doors;
      if (!d || typeof d !== "object" || !Object.keys(d).length)
        return json({}, 422);
      for (const [id, v] of Object.entries(d)) {
        if (
          !ids.includes(id) ||
          !Array.isArray(v) ||
          v.length !== 3 ||
          v.some(
            (s, i) => typeof s !== "string" || s.length > [65, 85, 600][i],
          ) ||
          (id !== "D5" && v[1] !== "")
        )
          return json({}, 422);
        content.doors[id] = v as Row;
      }
    } else return json({}, 422);
    const updated = await request<Layout>(item + "&rev=eq." + rev, {
      rev: rev + 1,
      content,
    });
    if (!updated) return json(await request<Layout>(item), 409);
    return json(updated);
  } catch {
    return json({}, 503);
  }
}
