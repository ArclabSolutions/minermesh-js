import { createClient } from "./index";

const mm = createClient({ apiKey: "", baseUrl: "http://localhost:8080" });

// Test auth
const res = await mm.auth.signIn({
  email: "muezz7055@gmail.com",
  redirectTo: "/verify",
});
console.log(res);
if (!res.was_success) {
  throw new Error(res.error.error_message);
}
const verifyRes = await mm.auth.verify({ code: res.data.token });
console.log(verifyRes);
if (!verifyRes.was_success) {
  throw new Error(verifyRes.error.error_message);
}

process.exit(1);
