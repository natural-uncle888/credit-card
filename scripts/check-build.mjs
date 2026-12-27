import {access} from "node:fs/promises";
const files = ["public/index.html","public/app-v55.js","public/style.css","public/ui-v53.js","public/ui-v53.css","public/cloud.js","public/cloud.css","public/workspace-v55.css","public/manifest.json","public/service-worker.js","netlify/functions/session.mjs","netlify/functions/state.mjs","sql/001-neon-schema.sql"];
await Promise.all(files.map(path => access(path)));
console.log("v55 deploy files verified. Frontend: public/; server: Netlify Functions.");
