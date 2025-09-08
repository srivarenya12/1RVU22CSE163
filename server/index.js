import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";

const app = express();
app.use(cors());
app.use(express.json());

const urlDatabase = {}; 


app.post("/api/shorten", (req, res) => {
  const { originalUrl } = req.body;
  if (!originalUrl) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortId = nanoid(6);
  urlDatabase[shortId] = originalUrl;

  res.json({ shortUrl: `http://localhost:4000/${shortId}` });
});

app.get("/:shortId", (req, res) => {
  const { shortId } = req.params;
  const originalUrl = urlDatabase[shortId];

  if (originalUrl) {
    res.redirect(originalUrl);
  } else {
    res.status(404).send("URL not found");
  }
});

app.listen(4000, () => {
  console.log("✅ Server running on http://localhost:4000");
});
