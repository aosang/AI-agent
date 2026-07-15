import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';
// import {} from "@miles-rag-ai/rag-engine"

const sleep = async (ms) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(true)
    }, ms)
  })

}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/stream")
  async stream(@Res() response: Response) {
    response.setHeader("Content-Type", "text/event-stream; charset=utf-8")
    response.setHeader("Connection", "keep-alive")

    const datas = [{
      name: "张三丰"
    }, {
      name: "令狐冲"
    }, {
      name: "周伯通"
    }]

    let current = 0

    const send = async () => {
      await sleep(300)

      // SSE 每条消息需要以空行结束
      response.write(`event: Miles-Wang\n`)
      response.write(`data: ${JSON.stringify(datas[current])}\n\n`)

      current++

      if (current < datas.length) {
        await send()
      }
    }
    await send()

    // 关闭流
    response.end()
  }
}
