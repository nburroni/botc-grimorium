import { RoleDefinition } from '../../../types'
import { registerRoleTranslations } from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('minstrel', 'en', en)
registerRoleTranslations('minstrel', 'es', es)

const definition: RoleDefinition = {
  id: 'minstrel',
  team: 'townsfolk',
  icon: 'music',
  nightOrder: null,
  chaos: 35,

  initialEffects: [{ type: 'minstrel_aura', expiresAt: 'never' }],

  RoleReveal: DefaultRoleReveal,

  NightAction: null,
}

export default definition
