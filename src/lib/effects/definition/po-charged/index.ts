import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('po_charged', 'en', en)
registerEffectTranslations('po_charged', 'es', es)

/**
 * Po Charged — marker effect.
 *
 * Added when the Po skips their kill (charging up).
 * On the next night, if this effect is present, the Po can kill
 * up to 3 players instead of 1. The effect is removed when the
 * Po kills (whether 1 or 3 targets).
 */
const definition: EffectDefinition = {
  id: 'po_charged',
  icon: 'bomb',
  defaultType: 'marker',
}

export default definition
