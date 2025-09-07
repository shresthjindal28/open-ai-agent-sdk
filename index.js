import { Agent, run } from "@openai/agents";
import { tool } from "@openai/agents";
import { z } from "zod";
import axios from "axios";

import "dotenv/config";

const getWeather = tool({
  name: "get_weather",
  description: "Get the weather for a given city",
  parameters: z.object({ city: z.string() }),
  async execute({ city }) {
    const url = `https://wttr.in/${city.toLowerCase()}?format=%C+%t`;
    const result = await axios.get(url, { responseType: "text" });
    return `The weather in ${city} is ${result.data}.`;
  },
});

const customer_service_agent = new Agent({
  name: "Customer Service Agent",
  tools: [getWeather],
  instructions:
    "You are a customer service agent. Help customers with their inquiries.",
});

async function main(query = "") {
  const result = await run(customer_service_agent, query);
  console.log("final result is ", result.finalOutput);
}

main(
  "what's the weather in New York?"
);
