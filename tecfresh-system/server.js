const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Carpeta pública
const publicPath = path.join(__dirname, "public.html");

// Middlewares
app.use(express.static(publicPath));
app.use(express.json());

// ==========================
// OBTENER PRODUCTOS
// ==========================

app.get("/api/products", (req, res) => {

  const products = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "data/products.json"),
      "utf8"
    )
  );

  res.json(products);
});

// ==========================
// AGREGAR PRODUCTO
// ==========================

app.post("/api/products", (req, res) => {

  const filePath =
    path.join(__dirname, "data/products.json");

  const products = JSON.parse(
    fs.readFileSync(filePath, "utf8")
  );

  products.push(req.body);

  fs.writeFileSync(
    filePath,
    JSON.stringify(products, null, 2)
  );

  res.json({
    message: "Producto agregado"
  });
});

// ==========================
// ELIMINAR PRODUCTO
// ==========================

app.delete("/api/products/:id", (req, res) => {

  const filePath =
    path.join(__dirname, "data/products.json");

  let products = JSON.parse(
    fs.readFileSync(filePath, "utf8")
  );

  products = products.filter(
    p => p.id != req.params.id
  );

  fs.writeFileSync(
    filePath,
    JSON.stringify(products, null, 2)
  );

  res.json({
    message: "Producto eliminado"
  });
});

// ==========================
// RUTA PRINCIPAL
// ==========================

app.get("/", (req, res) => {

  res.sendFile(
    path.join(publicPath, "index.html")
  );

});

// ==========================
// SERVIDOR
// ==========================

app.listen(PORT, () => {

  console.log(`
Servidor corriendo:
http://localhost:${PORT}
  `);

});