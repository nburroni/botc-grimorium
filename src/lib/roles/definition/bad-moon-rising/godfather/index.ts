import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('godfather', 'en', en)
registerRoleTranslations('godfather', 'es', es)

const definition: RoleDefinition = {
  id: 'godfather',
  team: 'minion',
  icon: 'crown',
  nightOrder: null, // Passive — doesn't wake at night
  chaos: 40,

  initialEffects: [{ type: 'godfather_presence', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
