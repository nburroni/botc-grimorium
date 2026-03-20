import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('courtier_used', 'en', en)
registerEffectTranslations('courtier_used', 'es', es)

const definition: EffectDefinition = {
  id: 'courtier_used',
  icon: 'wine',
  defaultType: 'marker',
}

export default definition
