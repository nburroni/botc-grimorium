import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('zombuul_appeared_dead', 'en', en)
registerEffectTranslations('zombuul_appeared_dead', 'es', es)

/**
 * Zombuul Appeared Dead — marker effect.
 *
 * Indicates the Zombuul has "died" once and appears dead to players,
 * but is mechanically still alive (no `dead` effect). The narrator
 * manages the visual appearance via the grimoire.
 *
 * This marker is checked by:
 * - `zombuul_undeath` handler: if present, the handler doesn't apply
 *   (second death goes through normally)
 * - Zombuul role `shouldWake`: allows the Zombuul to wake even when
 *   "appeared dead"
 */
const definition: EffectDefinition = {
  id: 'zombuul_appeared_dead',
  icon: 'ghost',
  defaultType: 'perception',
}

export default definition
