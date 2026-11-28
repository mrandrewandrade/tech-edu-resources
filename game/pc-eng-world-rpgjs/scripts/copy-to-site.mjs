import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = resolve(projectRoot, '..', '..')
const source = resolve(projectRoot, 'dist')
const target = resolve(repoRoot, 'site', 'assets', 'pc-eng-world', 'rpg')

if (!target.startsWith(repoRoot + sep)) {
    throw new Error(`Refusing to write outside the repository: ${target}`)
}
if (!existsSync(resolve(source, 'index.html'))) {
    throw new Error('Build output is missing. Run the RPGJS build first.')
}

rmSync(target, { recursive: true, force: true })
mkdirSync(target, { recursive: true })
cpSync(source, target, { recursive: true })
console.log(`Copied RPGJS build to ${target}`)
