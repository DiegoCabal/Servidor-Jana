import server, { connectDB } from "./server";
import colors from "colors";

const port = process.env.PORT || 4000;

async function start() {
  try {
    await connectDB();
    server.listen(port, () => {
      console.log(
        colors.bold.bgBlue(` Server running at http://localhost:${port} `)
      );
    });
  } catch (err) {
    console.error("No se pudo iniciar el servidor:", err);
    process.exit(1);
  }
}

start();
