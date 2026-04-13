import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Respeecher Theo server is running");
});

app.post("/", async (req, res) => {
  try {
    const text =
      req.body?.message?.text ||
      req.body?.text ||
      "Hello";

    const response = await axios.post(
      "https://api.respeecher.com/v1/public/tts/en-rt/tts/vapi",
      {
        text: text
      },
      {
        headers: {
          "X-Api-Key": process.env.RESPEECHER_KEY,
          "X-Voice-JSON": "{\"id\":\"theo\"}",
          "Content-Type": "application/json"
        },
        responseType: "arraybuffer"
      }
    );

    res.set("Content-Type", "audio/mpeg");
    res.send(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).send("error");
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Respeecher Theo server running");
});
