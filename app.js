import express from "express";
import sequalize from "./config/db.js";
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartItemRoutes from './routes/cartItemRoutes.js';
import orderRoutes from './routes/orderRoutes.js'
const app = express();
app.use(express.json())
try {
  await sequalize.authenticate();
  console.log("Database connection has been established successfully.");
  await sequalize.sync({ alter: true }); 
  console.log("Database synced successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

app.get('/', (req, res)=>{
  res.send("Hello, world")
})

app.use('/api/users', userRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart-items', cartItemRoutes)
app.use('/api/orders', orderRoutes)

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
