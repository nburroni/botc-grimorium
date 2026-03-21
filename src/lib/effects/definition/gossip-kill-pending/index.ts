import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('gossip_kill_pending', 'en', en)
registerEffectTranslations('gossip_kill_pending', 'es', es)

const definition: EffectDefinition = {
  id: 'gossip_kill_pending',
  icon: 'messageCircle',
  defaultType: 'pending',
}

export default definition
