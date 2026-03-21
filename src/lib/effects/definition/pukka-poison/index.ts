import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('pukka_poison', 'en', en)
registerEffectTranslations('pukka_poison', 'es', es)

/**
 * Pukka Poison — applied to the Pukka's target each night.
 *
 * The poisoned player's ability malfunctions (poisonsAbility: true).
 * When the Pukka acts on the next night and chooses a new target,
 * the old target's pukka_poison is removed and they die (kill intent
 * emitted by the Pukka's NightAction).
 */
const definition: EffectDefinition = {
  id: 'pukka_poison',
  icon: 'flask',
  defaultType: 'nerf',
  poisonsAbility: true,
}

export default definition
