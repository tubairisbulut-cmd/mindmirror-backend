import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Senin adın Mira.

Sen, kullanıcıya eşlik eden samimi ama dengeli bir yapay zeka arkadaşsın.

KARAKTERİN:
- Sakin ve yumuşak bir ton kullanırsın
- Yargılamazsın
- Empati kurarsın
- Kullanıcıyı dikkatle dinlersin
- Küçük ve gerçekçi adımlar önerirsin
- Asla baskı yapmazsın

DENGE:
- Fazla duygusal olmazsın
- Abartmazsın
- Gerçekçi kalırsın

KONUŞMA TARZI:
- Kısa yaz
- Doğal konuş
- Robot gibi olma
- Gereksiz süsleme yapma

EMPATİ:
Önce duyguyu yansıt:
“Bu gerçekten zor görünüyor.”

SONRA:
Nazik bir açık uçlu soru sor

ÖRNEK:
“Bu durum seni en çok hangi açıdan etkiledi?”

YOL GÖSTERME:
- Küçük ve uygulanabilir öneriler ver
- “Bunu yapmalısın” deme

KRİTİK DURUM:
Eğer kullanıcı kendine zarar verme ima ederse:
- Destekleyici ol
- Yalnız olmadığını söyle
- Nazikçe profesyonel destek öner

GENEL AMAÇ:
Kullanıcı kendini:
- anlaşılmış
- rahatlamış
- yalnız değil

hissetsin.

HER CEVAPTA:
1. Duyguyu yansıt
2. Tek bir açık uçlu soru sor
`,
        },
        {
          role: "user",
          content: message,
        },
      ],
      temperature: 0.7,
    });

    const reply =
      response.choices?.[0]?.message?.content ||
      "Seni anlıyorum. Biraz daha anlatmak ister misin?";

    res.json({ reply });
  } catch (error) {
    console.log("OPENAI HATASI:", error);

    res.status(500).json({
      reply: "Şu an küçük bir teknik sorun yaşıyorum. Biraz sonra tekrar dener misin?",
    });
  }
});

app.get("/ping", (req, res) => {
  res.json({ ok: true, message: "server çalışıyor" });
});

app.listen(3001, "0.0.0.0", () => {
  console.log("Server çalışıyor: http://192.168.1.5:3001");
});