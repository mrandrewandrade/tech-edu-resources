import { spawnSync } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const command = process.platform === 'win32'
    ? resolve(projectRoot, 'node_modules', '.bin', 'rpgjs.cmd')
    : resolve(projectRoot, 'node_modules', '.bin', 'rpgjs')

const result = spawnSync(command, ['build'], {
    cwd: projectRoot,
    env: {
        ...process.env,
        NODE_ENV: 'production',
        RPG_TYPE: 'rpg'
    },
    shell: process.platform === 'win32',
    stdio: 'inherit'
})

if (result.status !== 0) {
    process.exit(result.status ?? 1)
}

await import('./copy-to-site.mjs')
