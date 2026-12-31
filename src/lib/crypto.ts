import crypto from "crypto";

const SESSION_COOKIE_NAME = "picnic_box_session";

function getSessionSecret(): string {
  return (
    process.env.PICNIC_SESSION_SECRET ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "picnic-lunchbox-local-dev-secret"
  );
}

/**
 * Hashes a user PIN using Node scrypt with a random 16-byte salt.
 * Stored in `boxes.pin_hash` as `scrypt:<saltHex>:<hashHex>`.
 */
export function hashPin(pin: string): string {
  const normalized = pin.trim();
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(normalized, salt, 32).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPin(pin: string, storedHash: string): boolean {
  const normalized = pin.trim();
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, expectedHex] = parts;
  const derived = crypto.scryptSync(normalized, salt, 32);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export interface BoxSessionPayload {
  boxId: string;
  iat: number;
}

export function createSessionToken(boxId: string): string {
  const payload: BoxSessionPayload = { boxId, iat: Date.now() };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): BoxSessionPayload | null {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot === -1) return null;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as BoxSessionPayload;
    if (!parsed?.boxId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export { SESSION_COOKIE_NAME };
