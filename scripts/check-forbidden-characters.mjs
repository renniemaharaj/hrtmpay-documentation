import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ignoredDirectories = new Set(['.git', 'dist', 'node_modules'])

function findFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return ignoredDirectories.has(entry.name) ? [] : findFiles(path)
    return entry.isFile() ? [path] : []
  })
}

const forbiddenCharacters = [
  { name: 'em dash', pattern: /\u2014/u },
  { name: 'arrow glyph', pattern: /[\u2190-\u21ff\u27f0-\u27ff\u2900-\u297f]/u },
  { name: 'emoji', pattern: /\p{Extended_Pictographic}/u },
]

const failures = []

for (const file of findFiles('.')) {
  const contents = readFileSync(file)
  if (contents.includes(0)) continue

  const lines = contents.toString('utf8').split('\n')
  lines.forEach((line, index) => {
    forbiddenCharacters.forEach(({ name, pattern }) => {
      if (pattern.test(line)) failures.push(`${file}:${index + 1} contains ${name}`)
    })
  })
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log('Content character check passed.')
}
