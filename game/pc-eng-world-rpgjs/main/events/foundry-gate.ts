import { Components, EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'

@EventData({ name: 'EV-FOUNDRY-GATE', hitbox: { width: 48, height: 24 } })
export default class FoundryGate extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        this.setComponentsTop(Components.text('FOUNDRY DOOR'), { width: 152 })
    }

    async onAction(player: RpgPlayer) {
        const choice = await player.showChoices(
            'Foundry Keeper: Enter the Build Hall for mission briefings and commissioned projects?',
            [
                { text: 'Enter the Foundry', value: 'enter' },
                { text: 'Not yet', value: 'stay' }
            ],
            { talkWith: this, fullWidth: true }
        )
        if (choice?.value === 'enter') await player.changeMap('foundry')
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
