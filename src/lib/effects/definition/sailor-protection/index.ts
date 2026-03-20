import { EffectDefinition } from '../../types'
import { IntentHandler, KillIntent } from '../../../pipeline/types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('sailor_protection', 'en', en)
registerEffectTranslations('sailor_protection', 'es', es)

const sailorProtectionHandler: IntentHandler = {
  intentType: 'kill',
  priority: 10, // Same as safe — standard protection priority
  appliesTo: (intent, effectPlayer) => {
    return intent.type === 'kill' && intent.targetId === effectPlayer.id
  },
  handle: (intent, effectPlayer) => {
    const kill = intent as KillIntent
    return {
      action: 'prevent',
      reason: 'sailor_protection',
      stateChanges: {
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.sailor.history.survivedKill',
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
              reason: 'sailor_protection',
            },
          },
        ],
      },
    }
  },
}

const definition: EffectDefinition = {
  id: 'sailor_protection',
  icon: 'sailboat',
  defaultType: 'buff',
  handlers: [sailorProtectionHandler],
}

export default definition
