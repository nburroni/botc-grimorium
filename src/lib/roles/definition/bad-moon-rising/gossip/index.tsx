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

registerRoleTranslations('gossip', 'en', en)
registerRoleTranslations('gossip', 'es', es)

const definition: RoleDefinition = {
  id: 'gossip',
  team: 'townsfolk',
  icon: 'messageCircle',
  nightOrder: 36,
  chaos: 30,

  initialEffects: [{ type: 'gossip_ability', expiresAt: 'never' }],

  shouldWake: (_game, player) => {
    // Only wakes when the gossip statement was true (pending kill)
    return isAlive(player) && hasEffect(player, 'gossip_kill_pending')
  },

  nightSteps: [
    {
      id: 'choose_victim',
      icon: 'skull',
      getLabel: (t) => t.game.stepChoosePlayer,
      audience: 'narrator',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const [phase, setPhase] = useState<'step_list' | 'choose_victim'>('step_list')
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)

    const roleT = getRoleTranslations('gossip', language)
    const malfunctioning = isMalfunctioning(player)

    const alivePlayers = state.players.filter(
      (p) => isAlive(p) && p.id !== player.id,
    )

    const handleConfirm = () => {
      if (!selectedTarget) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.gossip.history.killChosen',
                params: {
                  player: player.id,
                  target: selectedTarget,
                },
              },
            ],
            data: {
              roleId: 'gossip',
              playerId: player.id,
              action: 'gossip_kill',
              targetId: selectedTarget,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        removeEffects: {
          [player.id]: ['gossip_kill_pending'],
        },
        // Only kill when not malfunctioning
        ...(!malfunctioning && {
          intent: {
            type: 'kill' as const,
            sourceId: player.id,
            targetId: selectedTarget,
            cause: 'gossip',
          },
        }),
      })
    }

    // Step List Phase
    if (phase === 'step_list') {
      const steps: NightStep[] = [
        {
          id: 'choose_victim',
          icon: 'skull',
          label: t.game.stepChoosePlayer,
          status: 'pending' as const,
          audience: 'narrator' as const,
        },
      ]

      return (
        <NightStepListLayout
          icon='messageCircle'
          roleName={getRoleName('gossip', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={() => setPhase('choose_victim')}
        />
      )
    }

    return (
      <NightActionLayout
        player={player}
        title={roleT.info}
        description={interpolate(roleT.selectVictim, {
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
            variant='blue'
          />
        </div>

        <Button
          onClick={handleConfirm}
          disabled={!selectedTarget}
          fullWidth
          size='lg'
          variant='night'
        >
          <Icon name='check' size='md' className='mr-2' />
          {t.common.confirm}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
