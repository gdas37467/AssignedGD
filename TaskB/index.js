const { GoogleGenAI } = require("@google/genai");
const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });


async function main(userInput) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: userInput,
  });


  return response.candidates[0].content.parts[0].text;
}

app.get("/app", async (req, res) => {
  try {
    const userInput = req.query.q || "Say hello"; 
    const ans = await main(userInput);
    res.send({ answer: ans });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Something went wrong" });
  }
});


app.post("/app", async (req, res) => {
  try {
    const userInput = req.body.prompt || "Say hello";
    const ans = await main(userInput);
    res.send({ answer: ans });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Something went wrong" });
  }
});

app.listen(8000, () => {
  console.log(`Server running on http://localhost:8000`);
});
