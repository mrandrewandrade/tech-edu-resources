import { EventData, RpgEvent, RpgPlayer } from '@rpgjs/server'
import { offerMission, setMissionLabel } from '../mission-guide'

@EventData({ name: 'EV-LINUX', hitbox: { width: 32, height: 16 } })
export default class LinuxGuide extends RpgEvent {
    onInit() {
        this.setGraphic('female')
        setMissionLabel(this, '5 LINUX')
    }

    async onAction(player: RpgPlayer) {
        await offerMission(this, player, {
            label: '5 LINUX',
            title: 'Linux Control Room',
            summary: 'Use the terminal, run Python, and prepare to connect software to hardware.',
            href: '../../../tej3-4/linux-operating-systems/index.html'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
