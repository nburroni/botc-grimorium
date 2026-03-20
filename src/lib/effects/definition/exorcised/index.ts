import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('exorcised', 'en', en)
registerEffectTranslations('exorcised', 'es', es)

const definition: EffectDefinition = {
  id: 'exorcised',
  icon: 'church',
  defaultType: 'nerf',
  preventsNightWake: true,
}

export default definition
