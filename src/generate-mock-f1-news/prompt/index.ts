import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// const __dirname = new URL('.', import.meta.url).pathname
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const prompt = fs.readFileSync(path.resolve(__dirname, './prompt.md'), 'utf-8')

export function getPrompt(inputWords: string[]) {
  return prompt.replace(/{{INPUT_WORDS}}/i, `[${inputWords.join('|')}]`)
}
