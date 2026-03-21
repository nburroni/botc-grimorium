import { EffectDefinition } from '../../types'
import { IntentHandler, KillIntent, Perception } from '../../../pipeline/types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('godfather_presence', 'en', en)
registerEffectTranslations('godfather_presence', 'es', es)

/**
 * Kill protection handler — prevents all night kills targeting the Godfather.
 * Same pattern as sailor_protection / safe.
 */
const godfatherProtectionHandler: IntentHandler = {
  intentType: 'kill',
  priority: 10, // Same as safe — standard protection priority
  appliesTo: (intent, effectPlayer) => {
    return intent.type === 'kill' && intent.targetId === effectPlayer.id
  },
  handle: (intent, effectPlayer) => {
    const kill = intent as KillIntent
    return {
      action: 'prevent',
      reason: 'godfather_presence',
      stateChanges: {
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.godfather.history.survivedKill',
                params: {
                  player: kill.sourceId,
                  target: effectPlayer.id,
                },
              },
            ],
            data: {
              action: 'kill_failed',
              sourceId: kill.sourceId,
              targetId: effectPlayer.id,
              reason: 'godfather_presence',
            },
          },
        ],
      },
    }
  },
}

/**
 * Godfather Presence effect.
 *
 * Provides two abilities:
 * 1. Kill protection — prevents night kills targeting the Godfather
 * 2. Misregistration — registers as an Outsider (good) to information roles
 *
 * The backup kill (Godfather kills if the Demon couldn't) is narrator-managed.
 */
const definition: EffectDefinition = {
  id: 'godfather_presence',
  icon: 'crown',
  defaultType: 'passive',
  handlers: [godfatherProtectionHandler],

  // The Godfather registers as an Outsider to information roles
  canRegisterAs: {
    teams: ['outsider'],
    alignments: ['good'],
  },

  // Perception modifier — reads perceiveAs data (configured by PerceptionConfigStep)
  perceptionModifiers: [
    {
      context: ['alignment', 'team', 'role'],
      modify: (perception, _target, _observer, _state, effectData) => {
        const overrides = effectData?.perceiveAs as
          | Partial<Perception>
          | undefined
        if (!overrides) return perception
        return { ...perception, ...overrides }
      },
    },
  ],
}

export default definition
