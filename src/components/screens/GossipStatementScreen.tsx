import { useI18n } from '../../lib/i18n'
import { DayActionProps } from '../../lib/pipeline/types'
import { Button, Icon, BackButton } from '../atoms'
import { MysticDivider } from '../items'

/**
 * Day action component for the Gossip's ability.
 * The narrator records whether the Gossip's public statement was true or false.
 * If true, adds gossip_kill_pending effect so the Gossip wakes at night to choose a victim.
 */
export function GossipStatementScreen({
  state,
  playerId,
  onComplete,
  onBack,
}: DayActionProps) {
  const { t } = useI18n()

  const gossip = state.players.find((p) => p.id === playerId)

  const handleTrue = () => {
    onComplete({
      entries: [
        {
          type: 'effect_added',
          message: [
            {
              type: 'i18n',
              key: 'effects.gossip_ability.history.statementTrue',
              params: { player: playerId },
            },
          ],
          data: {
            effectId: 'gossip_ability',
            playerId,
            action: 'statement_true',
          },
        },
      ],
      addEffects: {
        [playerId]: [{ type: 'gossip_kill_pending', expiresAt: 'end_of_night' }],
      },
    })
  }

  const handleFalse = () => {
    onComplete({
      entries: [
        {
          type: 'effect_added',
          message: [
            {
              type: 'i18n',
              key: 'effects.gossip_ability.history.statementFalse',
              params: { player: playerId },
            },
          ],
          data: {
            effectId: 'gossip_ability',
            playerId,
            action: 'statement_false',
          },
        },
      ],
    })
  }

  return (
    <div className='min-h-app bg-gradient-to-b from-indigo-950 via-blue-950 to-grimoire-dark flex flex-col'>
      {/* Header */}
      <div className='bg-gradient-to-b from-indigo-900/50 to-transparent px-4 py-4'>
        <div className='max-w-lg mx-auto'>
          <div className='flex items-center mb-4'>
            <BackButton onClick={onBack} />
            <span className='text-parchment-500 text-xs ml-1'>
              {t.common.back}
            </span>
          </div>

          <div className='text-center'>
            <div className='flex justify-center mb-2'>
              <Icon
                name='messageCircle'
                size='3xl'
                className='text-indigo-400 text-glow-indigo'
              />
            </div>
            <h1 className='font-tarot text-2xl text-parchment-100 tracking-widest-xl uppercase'>
              {t.game.gossipAction}
            </h1>
            <p className='text-parchment-400 text-sm'>
              {t.game.gossipActionDescription}
            </p>
            {gossip && (
              <p className='text-indigo-400 text-sm mt-1 font-medium'>
                {gossip.name}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 px-4 pb-4 max-w-lg mx-auto w-full overflow-y-auto'>
        <MysticDivider className='mb-6' />

        <p className='text-center text-parchment-300 text-sm mb-8'>
          {t.game.gossipStatementPrompt}
        </p>

        <div className='flex flex-col gap-4'>
          <Button
            onClick={handleTrue}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='check' size='md' className='mr-2' />
            {t.game.gossipStatementTrue}
          </Button>

          <Button
            onClick={handleFalse}
            fullWidth
            size='lg'
            variant='night'
          >
            <Icon name='x' size='md' className='mr-2' />
            {t.game.gossipStatementFalse}
          </Button>
        </div>
      </div>
    </div>
  )
}
