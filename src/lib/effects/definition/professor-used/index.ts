import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('professor_used', 'en', en)
registerEffectTranslations('professor_used', 'es', es)

const definition: EffectDefinition = {
  id: 'professor_used',
  icon: 'graduationCap',
  defaultType: 'marker',
}

export default definition
