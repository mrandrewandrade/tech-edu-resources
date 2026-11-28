import { RpgPlayer, type RpgPlayerHooks, Control, Components } from '@rpgjs/server'

const player: RpgPlayerHooks = {
    onConnected(player: RpgPlayer) {
        player.name = 'YOU'
        player.setComponentsTop(Components.text('{name}'))
    },
    onInput(player: RpgPlayer, { input }) {
        if (input == Control.Back) {
            player.callMainMenu()
        }
    },
    async onJoinMap(player: RpgPlayer) {
        if (player.getVariable('AFTER_INTRO')) {
            return
        }
        await player.showText('Welcome to PC ENG World. Your first objective is the guide marked 1 START.')
        await player.showText('Move with WASD or the arrow keys. Stand beside a guide and press Space or Enter. On a phone, use the joystick and A button.')
        player.setVariable('AFTER_INTRO', true)
    }
}

export default player
