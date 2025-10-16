import { createClient } from "./index";
const mm = createClient();
// Test auth
await mm.auth.signIn({ email: "test@gmail.com", redirectTo: "/verify" });
// Test orgs
const org = await mm.orgs.create({ name: "Test Org" });
console.log("Created org:", org);
