import { pathToFileURL } from "node:url";
import { register } from "node:module";
import "dotenv/config";

register("ts-node/esm", pathToFileURL("./src/server.ts"));

import("./src/server.ts");
