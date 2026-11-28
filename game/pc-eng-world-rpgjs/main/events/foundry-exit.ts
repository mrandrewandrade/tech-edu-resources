import { Components, EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'

@EventData({ name: 'EV-FOUNDRY-EXIT', hitbox: { width: 48, height: 24 } })
export default class FoundryExit extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        this.setComponentsTop(Components.text('EXIT TO WORLD'), { width: 144 })
    }

    async onAction(player: RpgPlayer) {
        await player.changeMap('simplemap')
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
