import { readFileSync } from 'node:fs'
import path from 'node:path'

const pico = {
  white: (str) => `\x1b[37m${str}\x1b[39m`,
  red: (str) => `\x1b[31m${str}\x1b[39m`,
  green: (str) => `\x1b[32m${str}\x1b[39m`,
  bgRed: (str) => `\x1b[41m${str}\x1b[49m`,
}

const msgPath = path.resolve('.git/COMMIT_EDITMSG')
const msg = readFileSync(msgPath, 'utf-8').trim()

const commitRE =
  /^(revert: )?(feat|fix|docs|dx|style|refactor|perf|test|workflow|build|ci|chore|types|wip|release)(\(.+\))?: .{1,50}/

if (!commitRE.test(msg)) {
  console.log()
  console.error(
    `  ${pico.white(pico.bgRed(' ERROR '))} ${pico.red(`invalid commit message format.`)}\n\n` +
      pico.red(
        `  Proper commit message format is required for automated changelog generation. Examples:\n\n`,
      ) +
      `    ${pico.green(`feat(compiler): add 'comments' option`)}\n` +
      `    ${pico.green(`fix(v-model): handle events on blur (close #28)`)}\n\n` +
      pico.red(`  See Angular's commit convention for more details.\n`),
  )
  process.exit(1)
}
