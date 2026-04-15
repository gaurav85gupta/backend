const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://Gaurav:Gaurav123@ac-2cerki6-shard-00-00.edssbfq.mongodb.net:27017,ac-2cerki6-shard-00-01.edssbfq.mongodb.net:27017,ac-2cerki6-shard-00-02.edssbfq.mongodb.net:27017/royalcafe?ssl=true&replicaSet=atlas-pvyfwx-shard-0&authSource=admin&appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const OrderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  food: String,
  table: String,
  total: Number,
  status: { type: String, default: "Pending" },
  payment: String,
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", OrderSchema);

// Save Order
app.post("/save-order", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json({ success: true });
});

// Get Orders
app.get("/orders", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

// SETTINGS MODEL (paste after Order model)

const SettingsSchema = new mongoose.Schema({
  apiKey: String,
  sheetId: String,
  n8nUrl: String
});

const Settings = mongoose.model("Settings", SettingsSchema);

// SAVE SETTINGS
app.post("/save-settings", async (req, res) => {
  await Settings.deleteMany(); // test ke liye ek hi config
  const data = new Settings(req.body);
  await data.save();
  res.json({ success: true });
});

// GET SETTINGS
app.get("/get-settings", async (req, res) => {
  const data = await Settings.findOne();
  res.json(data);
});


// Update Status
app.post("/update-status", async (req, res) => {
  const { id, status } = req.body;
  await Order.findByIdAndUpdate(id, { status });
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Server running"));