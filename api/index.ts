// Vercel Function: vercel.json sends every /api/* request here.
import { addErrorHandler, createApiApp } from "../api-app.js";

const app = createApiApp();
// Vercel overwrites X-Forwarded-For with the visitor's real IP, so it can be trusted here.
app.set("trust proxy", true);
addErrorHandler(app);

export default app;
