import { useState, useMemo } from 'react'
import { RoleDefinition } from '../../../types'
import { isAlive } from '../../../../types'
import {
  useI18n,
  interpolate,
  registerRoleTranslations,
  getRoleName,
  getRoleDescription,
  getRoleTranslations,
} from '../../../../i18n'
import { getAllRoles } from '../../../index'
import { isGoodTeam } from '../../../../teams'
import { DefaultRoleReveal } from '../../../../../components/items/DefaultRoleReveal'
import {
  NightActionLayout,
  NarratorSetupLayout,
  NightStepListLayout,
  PlayerFacingScreen,
} from '../../../../../components/layouts'
import type { NightStep } from '../../../../../components/layouts'
import { PlayerPickerList, RolePickerGrid } from '../../../../../components/inputs'
import {
  StepSection,
  MysticDivider,
} from '../../../../../components/items'
import { Button, Icon } from '../../../../../components/atoms'
import {
  HandbackButton,
} from '../../../../../components/layouts'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('lunatic', 'en', en)
registerRoleTranslations('lunatic', 'es', es)

type Phase =
  | 'step_list'
  // First night phases
  | 'setup_fake_minions'
  | 'show_minions'
  | 'select_bluffs'
  | 'show_bluffs'
  // Kill phase (subsequent nights)
  | 'choose_victim'

/**
 * The Lunatic — Outsider role (BMR).
 *
 * The Lunatic thinks they are the Demon. The narrator shows them false
 * demon information (fake minions, fake bluffs) on the first night.
 * On subsequent nights, the Lunatic chooses a target to "kill", but
 * no kill intent is emitted — their choice has no mechanical effect.
 *
 * First night flow:
 * 1. Narrator selects which players to show as "fake minions" (narrator step)
 * 2. Show fake minions to Lunatic (player-facing, looks like Imp's show)
 * 3. Narrator selects 3 bluff roles (narrator step, same as Imp)
 * 4. Show bluffs to Lunatic (player-facing, same as Imp)
 *
 * Subsequent nights:
 * - Lunatic picks a target (same UI as Imp), but onComplete does NOT
 *   emit an intent — only a history entry logging their choice.
 */
