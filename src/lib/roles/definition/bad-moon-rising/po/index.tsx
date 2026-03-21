import { useState, useMemo } from 'react'
import { RoleDefinition } from '../../../types'
import { isAlive, hasEffect } from '../../../../types'
import { isMalfunctioning } from '../../../../effects'
import {
  useI18n,
  interpolate,
  registerRoleTranslations,
  getRoleName,
  getRoleDescription,
  getRoleTranslations,
} from '../../../../i18n'
import { getRole, getAllRoles } from '../../../index'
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
  EvilTeamReveal,
} from '../../../../../components/items'
import { Button, Icon } from '../../../../../components/atoms'
import {
  HandbackButton,
} from '../../../../../components/layouts'

import en from './i18n/en'
import es from './i18n/es'

registerRoleTranslations('po', 'en', en)
registerRoleTranslations('po', 'es', es)

type Phase =
  | 'step_list'
  // First night phases
  | 'show_minions'
  | 'select_bluffs'
  | 'show_bluffs'
  // Subsequent nights
  | 'choose_victim'       // Normal mode: pick 1 or skip
  | 'choose_victims'      // Charged mode: pick up to 3

/**
 * The Po — Demon role (Bad Moon Rising).
 *
 * First night: shown Minions, narrator selects 3 bluffs, bluffs shown.
 * Subsequent nights:
 * - Normal mode: choose 1 player to kill, OR skip (charges up, adds `po_charged`)
 * - Charged mode (has `po_charged`): choose up to 3 players to kill
 * - When the Po kills (1 or 3 targets), `po_charged` is removed
 */
