/**
 * Reusable types for localized content found in multiple schemas
 */
export interface LocalizedMessage {
  "en-US"?: string;
  "de-DE"?: string;
  "es-ES"?: string;
  "ru-RU"?: string;
  "fr-FR"?: string;
  "it-IT"?: string;
  "pl-PL"?: string;
  "zh-Hans"?: string;
  "zh-Hant"?: string;
}

export type LocalizedOrString<T = string> = T | LocalizedMessage;

/**
 * WAR STATUS & CAMPAIGN MODELS
 */

export interface WarId {
  /** Represents the ID returned from the WarID endpoint. */
  id: number;
}

export interface WarStatus {
  /** The war season this snapshot refers to. */
  warId: number;
  /** The time this snapshot was taken. */
  time: number;
  /** This is the factor by which influence at the end of a mission is multiplied to calculate the impact on liberation */
  impactMultiplier: number;
  /** Internal identifier, purpose unknown. */
  storyBeatId32: number;
  /** A list of statuses for planets. */
  planetStatus: PlanetStatus[];
  /** A list of attacks currently ongoing. */
  planetAttacks: PlanetAttack[];
  /** A list of ongoing campaigns in the galactic war. */
  campaigns: Campaign[];
  /** A list of JointOperations. */
  jointOperations: JointOperation[];
  /** A list of ongoing PlanetEvents. */
  planetEvents: PlanetEvent[];
  /** The regions that have a status. */
  planetRegions: PlanetRegionStatus[];
}

export interface PlanetStatus {
  /** The identifier of the PlanetInfo this status refers to. */
  index: number;
  /** The faction currently owning the planet. */
  owner: number;
  /** The current health / liberation of a planet. */
  health: number;
  /** If left alone, how much the health of the planet would regenerate. */
  regenPerSecond: number;
  /** The amount of helldivers currently active on this planet. */
  players: number;
}

export interface PlanetAttack {
  /** Where the attack originates from. */
  source: number;
  /** The planet under attack. */
  target: number;
}

export interface Campaign {
  /** The identifier of this campaign. */
  id: number;
  /** The Index of the planet this campaign refers to. */
  planetIndex: number;
  /** A numerical type, indicates the type of campaign (see helldivers-2/json). */
  type: number;
  /** A numerical count, the amount of campaigns the planet has seen. */
  count: number;
  /** A numerical race, the race of the planet this campaign refers to. */
  race: number;
}

export interface JointOperation {
  id: number;
  planetIndex: number;
  hqNodeIndex: number;
}

export interface PlanetEvent {
  /** The unique identifier of this event. */
  id: number;
  /** The index of the planet. */
  planetIndex: number;
  /** A numerical identifier that indicates what type of event this is. */
  eventType: number;
  /** The identifier of the faction that owns the planet currently. */
  race: number;
  /** The current health of the event. */
  health: number;
  /** The current maximum health of the event. */
  maxHealth: number;
  /** When this event started. */
  startTime: number;
  /** When the event will end. */
  expireTime: number;
  /** The unique identifier of a related campaign. */
  campaignId: number;
  /** A list of identifiers of related joint operations. */
  jointOperationIds: number[];
}

export interface PlanetRegionStatus {
  /** The identifier of the PlanetInfo this region is on. */
  planetIndex: number;
  /** The identifier of the PlanetRegion this data refers to. */
  regionIndex: number;
  /** The current faction that controls the region. */
  owner: number;
  /** The current health / liberation of the region. */
  health: number;
  /** If left alone, how much the health of the region would regenerate. */
  regerPerSecond: number;
  /** Unknown purpose. */
  availabilityFactor: number;
  /** Whether this region is currently available to play on(?). */
  isAvailable: boolean;
  /** The amount of helldivers currently active on this planet. */
  players: number;
}

/**
 * PLANET & GEOGRAPHY MODELS
 */

