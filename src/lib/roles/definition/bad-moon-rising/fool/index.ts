import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('fool', 'en', en)
registerRoleTranslations('fool', 'es', es)

const definition: RoleDefinition = {
  id: 'fool',
  team: 'townsfolk',
  icon: 'laugh',
  nightOrder: null,
  chaos: 20,

  initialEffects: [{ type: 'fool_protection', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
