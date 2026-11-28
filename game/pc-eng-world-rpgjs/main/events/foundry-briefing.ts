import { Components, EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'

@EventData({ name: 'EV-FOUNDRY-BRIEFING', hitbox: { width: 48, height: 24 } })
export default class FoundryBriefing extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        this.setComponentsTop(Components.text('MISSION CONSOLE'), { width: 176 })
    }

    async onAction(player: RpgPlayer) {
        const choice = await player.showChoices(
            'Foundry Keeper: The forge turns real course work into missions. Operation Lasting Impression is ready.',
            [
                { text: 'Watch the mission briefing', value: 'briefing' },
                { text: 'Open the Stamp assignment', value: 'assignment' },
                { text: 'View the mission route', value: 'route' },
                { text: 'Keep exploring the Foundry', value: 'stay' }
            ],
            { talkWith: this, fullWidth: true }
        )

        const links: Record<string, string> = {
            briefing: '../../../learning-worlds/foundry.html?mission=stamp-forge',
            assignment: '../../../design-fabrication/04-3d-printing/logo-stamp-mission.html',
            route: '../../../learning-worlds/pc-eng-realms.html?mission=stamp-forge'
        }
        const href = choice?.value ? links[String(choice.value)] : undefined
        if (href) player.emit('pc-eng.open-mission', { href })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