export interface WarInfo {
  /** The identifier of the war season this WarInfo represents. */
  warId: number;
  /** A unix timestamp (in seconds) when this season started. */
  startDate: number;
  /** A unix timestamp (in seconds) when this season will end. */
  endDate: number;
  /** A version string indicating the minimum game client version the API supports. */
  minimumClientVersion: string;
  /** A list of planets involved in this season's war. */
  planetInfos: PlanetInfo[];
  /** A list of homeworlds for the races (factions) involved in this war. */
  homeWorlds: HomeWorld[];
  /** The regions that can be found on this planet. */
  planetRegions: PlanetRegion[];
}

export interface PlanetInfo {
  /** The numerical identifier for this planet. */
  index: number;
  /** Purpose unknown at this time. */
  settingsHash: number;
  /** A set of X/Y coordinates specifying the position of this planet on the galaxy map. */
  position: PlanetCoordinates;
  /** A list of links to other planets (supply lines). */
  waypoints: number[];
  /** The identifier of the sector this planet is located in. */
  sector: number;
  /** The 'health' of this planet, indicates how much liberation it needs to switch sides. */
  maxHealth: number;
  /** Whether this planet is currently considered active in the galactic war. */
  disabled: boolean;
  /** The identifier of the faction that initially owned this planet. */
  initialOwner: number;
}

export interface PlanetCoordinates {
  /** The X coordinate */
  x: number;
  /** The Y coordinate */
  y: number;
}

export interface HomeWorld {
  /** The identifier of the race (faction) this describes the homeworld of. */
  race: number;
  /** A list of Index identifiers. */
  planetIndices: number[];
}

export interface PlanetRegion {
  /** The index of the region's planet */
  planetIndex: number;
  /** The index of the region */
  regionIndex: number;
  /** The ID that identifies the region in the JSON files. */
  settingsHash: number;
  /** The maximum health of this region. */
  maxHealth: number;
  /** The size of the region. */
  regionSize: number;
}

export interface Planet {
  index: number;
  /** The name of the planet, as shown in game. */
  name: LocalizedOrString<string>;
  /** The name of the sector the planet is in, as shown in game. */
  sector: string;
  /** The biome this planet has. */
  biome: Biome;
  /** All Hazards that are applicable to this planet. */
  hazards: Hazard[];
  /** A hash assigned to the planet by ArrowHead, purpose unknown. */
  hash: number;
  /** The coordinates of this planet on the galactic war map. */
  position: Position;
  /** A list of Index of all the planets to which this planet is connected. */
  waypoints: number[];
  /** The maximum health pool of this planet. */
  maxHealth: number;
  /** The current planet this planet has. */
  health: number;
  /** Whether or not this planet is disabled, as assigned by ArrowHead. */
  disabled: boolean;
  /** The faction that originally owned the planet. */
  initialOwner: string;
  /** The faction that currently controls the planet. */
  currentOwner: string;
  /** How much the planet regenerates per second if left alone. */
  regenPerSecond: number;
  /** Information on the active event ongoing on this planet, if one is active. */
  event: Event | null;
  /** A set of statistics scoped to this planet. */
  statistics: Statistics;
  /** A list of Index integers that this planet is currently attacking. */
  attacking: number[];
  /** All regions on this planet, including their status (if any). */
  regions: Region[];
}

export interface Biome {
  name: string;
  description: string;
}

export interface Hazard {
  name: string;
  description: string;
}

export interface Position {
  x: number;
  y: number;
}

export interface Event {
  id: number;
  eventType: number;
  faction: string;
  health: number;
  maxHealth: number;
  /** When the event started. */
  startTime: string;
  /** When the event will end. */
  endTime: string;
  campaignId: number;
  jointOperationIds: number[];
}

export interface Region {
  id: number;
  hash: number;
  name: string | null;
  description: string | null;
  health: number | null;
  maxHealth: number;
  /** "Settlement" | "Town" | "City" | "MegaCity" */
  size: "Settlement" | "Town" | "City" | "MegaCity";
  regenPerSecond: number | null;
  availabilityFactor: number | null;
  isAvailable: boolean;
  players: number;
}

/**
 * ASSIGNMENT & MAJOR ORDER MODELS
 */