const definition: RoleDefinition = {
  id: 'po',
  team: 'demon',
  icon: 'bomb',
  nightOrder: 30,
  chaos: 65,
  shouldWake: (_game, player) => isAlive(player),

  nightSteps: [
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
      icon: 'bomb',
      getLabel: (t) => t.game.stepChooseVictim,
      condition: (_game, player, state) =>
        state.round > 1 && !hasEffect(player, 'po_charged'),
      audience: 'player_choice',
    },
    {
      id: 'choose_victims',
      icon: 'bomb',
      getLabel: (t) => t.game.stepChooseVictim,
      condition: (_game, player, state) =>
        state.round > 1 && hasEffect(player, 'po_charged'),
      audience: 'player_choice',
    },
  ],

  RoleReveal: DefaultRoleReveal,

  NightAction: ({ state, player, onComplete }) => {
    const { t, language } = useI18n()
    const roleT = getRoleTranslations('po', language)
    const isFirstNight = state.round === 1
    const isCharged = hasEffect(player, 'po_charged')

    const [phase, setPhase] = useState<Phase>('step_list')
    const [showMinionsDone, setShowMinionsDone] = useState(false)
    const [selectedBluffs, setSelectedBluffs] = useState<string[]>([])
    const [selectBluffsDone, setSelectBluffsDone] = useState(false)
    const [selectedTarget, setSelectedTarget] = useState<string | null>(null)
    const [selectedTargets, setSelectedTargets] = useState<string[]>([])

    const alivePlayers = state.players.filter((p) => isAlive(p))
    const malfunctioning = isMalfunctioning(player)

    // Find minion players in the game
    const minionPlayers = useMemo(
      () =>
        state.players.filter((p) => {
          const role = getRole(p.roleId)
          return role?.team === 'minion'
        }),
      [state.players],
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

      if (isCharged) {
        return [
          {
            id: 'choose_victims',
            icon: 'bomb',
            label: roleT.chooseUpToThreeVictims,
            status: 'pending',
            audience: 'player_choice' as const,
          },
        ]
      }

      return [
        {
          id: 'choose_victim',
          icon: 'bomb',
          label: roleT.chooseVictimOrSkip,
          status: 'pending',
          audience: 'player_choice' as const,
        },
      ]
    }, [isFirstNight, isCharged, showMinionsDone, selectBluffsDone, t, roleT])

    const handleSelectStep = (stepId: string) => {
      setPhase(stepId as Phase)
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
                key: 'roles.po.history.shownMinionsAndBluffs',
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
              roleId: 'po',
              playerId: player.id,
              action: 'first_night_info',
              minionIds: minionPlayers.map((p) => p.id),
              bluffRoleIds: selectedBluffs,
            },
          },
        ],
      })
    }

    // ================================================================
    // Normal kill handler (1 target)
    // ================================================================

    const handleConfirmKill = () => {
      if (!selectedTarget) return

      const target = state.players.find((p) => p.id === selectedTarget)
      if (!target) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.po.history.choseToKill',
                params: {
                  player: player.id,
                  target: target.id,
                },
              },
            ],
            data: {
              roleId: 'po',
              playerId: player.id,
              action: 'kill',
              targetId: target.id,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // Remove po_charged if present (shouldn't be in normal mode, but safety)
        ...(isCharged && {
          removeEffects: { [player.id]: ['po_charged'] },
        }),
        // When malfunctioning, the kill intent is NOT emitted
        ...(!malfunctioning && {
          intent: {
            type: 'kill' as const,
            sourceId: player.id,
            targetId: target.id,
            cause: 'demon',
          },
        }),
      })
    }

    // ================================================================
    // Skip (charge up) handler
    // ================================================================

    const handleSkip = () => {
      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.po.history.choseToSkip',
                params: {
                  player: player.id,
                },
              },
            ],
            data: {
              roleId: 'po',
              playerId: player.id,
              action: 'skip',
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // Add po_charged effect (even when malfunctioning — the charge is
        // the player's choice, not an ability effect)
        addEffects: {
          [player.id]: [
            { type: 'po_charged', expiresAt: 'never' },
          ],
        },
      })
    }

    // ================================================================
    // Charged kill handler (up to 3 targets)
    // ================================================================

    const handleConfirmChargedKill = () => {
      if (selectedTargets.length === 0) return

      const targets = selectedTargets
        .map((id) => state.players.find((p) => p.id === id))
        .filter(Boolean)
      if (targets.length === 0) return

      onComplete({
        entries: [
          {
            type: 'night_action',
            message: [
              {
                type: 'i18n',
                key: 'roles.po.history.choseToKillMultiple',
                params: {
                  player: player.id,
                },
              },
              ...targets.flatMap((target, i) => [
                ...(i > 0 ? [{ type: 'text' as const, content: ', ' }] : [
                  { type: 'text' as const, content: ': ' },
                ]),
                { type: 'player' as const, playerId: target!.id },
              ]),
            ],
            data: {
              roleId: 'po',
              playerId: player.id,
              action: 'charged_kill',
              targetIds: selectedTargets,
              ...(malfunctioning ? { malfunctioned: true } : {}),
            },
          },
        ],
        // Remove po_charged
        removeEffects: { [player.id]: ['po_charged'] },
        // When malfunctioning, no kill intents are emitted
        ...(!malfunctioning && {
          intents: targets.map((target) => ({
            type: 'kill' as const,
            sourceId: player.id,
            targetId: target!.id,
            cause: 'demon',
          })),
        }),
      })
    }

    // ================================================================
    // Target toggle handler (multi-select for charged mode)
    // ================================================================

    const handleTargetToggle = (playerId: string) => {
      setSelectedTargets((prev) => {
        if (prev.includes(playerId)) {
          return prev.filter((id) => id !== playerId)
        } else if (prev.length < 3) {
          return [...prev, playerId]
        }
        return prev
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
          icon='bomb'
          roleName={getRoleName('po', language)}
          playerName={player.name}
          isEvil
          steps={steps}
          onSelectStep={handleSelectStep}
        />
      )
    }

    // ================================================================
    // RENDER: Show Minions (player-facing)
    // ================================================================

    if (phase === 'show_minions') {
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
              <EvilTeamReveal
                state={state}
                viewer={player}
                viewerType='demon'
              />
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
    // RENDER: Select Bluffs (narrator-facing)
    // ================================================================

    if (phase === 'select_bluffs') {
      return (
        <NarratorSetupLayout
          icon='bomb'
          roleName={getRoleName('po', language)}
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
    // RENDER: Show Bluffs (player-facing)
    // ================================================================

    if (phase === 'show_bluffs') {
      const bluffRoles = selectedBluffs.map((id) => getRole(id)).filter(Boolean)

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
    // RENDER: Choose Victim — Normal mode (1 target or skip)
    // ================================================================

    if (phase === 'choose_victim') {
      return (
        <NightActionLayout
          player={player}
          title={roleT.chooseVictimOrSkip}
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

          <div className='space-y-3'>
            <Button
              onClick={handleConfirmKill}
              disabled={!selectedTarget}
              fullWidth
              size='lg'
              variant='evil'
            >
              <Icon name='bomb' size='md' className='mr-2' />
              {t.game.confirmKill}
            </Button>

            <Button
              onClick={handleSkip}
              fullWidth
              size='lg'
              variant='outline'
            >
              <Icon name='moon' size='md' className='mr-2' />
              {roleT.skipKill}
            </Button>
          </div>
        </NightActionLayout>
      )
    }

    // ================================================================
    // RENDER: Choose Victims — Charged mode (up to 3 targets)
    // ================================================================

    return (
      <NightActionLayout
        player={player}
        title={roleT.chooseUpToThreeVictims}
        description={interpolate(t.game.selectVictim, { player: player.name })}
        audience='player_choice'
      >
        <div className='mb-2 flex justify-center'>
          <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-900/40 border border-red-500/30 text-red-300 text-xs font-bold tracking-wider uppercase'>
            <Icon name='bomb' size='xs' />
            {roleT.charged}
          </span>
        </div>

        <div className='mb-6'>
          <PlayerPickerList
            players={alivePlayers}
            selected={selectedTargets}
            onSelect={handleTargetToggle}
            selectionCount={3}
            variant='red'
          />
        </div>

        <Button
          onClick={handleConfirmChargedKill}
          disabled={selectedTargets.length === 0}
          fullWidth
          size='lg'
          variant='evil'
        >
          <Icon name='bomb' size='md' className='mr-2' />
          {t.game.confirmKill} ({selectedTargets.length}/3)
        </Button>
      </NightActionLayout>
    )
  },
}

export default definition
