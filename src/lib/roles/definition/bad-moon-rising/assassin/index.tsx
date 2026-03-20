import { useState } from 'react'
import { RoleDefinition } from '../../../types'
import {
  useI18n,
  interpolate,
  registerRoleTranslations,
  getRoleName,
  getRoleTranslations,
} from '../../../../i18n'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'
import {
  NightActionLayout,
  NightStepListLayout,
} from '../../../../../components/layouts'
import type { NightStep } from '../../../../../components/layouts'
import { PlayerPickerList } from '../../../../../components/inputs'
import { Button, Icon } from '../../../../../components/atoms'
import { isAlive, hasEffect } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('assassin', 'en', en)
registerRoleTranslations('assassin', 'es', es)

const definition: RoleDefinition = {
  id: 'assassin',
  team: 'minion',
  icon: 'crosshair',
  nightOrder: 30, // After demon kills
  chaos: 40,

  shouldWake: (game, player) => {
    if (!isAlive(player)) return false
    if (hasEffect(player, 'assassin_used')) return false
    // Not first night
    const round = game.history.at(-1)?.stateAfter.round ?? 0
    return round >= 1
  },

  nightSteps: [
    {
      id: 'choose_player',
      icon: 'crosshair',
      getLabel: (t) => t.game.stepChoosePlayer,
      audience: 'narrator',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<'step_list' | 'choose_player'>(
      'step_list',
    )
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)

    const roleT = getRoleTranslations('assassin', language)
    const malfunctioning = isMalfunctioning(player)

    // Can choose any alive player
    const alivePlayers = state.players.filter((p) => isAlive(p))

    const handleConfirm = () => {
      if (!selectedTarget) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.assassin.history.assassinatedPlayer',
                params: {
                  player: player.id,
                  target: selectedTarget,
                },
              },
            ],
            data: {
              roleId: 'assassin',
              playerId: player.id,
              action: 'assassinate',
              targetId: selectedTarget,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        addEffects: {
          // Always mark as used
          [player.id]: [
            { type: 'assassin_used', expiresAt: 'never' },
          ],
        },
        // Emit force kill intent only when not malfunctioning
        ...(!malfunctioning && {
          intent: {
            type: 'kill' as const,
            sourceId: player.id,
            targetId: selectedTarget,
            cause: 'assassin',
            force: true, // Bypasses protection handlers
          },
        }),
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_player',
          icon: 'crosshair',
          label: t.game.stepChoosePlayer,
          status: 'pending',
          audience: 'narrator' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='crosshair'
          roleName={getRoleName('assassin', language)}
          playerName={player.name}
          isEvil
          steps={steps}
          onSelectStep={() => setPhase('choose_player')}
        />
      )
    }

    return (
      <NightActionLayout
        player={player}
        title={roleT.info}
        description={interpolate(roleT.selectPlayer, {
          player: player.name,
        })}
        audience="narrator"
      >
        <div className='mb-6'>
          <PlayerPickerList
            players={alivePlayers}
            selected={selectedTarget ? [selectedTarget] : []}
            onSelect={setSelectedTarget}
            selectionCount={1}
            variant='red'
          />
        </div>

        <Button
          onClick={handleConfirm}
          disabled={!selectedTarget}
          fullWidth
          size='lg'
          variant='evil'
        >
          <Icon name='crosshair' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
