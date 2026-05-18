import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

app.get("/", (_req, res) => {
  res.json({ status: "KoloGoods backend running" });
});

// Endpoint to receive purchase triggers from contract events
app.post("/webhook/trigger_bulk_purchase", (req, res) => {
  console.log("Received bulk purchase trigger:", req.body);
  // TODO: integrate supplier procurement flow
  res.status(202).json({ accepted: true });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend listening on ${port}`));
