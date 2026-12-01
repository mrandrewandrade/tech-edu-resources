import { Components, EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { activeMissionSelection } from '../mission-guide'

@EventData({ name: 'EV-FOUNDRY-BRIEFING', hitbox: { width: 48, height: 24 } })
export default class FoundryBriefing extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        this.setComponentsTop(Components.text('MISSION CONSOLE'), { width: 176 })
    }

    async onAction(player: RpgPlayer) {
        const focus = activeMissionSelection(player)
        const choice = await player.showChoices(
            focus
                ? `Foundry Keeper: ${focus.title} is active. Start with the basic skills, then build and test the final stamp.`
                : 'Foundry Keeper: Your main build is a working logo stamp. First make the logo, then prepare it, model the stamp, print it, and test the impression.',
            [
                { text: 'Start the Stamp Forge path', value: 'route' },
                { text: 'Not yet', value: 'stay' }
            ],
            { talkWith: this, fullWidth: true }
        )

        const links: Record<string, string> = {
            route: '../../../learning-worlds/pc-eng-realms.html?mission=stamp-forge'
        }
        const href = choice?.value ? links[String(choice.value)] : undefined
        if (href) player.emit('pc-eng.open-mission', { href })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
