import { createOpenAICompatible } from '@ai-sdk/openai-compatible'

export function createModel() {
  const { APIKEY, BASEURL, MODELID } = process.env
  if (!APIKEY || !BASEURL || !MODELID) {
    throw new Error('请完整的配置 .env 中的环境变量')
  }
  const openai = createOpenAICompatible({
    name: 'openai-compatible',
    apiKey: APIKEY,
    baseURL: BASEURL,
  })

  return openai(MODELID)
}
