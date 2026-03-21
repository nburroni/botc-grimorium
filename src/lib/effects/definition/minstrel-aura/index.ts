import { EffectDefinition } from '../../types'
import { IntentHandler } from '../../../pipeline/types'
import { ExecuteIntent } from '../../../pipeline/types'
import { isAlive } from '../../../types'
import { getRole } from '../../../roles'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('minstrel_aura', 'en', en)
registerEffectTranslations('minstrel_aura', 'es', es)

const minstrelExecutionHandler: IntentHandler = {
  intentType: 'execute',
  priority: 25, // Observation tier
  appliesTo: (intent, effectPlayer, state) => {
    if (!isAlive(effectPlayer)) return false
    const exec = intent as ExecuteIntent
    // Check if the executed player is a Minion
    const executedPlayer = state.players.find(p => p.id === exec.playerId)
    if (!executedPlayer) return false
    const executedRole = getRole(executedPlayer.roleId)
    return executedRole?.team === 'minion'
  },
  handle: (_intent, effectPlayer, state) => {
    // Add poisoned effect to all other alive players (NOT the Minstrel)
    const addEffects: Record<string, Array<{ type: string; data?: Record<string, unknown>; expiresAtRound?: number }>> = {}
    const alivePlayers = state.players.filter(p => isAlive(p) && p.id !== effectPlayer.id)
    for (const p of alivePlayers) {
      addEffects[p.id] = [{
        type: 'poisoned',
        data: { source: 'minstrel' },
        expiresAtRound: state.round + 2, // "until dusk tomorrow"
      }]
    }
    return {
      action: 'allow' as const,
      stateChanges: {
        entries: [{
          type: 'effect_added' as const,
          message: [{
            type: 'i18n' as const,
            key: 'effects.minstrel_aura.history.allDrunk',
            params: { player: effectPlayer.id },
          }],
          data: {
            effectId: 'minstrel_aura',
            playerId: effectPlayer.id,
            action: 'all_drunk',
          },
        }],
        addEffects,
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'minstrel_aura',
  icon: 'music',
  defaultType: 'passive',
  handlers: [minstrelExecutionHandler],
}

export default definition
