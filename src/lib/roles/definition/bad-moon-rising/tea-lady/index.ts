import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('tea-lady', 'en', en)
registerRoleTranslations('tea-lady', 'es', es)

const definition: RoleDefinition = {
  id: 'tea-lady',
  team: 'townsfolk',
  icon: 'flower',
  nightOrder: null,
  chaos: 25,

  initialEffects: [{ type: 'tea_lady_protection', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
