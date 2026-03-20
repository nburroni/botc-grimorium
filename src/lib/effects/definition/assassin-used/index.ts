import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('assassin_used', 'en', en)
registerEffectTranslations('assassin_used', 'es', es)

const definition: EffectDefinition = {
  id: 'assassin_used',
  icon: 'crosshair',
  defaultType: 'marker',
}

export default definition
