import { createClient, LoginPayload } from "./index";

// 1. Initialize the client
const mm = createClient({
  baseURL: "http://localhost:8080",
});

console.log("Attempting to log in...");
const loginPayload: LoginPayload = {
  email: "lucas@example.com",
  password: "password123",
};

const authResponse = await mm.auth.login(loginPayload);

if (!authResponse.success) {
  console.error(
    `Login failed: ${authResponse.error.message} (Code: ${authResponse.error.status_code})`
  );
  process.exit(1);
}

mm.setAuthToken(authResponse.data.access_token);
console.log(
  `Logged in as ${authResponse.data.user.username} with access toke -> ${authResponse.data.access_token}`
);

// console.log("Creating node...");
// const nodesResponse = await mm.orgs.nodes.register({
//   ip: "192.111.22.5",
//   port: 52080,
//   name: "Test Node",
//   ip_range: "10.0.2.0-10.0.250.255",
// });
// if (!nodesResponse.success) {
//   console.error(`Failed to register node: ${nodesResponse.error.message}`);
//   process.exit(1);
// }

// console.log(
//   "Successfully registered node:",
//   JSON.stringify(nodesResponse.data, null, 2)
// );

// const findRes = await mm.orgs.nodes.find(
//   "48a93984-23c1-44cb-838e-3082bd19793a"
// );
// console.log(findRes);

const findUnregisteresRes = await mm.orgs.nodes.findUnregistered(
  "48a93984-23c1-44cb-838e-3082bd19793a"
);
console.log(findUnregisteresRes);

process.exit(1);
