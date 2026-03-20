import { EffectDefinition } from '../../types'
import { IntentHandler, KillIntent, ExecuteIntent } from '../../../pipeline/types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('fool_protection', 'en', en)
registerEffectTranslations('fool_protection', 'es', es)

const killHandler: IntentHandler = {
  intentType: 'kill',
  priority: 10,
  appliesTo: (intent, effectPlayer) => {
    return intent.type === 'kill' && intent.targetId === effectPlayer.id
  },
  handle: (intent, effectPlayer) => {
    const kill = intent as KillIntent
    return {
      action: 'prevent',
      reason: 'fool_protection',
      stateChanges: {
        removeEffects: {
          [effectPlayer.id]: ['fool_protection'],
        },
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'effects.fool_protection.history.survived',
                params: {
                  player: effectPlayer.id,
                  source: kill.sourceId,
                },
              },
            ],
            data: {
              action: 'kill_failed',
              sourceId: kill.sourceId,
              targetId: effectPlayer.id,
              reason: 'fool_protection',
            },
          },
        ],
      },
    }
  },
}

const executeHandler: IntentHandler = {
  intentType: 'execute',
  priority: 10,
  appliesTo: (intent, effectPlayer) => {
    return intent.type === 'execute' && intent.playerId === effectPlayer.id
  },
  handle: (intent, effectPlayer) => {
    const execute = intent as ExecuteIntent
    return {
      action: 'prevent',
      reason: 'fool_protection',
      stateChanges: {
        removeEffects: {
          [effectPlayer.id]: ['fool_protection'],
        },
        entries: [
          {
            type: 'execution',
            message: [
              {
                type: 'i18n',
                key: 'effects.fool_protection.history.survivedExecution',
                params: {
                  player: effectPlayer.id,
                },
              },
            ],
            data: {
              action: 'execution_failed',
              playerId: effectPlayer.id,
              reason: 'fool_protection',
            },
          },
        ],
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'fool_protection',
  icon: 'laugh',
  defaultType: 'buff',
  handlers: [killHandler, executeHandler],
}

export default definition
