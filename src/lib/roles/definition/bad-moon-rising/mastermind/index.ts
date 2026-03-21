import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('mastermind', 'en', en)
registerRoleTranslations('mastermind', 'es', es)

const definition: RoleDefinition = {
  id: 'mastermind',
  team: 'minion',
  icon: 'brain',
  nightOrder: null,
  chaos: 50,

  initialEffects: [{ type: 'mastermind_control', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
