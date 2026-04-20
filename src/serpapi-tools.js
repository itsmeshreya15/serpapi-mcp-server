import axios from "axios";

export async function GoogleSearch(input) {
  try {
    const { query, location = "India", limit = 10 } = input;

    const response = await axios.get("https://serpapi.com/search", {
      params: {
        q: query,
        location,
        hl: "en",
        gl: "in",
        api_key: process.env.SERPAPI_API_KEY,
        num: limit
      }
    });

    const results = response.data.organic_results || [];

    return {
      summary: {
        engine: "google",
        query,
        results: results.length
      },
      json: results.map((r) => ({
        title: r.title,
        link: r.link,
        snippet: r.snippet
      }))
    };
  } catch (error) {
    return {
      error: "Search failed",
      details: error.message
    };
  }
}