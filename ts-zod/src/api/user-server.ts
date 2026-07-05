import { createServer } from 'node:http'

const app = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json")
  res.end (JSON.stringify({
    tel: 13800000000,
    name: "heyi"
  }))
})

app.listen(3000, () => {
  console.log("server is running on port 3000");
})