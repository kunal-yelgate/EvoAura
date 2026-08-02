import Fastify from "fastify";

const app = Fastify();

app.get("/",async () => {
    return { message: "EvoAura Backend Started 🚀"};
});

app.get("/health", async () => {
  return {
    status: "ok",
    uptime: process.uptime(),
  };
});

app.listen({ port: 3000}, (err, address) => {
    if(err) {
        console.log(err);
        process.exit(1);
    }
     console.log(`Server running at ${address}`);
});