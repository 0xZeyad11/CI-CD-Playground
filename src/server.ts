import { createServer } from "node:http";
import { calculateQuote } from "./pricing.js";

const port = Number(process.env.PORT ?? 3000);

const server = createServer((request, response) => {
  if (request.method === "GET" && request.url === "/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (request.method === "GET" && request.url === "/quote-example") {
    const quote = calculateQuote({
      unitPrice: 2_500,
      quantity: 3,
      discountPercent: 10
    });

    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify(quote));
    return;
  }

  response.writeHead(404, { "content-type": "application/json" });
  response.end(JSON.stringify({ message: "Not found" }));
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
