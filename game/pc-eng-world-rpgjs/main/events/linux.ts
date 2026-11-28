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
            id: 'terminal-pulse',
            prerequisite: 'loop-logic',
            label: '5 LINUX',
            trainer: 'Mr. A',
            title: 'Linux Control Room',
            story: 'Signal Station is locked behind a dead terminal. Recover the command line and restart the control process.',
            summary: 'Use the terminal, run Python, and prepare to connect software to hardware.',
            skillName: 'Terminal Pulse',
            href: '../../../tej3-4/linux-operating-systems/index.html',
            missionHref: '../../../learning-worlds/pc-eng-realms.html?mission=region-signal-station'
        })
    }

    async onPlayerTouch(player: RpgPlayer) {
        await this.onAction(player)
    }
}
