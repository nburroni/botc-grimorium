import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('tinker', 'en', en)
registerRoleTranslations('tinker', 'es', es)

const definition: RoleDefinition = {
  id: 'tinker',
  team: 'outsider',
  icon: 'wrench',
  nightOrder: null,
  chaos: 15,

  initialEffects: [{ type: 'tinker_vulnerability', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