const definition: RoleDefinition = {
  id: 'lunatic',
  team: 'outsider',
  icon: 'brain',
  nightOrder: 30, // Same as Imp — they "act" at the same time
  chaos: 70,

  initialEffects: [{ type: 'lunatic', expiresAt: 'never' }],

  shouldWake: (_game, player) => isAlive(player),

  nightSteps: [
    {
      id: 'setup_fake_minions',
      icon: 'users',
      getLabel: (t) => t.game.stepSelectFakeMinions,
      condition: (_game, _player, state) => state.round === 1,
      audience: 'narrator',
    },
    {
      id: 'show_minions',
      icon: 'users',
      getLabel: (t) => t.game.stepShowMinions,
      condition: (_game, _player, state) => state.round === 1,
      audience: 'player_reveal',
    },
    {
      id: 'select_bluffs',
      icon: 'shuffle',
      getLabel: (t) => t.game.stepSelectBluffs,
      condition: (_game, _player, state) => state.round === 1,
      audience: 'narrator',
    },
    {
      id: 'show_bluffs',
      icon: 'eye',
      getLabel: (t) => t.game.stepShowBluffs,
      condition: (_game, _player, state) => state.round === 1,
      audience: 'player_reveal',
    },
    {
      id: 'choose_victim',
      icon: 'flameKindling',
      getLabel: (t) => t.game.stepChooseVictim,
      condition: (_game, _player, state) => state.round > 1,
      audience: 'player_choice',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const roleT = getRoleTranslations('lunatic', language)
    const isFirstNight = state.round === 1

    const [phase, setPhase] = useState<Phase>('step_list')
    const [selectedFakeMinions, setSelectedFakeMinions] = useState<string[]>([])
    const [setupFakeMinionsDone, setSetupFakeMinionsDone] = useState(false)
    const [showMinionsDone, setShowMinionsDone] = useState(false)
    const [selectedBluffs, setSelectedBluffs] = useState<string[]>([])
    const [selectBluffsDone, setSelectBluffsDone] = useState(false)
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)

    const alivePlayers = state.players.filter((p) => isAlive(p))

    // Players that can be shown as fake minions (all players except the Lunatic)
    const fakeMinionCandidates = useMemo(
      () => state.players.filter((p) => p.id !== player.id),
      [state.players, player.id],
    )

    // Find good roles NOT in play (candidates for bluffs)
    const goodRolesNotInPlay = useMemo(() => {
      const rolesInPlay = new Set(state.players.map((p) => p.roleId))
      return getAllRoles().filter(
        (role) => isGoodTeam(role.team) && !rolesInPlay.has(role.id),
      )
    }, [state.players])

    // ================================================================
    // Step List
    // ================================================================

    const steps: NightStep[] = useMemo(() => {
      if (isFirstNight) {
        return [
          {
            id: 'setup_fake_minions',
            icon: 'users',
            label: t.game.stepSelectFakeMinions,
            status: setupFakeMinionsDone ? 'done' : 'pending',
            audience: 'narrator' as const,
          },
          {
            id: 'show_minions',
            icon: 'users',
            label: t.game.stepShowMinions,
            status: showMinionsDone ? 'done' : 'pending',
            audience: 'player_reveal' as const,
          },
          {
            id: 'select_bluffs',
            icon: 'shuffle',
            label: t.game.stepSelectBluffs,
            status: selectBluffsDone ? 'done' : 'pending',
            audience: 'narrator' as const,
          },
          {
            id: 'show_bluffs',
            icon: 'eye',
            label: t.game.stepShowBluffs,
            status: 'pending',
            audience: 'player_reveal' as const,
          },
        ]
      }

      return [
        {
          id: 'choose_victim',
          icon: 'flameKindling',
          label: t.game.stepChooseVictim,
          status: 'pending',
          audience: 'player_choice' as const,
        },
      ]
    }, [
      isFirstNight,
      setupFakeMinionsDone,
      showMinionsDone,
      selectBluffsDone,
      t,
    ])

    const handleSelectStep = (stepId: string) => {
      setPhase(stepId as Phase)
    }

    // ================================================================
    // First Night: Fake minion toggle handler
    // ================================================================

    const handleFakeMinionToggle = (playerId: string) => {
      setSelectedFakeMinions((prev) => {
        if (prev.includes(playerId)) {
          return prev.filter((id) => id !== playerId)
        }
        return [...prev, playerId]
      })
    }

    // ================================================================
    // First Night: Complete handler
    // ================================================================

    const handleFirstNightComplete = () => {
      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.lunatic.history.shownFakeInfo',
                params: {
                  player: player.id,
                },
              },
              ...selectedBluffs.flatMap((id, i) => [
                ...(i > 0 ? [{ type: 'text' as const, content: ', ' }] : []),
                { type: 'role' as const, roleId: id },
              ]),
            ],
            data: {
              roleId: 'lunatic',
              playerId: player.id,
              action: 'first_night_info',
              fakeMinionIds: selectedFakeMinions,
              bluffRoleIds: selectedBluffs,
            },
          },
        ],
      })
    }

    // ================================================================
    // Kill confirm handler (subsequent nights) — NO INTENT EMITTED
    // ================================================================

    const handleConfirmKill = () => {
      if (!selectedTarget) return

      const target = state.players.find((p) => p.id === selectedTarget)
      if (!target) return

      // The Lunatic's kill has no effect — only a history entry is logged
      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.lunatic.history.choseToKill',
                params: {
                  player: player.id,
                  target: target.id,
                },
              },
            ],
            data: {
              roleId: 'lunatic',
              playerId: player.id,
              action: 'fake_kill',
              targetId: target.id,
            },
          },
        ],
        // NO intent — the Lunatic's kill does nothing
      })
    }

    // ================================================================
    // Bluff toggle handler
    // ================================================================

    const handleBluffToggle = (roleId: string) => {
      setSelectedBluffs((prev) => {
        if (prev.includes(roleId)) {
          return prev.filter((id) => id !== roleId)
        } else if (prev.length < 3) {
          return [...prev, roleId]
        }
        return prev
      })
    }

    // ================================================================
    // RENDER: Step List
    // ================================================================

    if (phase === 'step_list') {
      return (
        <NightStepListLayout
          icon='brain'
          roleName={getRoleName('lunatic', language)}
          playerName={player.name}
          steps={steps}
          onSelectStep={handleSelectStep}
        />
      )
    }

    // ================================================================
    // RENDER: Setup Fake Minions (narrator-facing)
    // ================================================================

    if (phase === 'setup_fake_minions') {
      return (
        <NarratorSetupLayout
          icon='brain'
          roleName={getRoleName('lunatic', language)}
          playerName={player.name}
          audience='narrator'
          onShowToPlayer={() => {
            setSetupFakeMinionsDone(true)
            setPhase('step_list')
          }}
          showToPlayerDisabled={selectedFakeMinions.length === 0}
          showToPlayerLabel={t.common.confirm}
        >
          <div className='text-center mb-4'>
            <h3 className='text-lg font-semibold text-amber-200'>
              {roleT.selectFakeMinionsTitle}
            </h3>
            <p className='text-sm text-stone-400 mt-1'>
              {roleT.selectFakeMinionsDescription}
            </p>
          </div>

          <StepSection
            step={1}
            label={roleT.selectPlayersAsFakeMinions}
          >
            <PlayerPickerList
              players={fakeMinionCandidates}
              selected={selectedFakeMinions}
              onSelect={handleFakeMinionToggle}
              selectionCount={null}
              variant='red'
            />
          </StepSection>
        </NarratorSetupLayout>
      )
    }

    // ================================================================
    // RENDER: Show Fake Minions (player-facing — looks identical to Imp)
    // ================================================================

    if (phase === 'show_minions') {
      const fakeMinions = state.players.filter((p) =>
        selectedFakeMinions.includes(p.id),
      )

      return (
        <PlayerFacingScreen playerName={player.name}>
          <NightActionLayout
            player={player}
            title={roleT.demonMinionsTitle}
            description={roleT.demonMinionsDescription}
          >
            <div className='mb-6'>
              <p className='text-sm text-red-300/70 text-center font-medium mb-3'>
                {roleT.theseAreYourMinions}
              </p>
              {/* Render fake minions in the same style as EvilTeamReveal */}
              <div className='space-y-3'>
                {fakeMinions.map((p) => (
                  <div
                    key={p.id}
                    className='p-4 rounded-lg flex items-center gap-3 bg-orange-900/20 border border-orange-700/30'
                  >
                    <div className='w-10 h-10 rounded-full flex items-center justify-center bg-orange-800/30 border border-orange-600/20'>
                      <Icon
                        name='swords'
                        size='md'
                        className='text-orange-300'
                      />
                    </div>
                    <div>
                      <div className='text-parchment-100 font-medium'>
                        {p.name}
                      </div>
                      <div className='text-xs text-orange-400/70'>
                        {t.teams.minion.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <HandbackButton
              onClick={() => {
                setShowMinionsDone(true)
                setPhase('step_list')
              }}
              fullWidth
              size='lg'
              variant='evil'
            >
              <Icon name='check' size='md' className='mr-2' />
              {t.common.continue}
            </HandbackButton>
          </NightActionLayout>
        </PlayerFacingScreen>
      )
    }

    // ================================================================
    // RENDER: Select Bluffs (narrator-facing — same as Imp)
    // ================================================================

    if (phase === 'select_bluffs') {
      return (
        <NarratorSetupLayout
          icon='brain'
          roleName={getRoleName('lunatic', language)}
          playerName={player.name}
          audience='narrator'
          onShowToPlayer={() => {
            setSelectBluffsDone(true)
            setPhase('step_list')
          }}
          showToPlayerDisabled={selectedBluffs.length !== 3}
          showToPlayerLabel={t.common.confirm}
        >
          <div className='text-center mb-4'>
            <h3 className='text-lg font-semibold text-amber-200'>
              {roleT.selectBluffsTitle}
            </h3>
            <p className='text-sm text-stone-400 mt-1'>
              {roleT.selectBluffsDescription}
            </p>
          </div>

          <StepSection
            step={1}
            label={roleT.selectThreeBluffs}
            count={{
              current: selectedBluffs.length,
              max: 3,
            }}
          >
            <RolePickerGrid
              roles={goodRolesNotInPlay}
              state={state}
              selected={selectedBluffs}
              onSelect={handleBluffToggle}
              selectionCount={3}
              colorMode='team'
            />
          </StepSection>
        </NarratorSetupLayout>
      )
    }

    // ================================================================
    // RENDER: Show Bluffs (player-facing — same as Imp)
    // ================================================================

    if (phase === 'show_bluffs') {
      const bluffRoles = selectedBluffs.map((id) => {
        const allRoles = getAllRoles()
        return allRoles.find((r) => r.id === id)
      }).filter(Boolean)

      return (
        <PlayerFacingScreen playerName={player.name}>
          <NightActionLayout
            player={player}
            title={roleT.demonBluffsTitle}
            description={roleT.demonBluffsDescription}
          >
            <div className='mb-6'>
              <p className='text-sm text-red-300/70 text-center font-medium mb-3'>
                {roleT.theseAreYourBluffs}
              </p>
              <div className='grid grid-cols-1 gap-3'>
                {bluffRoles.map((role) => {
                  if (!role) return null
                  const desc = getRoleDescription(role.id, language)
                  return (
                    <div
                      key={role.id}
                      className='rounded-xl border-2 border-indigo-500/30 bg-gradient-to-b from-indigo-900/30 to-blue-900/20 p-4'
                      style={{
                        boxShadow:
                          '0 0 16px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
                      }}
                    >
                      <div className='flex items-start gap-3'>
                        {/* Role icon medallion */}
                        <div className='w-10 h-10 rounded-full bg-indigo-800/40 border border-indigo-500/30 flex items-center justify-center flex-shrink-0'>
                          <Icon
                            name={role.icon}
                            size='md'
                            className='text-indigo-300'
                          />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <div className='text-parchment-100 font-tarot tracking-wider uppercase text-sm'>
                            {getRoleName(role.id, language)}
                          </div>
                          {desc && (
                            <p className='text-xs text-parchment-400 mt-1 leading-snug'>
                              {desc}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <MysticDivider />

            <HandbackButton
              onClick={handleFirstNightComplete}
              fullWidth
              size='lg'
              variant='evil'
              className='mt-4'
            >
              <Icon name='check' size='md' className='mr-2' />
              {t.common.continue}
            </HandbackButton>
          </NightActionLayout>
        </PlayerFacingScreen>
      )
    }

    // ================================================================
    // RENDER: Choose Victim (subsequent nights — looks identical to Imp)
    // ================================================================

    return (
      <NightActionLayout
        player={player}
        title={t.game.choosePlayerToKill}
        description={interpolate(t.game.selectVictim, { player: player.name })}
        audience='player_choice'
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
          onClick={handleConfirmKill}
          disabled={!selectedTarget}
          fullWidth
          size='lg'
          variant='evil'
        >
          <Icon name='flameKindling' size='md' className='mr-2' />
          {t.game.confirmKill}
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
