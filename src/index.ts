/**
 * Project Ediacara — Financial Sentiment Orchestrator
 * Maps real-time market sentiment to procedural classical music compositions.
 */

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		// The console calls the API Worker at its workers.dev URL.
		if (url.pathname === "/api/composition") {
			if (request.method === "OPTIONS") {
				return new Response(null, { status: 204, headers: corsHeaders() });
			}
			const ticker = url.searchParams.get("ticker") || "GLOBAL";
			const sentiment = await fetchSentiment(ticker);
			const composition = generateComposition(sentiment);
			return new Response(JSON.stringify(composition), {
				headers: {
					"Content-Type": "application/json",
					"Cache-Control": "no-store",
					...corsHeaders(),
				},
			});
		}

		return new Response("Not Found", {
			status: 404,
			headers: { "Content-Type": "text/plain; charset=utf-8" },
		});
	},
};


function corsHeaders(): HeadersInit {
	return {
		"Access-Control-Allow-Origin": "https://console.ediacara.infortts.site",
		"Access-Control-Allow-Methods": "GET, OPTIONS",
		"Access-Control-Allow-Headers": "Content-Type",
		"Vary": "Origin",
	};
}

async function fetchSentiment(ticker: string) {
	// Simulated sentiment for MVP.
	// In production, this would query Mitochondria or Alpha Vantage.
	// Range: -1.0 (Panic) to 1.0 (Euphoria)
	const hour = new Date().getHours();
	if (ticker === "NASDAQ") return 0.5; // Bullish example
	if (ticker === "WAR") return -0.9; // Extreme Fear example
	return Math.sin(hour / 4); // Periodic global sentiment
}

function generateComposition(sentiment: number) {
	let key = "C";
	let scale = "major";
	let tempo = 120;
	let instrumentation = ["piano", "violin"];
	let mood = "Neutral";

	if (sentiment <= -0.8) {
		key = "C"; scale = "minor"; tempo = 40; mood = "Panic";
		instrumentation = ["organ", "cello", "bassoon"];
	} else if (sentiment < -0.2) {
		key = "G"; scale = "minor"; tempo = 70; mood = "Fear";
		instrumentation = ["cello", "viola", "oboe"];
	} else if (sentiment > 0.8) {
		key = "E"; scale = "major"; tempo = 160; mood = "Euphoria";
		instrumentation = ["violin", "trumpet", "flute", "timpani"];
	} else if (sentiment > 0.2) {
		key = "G"; scale = "major"; tempo = 130; mood = "Greed";
		instrumentation = ["violin", "flute", "piano"];
	}

	return {
		sentiment,
		mood,
		key,
		scale,
		tempo,
		instrumentation,
		timestamp: new Date().toISOString(),
		// Procedural pattern seeds
		seed: Math.random() * 1000
	};
}
