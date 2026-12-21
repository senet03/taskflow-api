const baseURL = "http://localhost:3000";

const routes = ["/", "/health", "/anything"];

for (const route of routes) {
  const response = await fetch(`${baseURL}${route}`);
  const data = await response.json();

  console.log(`GET ${route}`);
  console.log("Status:", response.status);
  console.log("Response:", data);
  console.log("------------------");
}