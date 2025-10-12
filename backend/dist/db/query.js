import { pool } from "./drizzle/index.js";
export const query = (text, params) => pool.query(text, params);
//# sourceMappingURL=query.js.map