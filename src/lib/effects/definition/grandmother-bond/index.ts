import { EffectDefinition } from '../../types'
import { IntentHandler, KillIntent } from '../../../pipeline/types'
import { registerEffectTranslations } from '../../../i18n'
import { getRole } from '../../../roles'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('grandmother_bond', 'en', en)
registerEffectTranslations('grandmother_bond', 'es', es)

/**
 * Grandmother Bond observation handler.
 *
 * When the grandchild is killed by a demon, the Grandmother also dies.
 * Priority 25: observation tier — doesn't modify the kill, just piggybacks
 * an additional death onto the state changes.
 */
const grandmotherBondHandler: IntentHandler = {
  intentType: 'kill',
  priority: 25,
  appliesTo: (intent, effectPlayer) => {
    if (intent.type !== 'kill') return false
    const kill = intent as KillIntent
    // Check if the kill target is this grandmother's grandchild
    const bondEffect = effectPlayer.effects.find(
      (e) => e.type === 'grandmother_bond',
    )
    if (!bondEffect) return false
    const grandchildId = bondEffect.data?.grandchildId as string | undefined
    if (!grandchildId) return false
    return kill.targetId === grandchildId
  },
  handle: (intent, effectPlayer, state) => {
    const kill = intent as KillIntent
    // Verify the source is a demon
    const sourcePlayer = state.players.find((p) => p.id === kill.sourceId)
    if (!sourcePlayer) return { action: 'allow' }
    const sourceRole = getRole(sourcePlayer.roleId)
    if (!sourceRole || sourceRole.team !== 'demon') return { action: 'allow' }

    return {
      action: 'allow',
      stateChanges: {
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.grandmother.history.grandmotherDied',
                params: {
                  player: effectPlayer.id,
                  grandchild: kill.targetId,
                },
              },
            ],
            data: {
              roleId: 'grandmother',
              playerId: effectPlayer.id,
              action: 'grandmother_death',
              grandchildId: kill.targetId,
            },
          },
        ],
        addEffects: {
          [effectPlayer.id]: [{ type: 'dead' }],
        },
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'grandmother_bond',
  icon: 'armchair',
  defaultType: 'passive',
  handlers: [grandmotherBondHandler],
}

export default definition
