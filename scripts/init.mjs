import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync, mkdirSync } from "node:fs";
mkdirSync("data", {recursive:true});
if (!existsSync(".env")) writeFileSync(".env", "AUTH_SECRET="+randomBytes(48).toString("hex")+"\nNEXT_PUBLIC_DEMO=1\n", {mode:0o600,flag:"wx"});
