import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('pacifist', 'en', en)
registerRoleTranslations('pacifist', 'es', es)

const definition: RoleDefinition = {
  id: 'pacifist',
  team: 'townsfolk',
  icon: 'bird',
  nightOrder: null,
  chaos: 20,

  initialEffects: [{ type: 'pacifist_mercy', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
