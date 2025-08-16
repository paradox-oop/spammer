function randomUserAgent() {
  const userAgents = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Safari/605.1.15",
    "Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile Safari/605.1.15"
  ];
  return userAgents[Math.floor(Math.random() * userAgents.length)];
}

function randomPath() {
  const paths = ["/", "/api/health", "/about", "/docs", "/contact"];
  return paths[Math.floor(Math.random() * paths.length)];
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function pingOnce(target, userAgent, path) {
  const response = await fetch(target + path, {
    method: "GET",
    headers: {
      "User-Agent": userAgent,
      "Accept": "text/html,application/json;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9"
    }
  });
  console.log("Pinged:", target + path, "UA:", userAgent, "Status:", response.status);
  return response.status;
}

export default async function handler(req, res) {
  const target = "https://your-render-app.onrender.com"; // <<< ЗАМЕНИ на свой Render URL

  const userAgent = randomUserAgent();

  // решаем случайно, сколько запросов сделать (1, 2 или 3)
  const count = Math.floor(Math.random() * 3) + 1;

  const results = [];
  for (let i = 0; i < count; i++) {
    const path = randomPath();
    try {
      const status = await pingOnce(target, userAgent, path);
      results.push({ path, status });

      // между запросами ждем случайное время (1–5 секунд), кроме последнего
      if (i < count - 1) {
        const delay = Math.floor(Math.random() * 5000) + 1000;
        console.log("Sleeping for", delay, "ms before next request");
        await sleep(delay);
      }
    } catch (e) {
      results.push({ path, error: e.message });
    }
  }

  res.status(200).json({ ok: true, userAgent, results });
}
