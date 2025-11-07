const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/campaignDB";
mongoose.connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

const CampaignSchema = new mongoose.Schema({
  campaignName: String,
  platform: String,
  budget: Number,
  clicks: Number
});
const Campaign = mongoose.model("Campaign", CampaignSchema);

app.post("/add", async (req, res) => {
  const campaign = new Campaign(req.body);
  await campaign.save();
  res.json({ message: "Campaign added!" });
});

app.get("/list", async (req, res) => {
  const campaigns = await Campaign.find();
  res.json(campaigns);
});

// Serve static files from the React frontend app
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/frontend/build')));

  // Handle any requests that don't match the above
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/frontend/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

app.delete("/delete/:id", async (req, res) => {
  await Campaign.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted!" });
});

app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
