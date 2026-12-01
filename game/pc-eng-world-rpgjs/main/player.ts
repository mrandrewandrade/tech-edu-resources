import { RpgPlayer, type RpgPlayerHooks, Control, Components } from '@rpgjs/server'
import { ActiveMissionSelection, emitSkillState, restoreSkillState } from './mission-guide'

const player: RpgPlayerHooks = {
    onConnected(player: RpgPlayer) {
        player.name = 'YOU'
        player.setComponentsTop(Components.text('{name}'))
        player.on('pc-eng.restore-skills', (skills: unknown) => restoreSkillState(player, skills))
        player.on('pc-eng.set-active-mission', (selection: ActiveMissionSelection | null) => {
            player.setVariable('PC_ENG_ACTIVE_MISSION', selection || null)
        })
        player.on('pc-eng.transport-mission', async (request: { destination?: string } | null) => {
            if (request?.destination === 'foundry') {
                // A student may accept while the opening dialogue is still visible.
                // Close it so the new map is not left behind a blocked GUI transition.
                player.setVariable('AFTER_INTRO', true)
                player.removeGui('rpg-dialog')
                await player.changeMap('foundry')
            }
        })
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
        await player.showText('Talk to a numbered guide to accept a build. The guide opens one ordered path of basic skills, notes, and assignments. Move with arrows, WASD, or IJKL; talk with Enter, Space, or the A button.')
        player.setVariable('AFTER_INTRO', true)
    }
}

export default player