export interface Assignment {
  /** Internal identifier of this assignment. */
  id32: number;
  /** A list of numbers, how they represent progress is unknown. */
  progress: number[];
  /** The amount of seconds until this assignment expires. */
  expiresIn: number;
  /** Contains detailed information on this assignment like briefing, rewards, ... */
  setting: Setting;
}

export interface Setting {
  type: number;
  overrideTitle?: string;
  overrideBrief?: string;
  taskDescription?: string;
  tasks: Task[];
  reward?: Reward | null;
  rewards?: (Reward | null)[];
  flags?: number;
}

export interface Task {
  type: number;
  values: number[];
  valueTypes: number[];
}

export interface Reward {
  type: number;
  id32: number;
  amount: number;
}

/**
 * VERSION 2 ASSIGNMENT (Major Orders)
 */

export interface Assignment2 {
  id: number;
  progress: number[];
  title: LocalizedOrString<string>;
  briefing: LocalizedOrString<string>;
  description: LocalizedOrString<string>;
  tasks: Task2[];
  reward?: Reward2 | null;
  rewards: Reward2[];
  expiration: string;
  flags: number;
}

export interface Task2 {
  type: number;
  values: number[];
  valueTypes: number[];
}

export interface Reward2 {
  type: number;
  amount: number;
}

/**
 * STATS & NEWS MODELS
 */

export interface WarSummary {
  galaxy_stats: GalaxyStats;
  planets_stats: PlanetStats[];
}

export interface GalaxyStats {
  missionsWon: number;
  missionsLost: number;
  missionTime: number;
  bugKills: number;
  automatonKills: number;
  illuminateKills: number;
  bulletsFired: number;
  bulletsHit: number;
  timePlayed: number;
  deaths: number;
  revives: number;
  friendlies: number;
  missionSuccessRate: number;
  accurracy: number;
}

export interface PlanetStats {
  planetIndex: number;
  missionsWon: number;
  missionsLost: number;
  missionTime: number;
  bugKills: number;
  automatonKills: number;
  illuminateKills: number;
  bulletsFired: number;
  bulletsHit: number;
  timePlayed: number;
  deaths: number;
  revives: number;
  friendlies: number;
  missionSuccessRate: number;
  accurracy: number;
}

export interface NewsFeedItem {
  id: number;
  published: number;
  type: number;
  message: string;
}

export interface Dispatch {
  id: number;
  published: string;
  type: number;
  message: LocalizedOrString<string>;
}

export interface Dispatch2 {
  id: number;
  published: string;
  type: number;
  message: LocalizedOrString<string>;
}

export interface SteamNews {
  id: string;
  title: string;
  url: string;
  author: string;
  content: string;
  publishedAt: string;
}

export interface Campaign2 {
  id: number;
  planet: Planet;
  type: number;
  count: number;
  faction: string;
}

/**
 * SPACE STATION MODELS
 */

export interface SpaceStation {
  id32: number;
  planet: Planet;
  electionEnd: string;
  flags: number;
  tacticalActions: TacticalAction[];
}

export interface TacticalAction {
  id32: number;
  mediaId32: number;
  name: string;
  description: string;
  strategicDescription: string;
  status: number;
  statusExpire: string;
  costs: Cost[];
  effectIds: number[];
}

export interface Cost {
  id: string;
  itemMixId: number;
  targetValue: number;
  currentValue: number;
  deltaPerSecond: number;
  maxDonationAmmount: number;
  maxDonationPeriodSeconds: number;
}

/**
 * GLOBAL WAR MODELS (V1)
 */

export interface War {
  started: string;
  ended: string;
  now: string;
  clientVersion: string;
  factions: string[];
  impactMultiplier: number;
  statistics: Statistics;
}

export interface Statistics {
  missionsWon: number;
  missionsLost: number;
  missionTime: number;
  terminidKills: number;
  automatonKills: number;
  illuminateKills: number;
  bulletsFired: number;
  bulletsHit: number;
  timePlayed: number;
  deaths: number;
  revives: number;
  friendlies: number;
  missionSuccessRate: number;
  accuracy: number;
  playerCount?: number;
}
