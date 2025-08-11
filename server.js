const express = require("express");
const app = express();
const JoyasRoutes = require("./routes.Joyas/routes.Joyas");
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(JoyasRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
