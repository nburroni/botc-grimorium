import { EffectDefinition } from '../../types'
import { registerEffectTranslations } from '../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerEffectTranslations('lunatic', 'en', en)
registerEffectTranslations('lunatic', 'es', es)

/**
 * Lunatic effect — marks a player as the Lunatic.
 *
 * This is a perception effect: the Lunatic believes they are the Demon.
 * The narrator shows them false demon information (fake minions, fake bluffs).
 * Their "kill" choices each night have no mechanical effect.
 *
 * This effect has no handlers — it acts purely as a marker. The Lunatic's
 * night action UI handles the fake kill choices directly (no intent emitted).
 */
const definition: EffectDefinition = {
  id: 'lunatic',
  icon: 'brain',
  defaultType: 'perception',
}

export default definition
