import { useState } from 'react'
import { RoleDefinition, SetupActionProps, RoleRevealProps } from '../../../types'
import {
  useI18n,
  registerRoleTranslations,
  getRoleTranslations,
  getRoleName,
} from '../../../../i18n'
import { RoleCard } from '../../../../../components/items/RoleCard'
import { TeamBackground, CardLink } from '../../../../../components/items/TeamBackground'
import { useHandback } from '../../../../../components/context/PlayerFacingContext'
import { PlayerPickerList } from '../../../../../components/inputs'
import { Button, Icon } from '../../../../../components/atoms'
import { getRole } from '../../../../roles'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('grandmother', 'en', en)
registerRoleTranslations('grandmother', 'es', es)

/**
 * Grandmother Setup Action.
 *
 * The narrator picks a good player to be the Grandmother's grandchild.
 * The grandmother_bond effect with grandchildId and grandchildName
 * is applied to the Grandmother.
 */
function GrandmotherSetupAction({
  player,
  state,
  onComplete,
}: SetupActionProps) {
  const { t, language } = useI18n()
  const roleT = getRoleTranslations('grandmother', language)
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null)

  // Good players (townsfolk + outsider) excluding the Grandmother
  const goodPlayers = state.players.filter((p) => {
    if (p.id === player.id) return false
    const role = getRole(p.roleId)
    return role && (role.team === 'townsfolk' || role.team === 'outsider')
  })

  const handleConfirm = () => {
    if (!selectedPlayer) return
    const grandchild = state.players.find((p) => p.id === selectedPlayer)
    if (!grandchild) return

    onComplete({
      addEffects: {
        [player.id]: [
          {
            type: 'grandmother_bond',
            data: {
              grandchildId: selectedPlayer,
              grandchildName: grandchild.name,
              grandchildRoleId: grandchild.roleId,
            },
            expiresAt: 'never',
          },
        ],
      },
    })
  }

  return (
    <div className='min-h-app bg-gradient-to-b from-grimoire-purple via-grimoire-dark to-grimoire-darker flex flex-col'>
      {/* Header */}
      <div className='sticky top-0 z-10 bg-grimoire-dark/95 backdrop-blur-sm border-b border-mystic-gold/20 px-4 py-3'>
        <div className='flex items-center gap-3 max-w-lg mx-auto'>
          <div className='w-10 h-10 rounded-full bg-amber-900/30 border border-amber-700/50 flex items-center justify-center'>
            <Icon name='armchair' size='md' className='text-amber-400' />
          </div>
          <div>
            <h1 className='font-tarot text-lg text-parchment-100 tracking-wider uppercase'>
              {roleT.setupTitle}
            </h1>
            <p className='text-xs text-parchment-500'>{player.name}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 px-4 py-4 max-w-lg mx-auto w-full overflow-y-auto'>
        <div className='rounded-xl border border-amber-700/30 bg-amber-900/10 p-4 mb-4'>
          <p className='text-sm text-parchment-300'>
            {roleT.setupDescription}
          </p>
        </div>

        <h3 className='text-sm font-medium text-parchment-400 uppercase tracking-wider mb-3'>
          {roleT.chooseGrandchild}
        </h3>

        <div className='mb-6'>
          <PlayerPickerList
            players={goodPlayers}
            selected={selectedPlayer ? [selectedPlayer] : []}
            onSelect={setSelectedPlayer}
            selectionCount={1}
            variant='blue'
          />
        </div>
      </div>

      {/* Footer */}
      <div className='sticky bottom-0 bg-grimoire-dark/95 backdrop-blur-sm border-t border-mystic-gold/20 px-4 py-3'>
        <div className='max-w-lg mx-auto'>
          <Button
            onClick={handleConfirm}
            disabled={!selectedPlayer}
            fullWidth
            size='lg'
            variant='gold'
          >
            <Icon name='check' size='md' className='mr-2' />
            {t.common.confirm}
          </Button>
        </div>
      </div>
    </div>
  )
}

/**
 * Custom Role Reveal for the Grandmother.
 *
 * Shows the standard role card plus the grandchild's name.
 */
function GrandmotherRoleReveal({ player, onContinue }: RoleRevealProps) {
  const { t, language } = useI18n()
  const roleT = getRoleTranslations('grandmother', language)
  const { requestHandback } = useHandback()

  // Find the grandchild name from the grandmother_bond effect data
  const bondEffect = player.effects.find(
    (e) => e.type === 'grandmother_bond',
  )
  const grandchildName = bondEffect?.data?.grandchildName as string | undefined
  const grandchildRoleId = bondEffect?.data?.grandchildRoleId as string | undefined
  const grandchildRoleName = grandchildRoleId
    ? getRoleName(grandchildRoleId, language)
    : undefined
  const grandchildRole = grandchildRoleId ? getRole(grandchildRoleId) : undefined

  return (
    <TeamBackground teamId='townsfolk'>
      <p className='text-center text-sm uppercase tracking-widest font-semibold mb-5 text-parchment-300/80'>
        {t.common.youAreThe}
      </p>

      <RoleCard roleId='grandmother' />

      {grandchildName && (
        <div className='mt-6 rounded-xl border border-indigo-500/30 bg-indigo-900/20 p-4 text-center'>
          <p className='text-sm text-parchment-400 uppercase tracking-wider mb-1'>
            {roleT.yourGrandchildIs}
          </p>
          <div className='flex items-center justify-center gap-2 mt-1'>
            {grandchildRole && (
              <Icon name={grandchildRole.icon} size='md' className='text-indigo-300' />
            )}
            <p className='text-lg font-semibold text-parchment-100'>
              {grandchildName}
            </p>
          </div>
          {grandchildRoleName && (
            <p className='text-sm text-indigo-300 mt-1'>
              {grandchildRoleName}
            </p>
          )}
        </div>
      )}

      <CardLink onClick={() => requestHandback(onContinue)} isEvil={false}>
        {t.common.iUnderstandMyRole}
      </CardLink>
    </TeamBackground>
  )
}

const definition: RoleDefinition = {
  id: 'grandmother',
  team: 'townsfolk',
  icon: 'armchair',
  nightOrder: null, // Does not wake at night
  chaos: 30,

  RoleReveal: GrandmotherRoleReveal,
  NightAction: null,
  SetupAction: GrandmotherSetupAction,
}

export default definition
