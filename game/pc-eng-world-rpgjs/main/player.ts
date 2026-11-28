import { RpgPlayer, type RpgPlayerHooks, Control, Components } from '@rpgjs/server'
import { emitSkillState, restoreSkillState } from './mission-guide'

const player: RpgPlayerHooks = {
    onConnected(player: RpgPlayer) {
        player.name = 'YOU'
        player.setComponentsTop(Components.text('{name}'))
        player.on('pc-eng.restore-skills', (skills: unknown) => restoreSkillState(player, skills))
        player.emit('pc-eng.request-skills')
    },
    onInput(player: RpgPlayer, { input }) {
        if (input == Control.Back) {
            player.callMainMenu()
        }
    },
    async onJoinMap(player: RpgPlayer) {
        emitSkillState(player)
        if (player.getVariable('AFTER_INTRO')) {
            return
        }
        await player.showText('The PC ENG grid is failing. Six technical skills were scattered across the outer world.')
        await player.showText('Follow the numbered trainers. Open their mission routes, complete the real challenge, capture each skill, and earn both badges.')
        await player.showText('Your first objective is 1 START. Move with WASD or the arrow keys. On a phone, use the joystick and A button.')
        player.setVariable('AFTER_INTRO', true)
    }
}

export default player
