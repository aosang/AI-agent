import { agent } from "./agents";

async function invoke() {
  const result = await agent.invoke({
    url: "https://www.miaomaedu.com",
    times: 2
  })

  console.log(result);
  
}

invoke()