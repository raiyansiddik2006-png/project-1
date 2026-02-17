import { UAParser } from "ua-parser-js";
import crypto from "crypto";
import { Request } from "express";

export const getUserAgentHash = (req: Request): string => {
  const uaString = req.headers["user-agent"] || "";
  const ua = new UAParser(uaString).getResult();

  const fingerprint = [
    ua.browser.name || "unknown-browser",
    ua.os.name || "unknown-os",
    ua.device.type || "desktop",
  ].join("|");

  return crypto.createHash("sha256").update(fingerprint).digest("hex");
};
