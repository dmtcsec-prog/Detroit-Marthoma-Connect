import { Router } from "express";

const router = Router();

const BIBLE_ID = "9879dbb7cfe39e4d-01"; // World English Bible

const VERSES = [
  "JER.29.11",
  "PSA.23.1",
  "PHP.4.13",
  "JHN.3.16",
  "ROM.8.28",
  "ISA.41.10",
  "PSA.46.1",
  "GAL.5.22-23",
  "HEB.11.1",
  "2TI.1.7",
  "1CO.10.13",
  "PRO.22.6",
  "ISA.40.31",
  "JOS.1.9",
  "HEB.12.2",
  "MAT.11.28",
  "ROM.10.9",
  "PSA.119.105",
  "PRO.3.5-6",
  "EPH.6.10",
  "JAM.1.5",
  "1JN.4.8",
  "PSA.46.10",
  "MAT.6.33",
  "PHP.4.6-7",
  "ROM.12.2",
  "GAL.2.20",
  "1CO.13.4-7",
  "MAT.28.19-20",
  "2CO.5.17",
  "PSA.27.1",
];

router.get("/verse-of-the-day", async (req, res) => {
  try {
    const apiKey = process.env.BIBLE_API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: "BIBLE_API_KEY not configured" });
      return;
    }

    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
        86400000
    );
    const verseId = VERSES[dayOfYear % VERSES.length];

    const url = `https://rest.api.bible/v1/bibles/${BIBLE_ID}/verses/${verseId}?content-type=text&include-verse-numbers=false&include-titles=false&include-chapter-numbers=false`;

    const response = await fetch(url, {
      headers: { "api-key": apiKey },
    });

    if (!response.ok) {
      const text = await response.text();
      res.status(502).json({ error: "Bible API error", detail: text });
      return;
    }

    const data = (await response.json()) as {
      data: {
        id: string;
        reference: string;
        content: string;
      };
    };

    const { reference, content, id } = data.data;
    const cleanContent = content.replace(/\s+/g, " ").trim();

    res.json({
      verse: cleanContent,
      reference,
      verseId: id,
      bibleLink: `https://www.bible.com/verse-of-the-day`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: "Internal server error", detail: message });
  }
});

export default router;
