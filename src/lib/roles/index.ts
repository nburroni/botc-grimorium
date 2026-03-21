import { RoleDefinition, RoleId } from './types'
import Imp from './definition/imp'
import Villager from './definition/villager'
// Trouble Brewing
import Washerwoman from './definition/trouble-brewing/washerwoman'
import Librarian from './definition/trouble-brewing/librarian'
import Investigator from './definition/trouble-brewing/investigator'
import Chef from './definition/trouble-brewing/chef'
import Empath from './definition/trouble-brewing/empath'
import Monk from './definition/trouble-brewing/monk'
import Soldier from './definition/trouble-brewing/soldier'
import FortuneTeller from './definition/trouble-brewing/fortune-teller'
import Undertaker from './definition/trouble-brewing/undertaker'
import Ravenkeeper from './definition/trouble-brewing/ravenkeeper'
import Virgin from './definition/trouble-brewing/virgin'
import Slayer from './definition/trouble-brewing/slayer'
import Mayor from './definition/trouble-brewing/mayor'
import Saint from './definition/trouble-brewing/saint'
import ScarletWoman from './definition/trouble-brewing/scarlet-woman'
import Recluse from './definition/trouble-brewing/recluse'
import Poisoner from './definition/trouble-brewing/poisoner'
import Drunk from './definition/trouble-brewing/drunk'
import Butler from './definition/trouble-brewing/butler'
import Baron from './definition/trouble-brewing/baron'
import Spy from './definition/trouble-brewing/spy'
// BMR Roles
import Fool from './definition/bad-moon-rising/fool'
import TeaLady from './definition/bad-moon-rising/tea-lady'
import Pacifist from './definition/bad-moon-rising/pacifist'
import DevilsAdvocate from './definition/bad-moon-rising/devils-advocate'
import Tinker from './definition/bad-moon-rising/tinker'
import Sailor from './definition/bad-moon-rising/sailor'
import Exorcist from './definition/bad-moon-rising/exorcist'
import Innkeeper from './definition/bad-moon-rising/innkeeper'
import Gambler from './definition/bad-moon-rising/gambler'
import Grandmother from './definition/bad-moon-rising/grandmother'
import Chambermaid from './definition/bad-moon-rising/chambermaid'
import Courtier from './definition/bad-moon-rising/courtier'
import Professor from './definition/bad-moon-rising/professor'
import Assassin from './definition/bad-moon-rising/assassin'
import Gossip from './definition/bad-moon-rising/gossip'
import Moonchild from './definition/bad-moon-rising/moonchild'
import Goon from './definition/bad-moon-rising/goon'
import Minstrel from './definition/bad-moon-rising/minstrel'
import Mastermind from './definition/bad-moon-rising/mastermind'
import Godfather from './definition/bad-moon-rising/godfather'
import Lunatic from './definition/bad-moon-rising/lunatic'
import Heretic from './definition/bad-moon-rising/heretic'
// BMR Demons
import Zombuul from './definition/bad-moon-rising/zombuul'
import Pukka from './definition/bad-moon-rising/pukka'
import Shabaloth from './definition/bad-moon-rising/shabaloth'
import Po from './definition/bad-moon-rising/po'

export const ROLES: Record<RoleId, RoleDefinition> = ({
  imp: Imp,
  villager: Villager,
  washerwoman: Washerwoman,
  librarian: Librarian,
  investigator: Investigator,
  chef: Chef,
  empath: Empath,
  fortune_teller: FortuneTeller,
  undertaker: Undertaker,
  monk: Monk,
  ravenkeeper: Ravenkeeper,
  soldier: Soldier,
  virgin: Virgin,
  slayer: Slayer,
  mayor: Mayor,
  saint: Saint,
  scarlet_woman: ScarletWoman,
  recluse: Recluse,
  poisoner: Poisoner,
  drunk: Drunk,
  butler: Butler,
  baron: Baron,
  spy: Spy,
  // BMR Roles
  fool: Fool,
  'tea-lady': TeaLady,
  pacifist: Pacifist,
  'devils-advocate': DevilsAdvocate,
  tinker: Tinker,
  sailor: Sailor,
  exorcist: Exorcist,
  innkeeper: Innkeeper,
  gambler: Gambler,
  grandmother: Grandmother,
  chambermaid: Chambermaid,
  courtier: Courtier,
  professor: Professor,
  assassin: Assassin,
  gossip: Gossip,
  moonchild: Moonchild,
  goon: Goon,
  minstrel: Minstrel,
  mastermind: Mastermind,
  godfather: Godfather,
  lunatic: Lunatic,
  heretic: Heretic,
  // BMR Demons
  zombuul: Zombuul,
  pukka: Pukka,
  shabaloth: Shabaloth,
  po: Po,
}) as Record<RoleId, RoleDefinition>

// Re-export scripts module for backward compatibility
export { SCRIPTS, type ScriptId } from '../scripts'

// Get all roles sorted by night order (roles that wake at night)
export function getNightOrderRoles(): RoleDefinition[] {
  return Object.values(ROLES)
    .filter((role) => role.nightOrder !== null)
    .sort((a, b) => (a.nightOrder ?? 0) - (b.nightOrder ?? 0))
}

export function getRole(roleId: string): RoleDefinition | undefined {
  return ROLES[roleId as RoleId]
}

export function getAllRoles(): RoleDefinition[] {
  return Object.values(ROLES)
}

// Re-export distribution helpers from scripts module for backward compatibility
export {
  getRecommendedDistribution,
  type RoleDistribution,
} from '../scripts'

export * from './types'
