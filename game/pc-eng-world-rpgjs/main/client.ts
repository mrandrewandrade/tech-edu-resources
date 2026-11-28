import { type RpgClientEngineHooks } from '@rpgjs/client'

const client: RpgClientEngineHooks = {
    onConnected(_engine, socket) {
        socket.on('pc-eng.open-mission', ({ href }: { href: string }) => {
            const target = new URL(href, window.location.href).href
            if (window.parent && window.parent !== window) {
                window.parent.location.href = target
                return
            }
            window.location.href = target
        })
    }
}

export default client
