import { streamText } from 'ai'
import { createModel } from '../../src/llm.ts'
import { getPrompt } from './prompt/index.ts'
import vocabulary from '../../assets/generate-mock-f1-news/vocabulary.json' with { type: 'json' }
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import chalk from 'chalk'
import ora from 'ora'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const model = createModel()
const words = vocabulary.map((i) => i.word).slice(0, 2)
const sliceSize = 1
const outputFile = path.resolve(__dirname, './output.md')

export async function main() {
  try {
    console.log(chalk.cyan.bold('\n🚀 Starting LLM CLI...\n'))
    console.log(
      chalk.gray(`→ Total words: ${words.length}, Slice size: ${sliceSize}\n`)
    )

    for (let i = 0; i < words.length; i += sliceSize) {
      const slice = words.slice(i, i + sliceSize)
      const prompt = getPrompt(slice)

      console.log(
        chalk.yellowBright(
          `🧩 Batch [${i / sliceSize + 1}] — Words: ${slice.join(', ')}\n`
        )
      )

      const spinner = ora(chalk.gray('Requesting LLM...')).start()

      let res = ''
      const { textStream } = streamText({
        model,
        prompt,
      })

      spinner.succeed(chalk.green('Request successful!'))
      console.log(chalk.gray('\n--- LLM Output ---\n'))

      for await (const textPart of textStream) {
        res += textPart
        process.stdout.write(chalk.whiteBright(textPart))
      }

      appendLLMResponseToFile(res)
      console.log(chalk.gray('------------------\n'))
      // break // remove this to process all batches
    }
    console.log(chalk.green.bold('✅ Everything is successful!\n'))
  } catch (err) {
    console.error(chalk.red('❌ Error:'), err)
  }
}

function appendLLMResponseToFile(content: string) {
  fs.appendFileSync(outputFile, content + '\n---\n', { encoding: 'utf8' })
  console.log(chalk.blueBright(`\n\n📄 Output saved to: ${outputFile}\n`))
}
