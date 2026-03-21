import { RoleDefinition } from '../../../types'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'
import { registerRoleTranslations } from '../../../../i18n'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('heretic', 'en', en)
registerRoleTranslations('heretic', 'es', es)

const definition: RoleDefinition = {
  id: 'heretic',
  team: 'outsider',
  icon: 'flame',
  nightOrder: null,
  chaos: 50,

  RoleReveal: DefaultRoleReveal,
  NightAction: null,
}

export default definition
