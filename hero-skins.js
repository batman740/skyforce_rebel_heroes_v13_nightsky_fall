/* === SKYFORCE: REBEL HEROES — HERO SKINS SYSTEM (24 HEROES × 5 RARITY OUTFITS = 120 SKINS) === */

const HERO_SKIN_DEFS = [
  {
    heroId: 'forge_knight', heroName: 'Ember Paladin',
    outfits: [
      { slug: 'classic',  name: 'Ember Paladin Classic Armor',         rarity: 'common',    c: '#b91c1c', c2: '#f59e0b', c3: '#38bdf8', aura: null,      source: 'Default Starter / Collection', desc: 'Original Mark VII crimson and gold titanium alloy armor.' },
      { slug: 'shadow',   name: 'Ember Paladin Dark Shadow Armor',     rarity: 'rare',      c: '#18181b', c2: '#475569', c3: '#ef4444', aura: '#ef4444', source: 'Standard Crate / Lucky Spin',  desc: 'Stealth obsidian recon plating with crimson telemetry optics.' },
      { slug: 'cosmic',   name: 'Ember Paladin Cosmic Armor',          rarity: 'epic',      c: '#1e1b4b', c2: '#38bdf8', c3: '#67e8f9', aura: '#38bdf8', source: 'Premium Crate / Lucky Spin',   desc: 'Deep-space pressurized nanotech shell tuned for orbital warfare.' },
      { slug: 'golden',   name: 'Ember Paladin Golden Armor',          rarity: 'legendary', c: '#d97706', c2: '#fef08a', c3: '#38bdf8', aura: '#f5c242', source: 'Legendary Crate / Lucky Spin', desc: 'Midas-titanium Mark VII armor gleaming with solar arc trim.' },
      { slug: 'mythic',   name: 'Ember Paladin Ultimate Mythic Armor', rarity: 'mythic',    c: '#4c0519', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Uru-forged celestial Destroyer chassis radiating astral energy.' }
    ]
  },
  {
    heroId: 'liberty_guard', heroName: 'Aegis Vanguard',
    outfits: [
      { slug: 'classic',  name: 'Aegis Vanguard Classic Suit',         rarity: 'common',    c: '#1d4ed8', c2: '#dc2626', c3: '#e2e8f0', aura: null,      source: 'Starter Issue',                desc: 'Iconic star-spangled vanguard uniform.' },
      { slug: 'stealth',  name: 'Aegis Vanguard Stealth Suit',         rarity: 'rare',      c: '#0f172a', c2: '#475569', c3: '#38bdf8', aura: '#38bdf8', source: 'Standard Crate / Collection',  desc: 'Navy covert strike uniform used for silent Citadel infiltration.' },
      { slug: 'battle',   name: 'Aegis Vanguard Battle Commander Suit',rarity: 'epic',      c: '#1e3a8a', c2: '#991b1b', c3: '#f5c242', aura: '#60a5fa', source: 'Premium Crate / Lucky Spin',   desc: 'Reinforced Ironhold scale-mail armor built for siege lines.' },
      { slug: 'golden',   name: 'Aegis Vanguard Golden Kaelithium Suit',rarity: 'legendary', c: '#1e293b', c2: '#f5c242', c3: '#fef08a', aura: '#f5c242', source: 'Legendary Crate / Lucky Spin', desc: 'Ceremonial Kaelithan-gilded vanguard armor with golden star crest.' },
      { slug: 'mythic',   name: 'Aegis Vanguard Mythic Cosmic Suit',   rarity: 'mythic',    c: '#312e81', c2: '#e879f9', c3: '#38bdf8', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Multiversal Chosen Sovereign armor imbued with Skybridge radiance.' }
    ]
  },
  {
    heroId: 'stormbringer', heroName: 'Tempest Lord',
    outfits: [
      { slug: 'classic',  name: 'Tempest Lord Classic Stormborn Armor',    rarity: 'common',    c: '#334155', c2: '#dc2626', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Traditional Stormborn war mail and scarlet battle cape.' },
      { slug: 'thunder',  name: 'Tempest Lord Dark Thunder Armor',         rarity: 'rare',      c: '#0f172a', c2: '#1e293b', c3: '#60a5fa', aura: '#38bdf8', source: 'Standard Crate / Lucky Spin',  desc: 'Storm-charred obsidian plate forged beneath darkened skies.' },
      { slug: 'guardian', name: 'Tempest Lord Storm Guardian Armor',       rarity: 'epic',      c: '#1e293b', c2: '#0ea5e9', c3: '#bae6fd', aura: '#38bdf8', source: 'Premium Crate / Lucky Spin',   desc: 'Rune-etched thunder guard cloak humming with static arcs.' },
      { slug: 'skybridge',  name: 'Tempest Lord Skybridge Sovereign Armor',    rarity: 'legendary', c: '#1e3a8a', c2: '#f5c242', c3: '#fef08a', aura: '#f5c242', source: 'Legendary Crate / Collection', desc: 'Gilded royal Stormborn regalia blazing with rainbow Skybridge light.' },
      { slug: 'mythic',   name: 'Tempest Lord Mythic God of Thunder Armor',rarity: 'mythic',    c: '#2e1065', c2: '#38bdf8', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Lucky Spin',    desc: 'Storm Father Herald cosmic thunder plating surrounded by astral lightning.' }
    ]
  },
  {
    heroId: 'behemoth', heroName: 'Gravemaul',
    outfits: [
      { slug: 'classic',  name: 'Gravemaul Classic Colossus',           rarity: 'common',    c: '#15803d', c2: '#581c87', c3: '#86efac', aura: null,      source: 'Hero Unlock / Default',        desc: 'Untamed emerald fury tearing straight through Doomhold steel.' },
      { slug: 'gladiator',name: 'Gravemaul Scrapworld Gladiator Armor',     rarity: 'rare',      c: '#166534', c2: '#b91c1c', c3: '#f5c242', aura: '#fb923c', source: 'Standard Crate / Collection',  desc: 'Asymmetric arena pauldrons and crimson war paint of Scrapworld.' },
      { slug: 'battle',   name: 'Gravemaul Ruinbringer Battle Plate',  rarity: 'epic',      c: '#14532d', c2: '#475569', c3: '#4ade80', aura: '#22c55e', source: 'Premium Crate / Lucky Spin',   desc: 'Heavy forged kaelithium gauntlets absorbing seismic shockwaves.' },
      { slug: 'gamma',    name: 'Gravemaul Gamma Titan',                rarity: 'legendary', c: '#047857', c2: '#a855f7', c3: '#34d399', aura: '#10b981', source: 'Legendary Crate / Lucky Spin', desc: 'Radiant titan plating pulsing with overcharged emerald gamma veins.' },
      { slug: 'mythic',   name: 'Gravemaul Mythic Maestro Sovereign',   rarity: 'mythic',    c: '#064e3b', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Apex Ironhold sovereign armor crowned with cosmic radiation.' }
    ]
  },
  {
    heroId: 'longbow', heroName: 'Skybow',
    outfits: [
      { slug: 'classic',  name: 'Skybow Classic Marksman',        rarity: 'common',    c: '#4c1d95', c2: '#a855f7', c3: '#f5c242', aura: null,      source: 'Hero Unlock / Default',        desc: 'Signature violet tactical archer vest.' },
      { slug: 'strike',   name: 'Skybow Sentinel Corps Tactical',   rarity: 'rare',      c: '#1e293b', c2: '#38bdf8', c3: '#94a3b8', aura: '#38bdf8', source: 'Standard Crate',               desc: 'Reinforced ballistic vest with HUD rangefinder visor.' },
      { slug: 'ronin',    name: 'Skybow Nightblade Shadow',            rarity: 'epic',      c: '#18181b', c2: '#f5c242', c3: '#fde047', aura: '#f59e0b', source: 'Premium Crate / Lucky Spin',   desc: 'Obsidian trench-coat etched with gilded Nightblade sigils.' },
      { slug: 'golden',   name: 'Skybow Golden Quiver',           rarity: 'legendary', c: '#312e81', c2: '#f5c242', c3: '#fef08a', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Precision golden-trimmed tactical harness with arc optics.' },
      { slug: 'mythic',   name: 'Skybow Mythic Celestial Archer', rarity: 'mythic',    c: '#3b0764', c2: '#e879f9', c3: '#38bdf8', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Starlight cosmic vestments weaving astral energy arrows.' }
    ]
  },
  {
    heroId: 'umbra', heroName: 'Umbra',
    outfits: [
      { slug: 'classic',  name: 'Umbra Classic Catsuit',     rarity: 'common',    c: '#18181b', c2: '#dc2626', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Matte tactical infiltration armor with Umbra Sting gauntlets.' },
      { slug: 'snow',     name: 'Umbra Arctic Ops',          rarity: 'rare',      c: '#e2e8f0', c2: '#dc2626', c3: '#38bdf8', aura: '#94a3b8', source: 'Lucky Spin / Standard Crate',  desc: 'White cryo-weave infiltration suit built for frozen Citadel raids.' },
      { slug: 'battle',   name: 'Umbra Crimson Viper',       rarity: 'epic',      c: '#450a0a', c2: '#ef4444', c3: '#f5c242', aura: '#ef4444', source: 'Premium Crate',                desc: 'Armored Umbral Guild vanguard weave with electrified gold wristlets.' },
      { slug: 'golden',   name: 'Umbra Gold Last Stand Suit',   rarity: 'legendary', c: '#111827', c2: '#f5c242', c3: '#38bdf8', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Quantum-reinforced stealth armor trimmed in Forge gold.' },
      { slug: 'mythic',   name: 'Umbra Mythic Astral Spy',   rarity: 'mythic',    c: '#1e1b4b', c2: '#e879f9', c3: '#67e8f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Phase-cloaked cosmic assassin suit trailing ultraviolet motes.' }
    ]
  },
  {
    heroId: 'hexweaver', heroName: 'Hexweaver',
    outfits: [
      { slug: 'classic',  name: 'Hexweaver Classic Hex',       rarity: 'common',    c: '#991b1b', c2: '#fb7185', c3: '#f43f5e', aura: null,      source: 'Hero Unlock / Default',        desc: 'Classic crimson chaos mantle.' },
      { slug: 'hollow_coat', name: 'Hexweaver Virelia Coat',   rarity: 'rare',      c: '#7f1d1d', c2: '#be123c', c3: '#fda4af', aura: '#fb7185', source: 'Standard Crate',               desc: 'Tactical crimson trench forged during the Haven Hollow anomaly.' },
      { slug: 'battle',   name: 'Hexweaver Chaos Sorceress',   rarity: 'epic',      c: '#881337', c2: '#f43f5e', c3: '#f5c242', aura: '#f43f5e', source: 'Premium Crate',                desc: 'Runic battle-scarlet robes laced with golden hex seals.' },
      { slug: 'legend',   name: 'Hexweaver Convergence Crown',       rarity: 'legendary', c: '#4c0519', c2: '#f5c242', c3: '#fb7185', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Sovereign Convergence tiara casting blazing ruby shockwaves.' },
      { slug: 'mythic',   name: 'Hexweaver Eldritch Queen',    rarity: 'mythic',    c: '#3b0764', c2: '#fb7185', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Shadow Codex reality-weaver regalia radiating crimson hex fractures.' }
    ]
  },
  {
    heroId: 'mystic_warden', heroName: 'Rift Warden',
    outfits: [
      { slug: 'classic',  name: 'Rift Warden Classic Sanctum',  rarity: 'common',    c: '#1e3a8a', c2: '#b91c1c', c3: '#fbbf24', aura: null,      source: 'Hero Unlock / Default',        desc: 'Traditional Mystic Spire vestments and Cloak of Levitation.' },
      { slug: 'defender', name: 'Rift Warden Defender Garb',    rarity: 'rare',      c: '#0f172a', c2: '#991b1b', c3: '#38bdf8', aura: '#ef4444', source: 'Standard Crate',               desc: 'Multiversal Defender tunic trimmed with scarlet runes.' },
      { slug: 'supreme',  name: 'Rift Warden Battle Supreme',   rarity: 'epic',      c: '#172554', c2: '#dc2626', c3: '#f5c242', aura: '#f59e0b', source: 'Premium Crate',                desc: 'Armored Sorcerer combat robes with blazing Eye of the Spire.' },
      { slug: 'astral',   name: 'Rift Warden Golden Spire Covenant',  rarity: 'legendary', c: '#1e1b4b', c2: '#f5c242', c3: '#fde047', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Luminous Spire Covenant vestments woven from pure golden mandalas.' },
      { slug: 'cosmic',   name: 'Rift Warden Cosmic Sorcerer',  rarity: 'mythic',    c: '#312e81', c2: '#e879f9', c3: '#fde047', aura: '#c084fc', source: 'Mythic Crate / Limited Event', desc: 'Astral nebula vestments woven with Sanctum mandala constellations.' }
    ]
  },
  {
    heroId: 'webrunner', heroName: 'Threadrunner',
    outfits: [
      { slug: 'classic',  name: 'Threadrunner Classic Web',          rarity: 'common',    c: '#dc2626', c2: '#1d4ed8', c3: '#f8fafc', aura: null,      source: 'Hero Unlock / Default',        desc: 'Neighborhood red-and-blue web suit.' },
      { slug: 'stealth',  name: 'Threadrunner Night Monkey Stealth', rarity: 'rare',      c: '#18181b', c2: '#334155', c3: '#e2e8f0', aura: '#94a3b8', source: 'Standard Crate',               desc: 'Matte black European covert ops suit.' },
      { slug: 'symbiote', name: 'Threadrunner Dark Silk Suit',      rarity: 'epic',      c: '#09090b', c2: '#18181b', c3: '#f8fafc', aura: '#a855f7', source: 'Premium Crate',                desc: 'Sleek monochrome shadow-silk armor with a white crest.' },
      { slug: 'iron',     name: 'Threadrunner Iron Arachnid',        rarity: 'legendary', c: '#991b1b', c2: '#f5c242', c3: '#38bdf8', aura: '#f5c242', source: 'Legendary Crate / Lucky Spin', desc: 'Forge-forged gold & crimson nanotech armor.' },
      { slug: 'mythic',   name: 'Threadrunner Mythic Cosmic Sovereign',rarity:'mythic',   c: '#1e1b4b', c2: '#38bdf8', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Astral Current starfield suit crackling with cosmic webs.' }
    ]
  },
  {
    heroId: 'starflare', heroName: 'Nova Lancer',
    outfits: [
      { slug: 'classic',  name: 'Nova Lancer Classic Star',     rarity: 'common',    c: '#b91c1c', c2: '#f59e0b', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Vorn Prime star-commander flight suit.' },
      { slug: 'vorn',     name: 'Nova Lancer Vorn Legion Teal',   rarity: 'rare',      c: '#0f766e', c2: '#1e293b', c3: '#34d399', aura: '#10b981', source: 'Standard Crate',               desc: 'Emerald-teal Vorn tactical flight uniform.' },
      { slug: 'battle',   name: 'Nova Lancer Last Stand Vanguard', rarity: 'epic',      c: '#1e3a8a', c2: '#dc2626', c3: '#f5c242', aura: '#38bdf8', source: 'Premium Crate',                desc: 'Armored cosmic sash battle uniform.' },
      { slug: 'binary',   name: 'Nova Lancer Binary Starlight',      rarity: 'legendary', c: '#7c2d12', c2: '#fde047', c3: '#38bdf8', aura: '#fb923c', source: 'Legendary Crate',              desc: 'Ignited photon star-suit blazing with continuous binary corona.' },
      { slug: 'mythic',   name: 'Nova Lancer Mythic Quasar',    rarity: 'mythic',    c: '#3b0764', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Celestial superstarlight armor radiating prismatic starlight.' }
    ]
  },
  {
    heroId: 'night_prowler', heroName: 'Dusk Stalker',
    outfits: [
      { slug: 'classic',  name: 'Dusk Stalker Classic Habit',     rarity: 'common',    c: '#111827', c2: '#9333ea', c3: '#c084fc', aura: null,      source: 'Hero Unlock / Default',        desc: 'Standard Kaelithan kaelithium weave.' },
      { slug: 'silverkin',    name: 'Dusk Stalker Silver Claw Suit',  rarity: 'rare',      c: '#1e293b', c2: '#cbd5e1', c3: '#38bdf8', aura: '#cbd5e1', source: 'Standard Crate',               desc: 'Silver-lined kinetic habit forged in the royal workshop.' },
      { slug: 'goldjag',  name: 'Dusk Stalker Golden Jaguar',     rarity: 'epic',      c: '#1c1917', c2: '#f5c242', c3: '#fde047', aura: '#f5c242', source: 'Premium Crate / Lucky Spin',   desc: 'Royal ceremonial kaelithium armor lined with gold fangs.' },
      { slug: 'legend',   name: 'Dusk Stalker Kinetic Overdrive', rarity: 'legendary', c: '#2e1065', c2: '#c084fc', c3: '#f5c242', aura: '#a855f7', source: 'Legendary Crate',              desc: 'Fully charged ultraviolet kaelithium weave.' },
      { slug: 'mythic',   name: 'Dusk Stalker Mythic Bast Avatar',rarity: 'mythic',    c: '#09090b', c2: '#e879f9', c3: '#f5c242', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Ancestral Plane Sovereign armor blessed by Bast.' }
    ]
  },
  {
    heroId: 'heavy_gear', heroName: 'Warhound',
    outfits: [
      { slug: 'classic',  name: 'Warhound Classic Gunmetal',    rarity: 'common',    c: '#334155', c2: '#94a3b8', c3: '#f97316', aura: null,      source: 'Hero Unlock / Default',        desc: 'Heavy gunmetal siege armor.' },
      { slug: 'patriot',  name: 'Warhound Iron Patriot',        rarity: 'rare',      c: '#1d4ed8', c2: '#dc2626', c3: '#e2e8f0', aura: '#38bdf8', source: 'Standard Crate',               desc: 'Star-spangled crimson and cobalt heavy exo-suit.' },
      { slug: 'stealth',  name: 'Warhound Stealth Titanium',    rarity: 'epic',      c: '#0f172a', c2: '#ef4444', c3: '#fb923c', aura: '#ef4444', source: 'Premium Crate',                desc: 'Radar-absorbent matte black siege armor.' },
      { slug: 'gold',     name: 'Warhound Cosmic Destroyer',    rarity: 'legendary', c: '#1e293b', c2: '#f5c242', c3: '#fb923c', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Heavy golden ordinance frame with solar cannons.' },
      { slug: 'mythic',   name: 'Warhound Mythic Eidolon',      rarity: 'mythic',    c: '#312e81', c2: '#e879f9', c3: '#38bdf8', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Alien-tech integrated fortress armor with plasma arcs.' }
    ]
  },
  {
    heroId: 'mischief', heroName: 'Mirage Fox',
    outfits: [
      { slug: 'classic',  name: 'Mirage Fox Classic Stormhome Prince',      rarity: 'common',    c: '#065f46', c2: '#f5c242', c3: '#34d399', aura: null,      source: 'Hero Unlock / Default',        desc: 'Emerald and horned Stormborn prince armor.' },
      { slug: 'tva',      name: 'Mirage Fox Timeline Variant Suit',           rarity: 'rare',      c: '#78350f', c2: '#f5c242', c3: '#38bdf8', aura: '#f59e0b', source: 'Standard Crate',               desc: 'Temporal Authority leather trench with bronze badge.' },
      { slug: 'frost',    name: 'Mirage Fox Frostreach Frost King',       rarity: 'epic',      c: '#0e7490', c2: '#a5f3fc', c3: '#38bdf8', aura: '#22d3ee', source: 'Premium Crate',                desc: 'Crystalline frost giant royal armor.' },
      { slug: 'president',name: 'Mirage Fox Golden Sovereign',           rarity: 'legendary', c: '#064e3b', c2: '#f5c242', c3: '#fef08a', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Gilded Chitauri-era horned war cloak.' },
      { slug: 'god',      name: 'Mirage Fox God of Stories',             rarity: 'mythic',    c: '#022c22', c2: '#34d399', c3: '#e879f9', aura: '#10b981', source: 'Mythic Crate / Limited Event', desc: 'Temporal emerald cloak crowned with golden branching timelines.' }
    ]
  },
  {
    heroId: 'minuteman', heroName: 'Pixelite',
    outfits: [
      { slug: 'classic',  name: 'Pixelite Classic Micro Suit',        rarity: 'common',    c: '#991b1b', c2: '#e2e8f0', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Crimson micro-particle helmeted suit.' },
      { slug: 'quantum',  name: 'Pixelite Quantum Suit',            rarity: 'rare',      c: '#e2e8f0', c2: '#dc2626', c3: '#22d3ee', aura: '#06b6d4', source: 'Standard Crate',               desc: 'White & crimson Hollow Expanse pressure suit.' },
      { slug: 'giant',    name: 'Pixelite Giant Vanguard',          rarity: 'epic',      c: '#7f1d1d', c2: '#475569', c3: '#38bdf8', aura: '#38bdf8', source: 'Premium Crate',                desc: 'Reinforced heavy titan-scale armor.' },
      { slug: 'gold',     name: 'Pixelite Gold Micro-Titan',        rarity: 'legendary', c: '#b91c1c', c2: '#f5c242', c3: '#67e8f9', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Gilded subatomic kinetic battle suit.' },
      { slug: 'mythic',   name: 'Pixelite Mythic Eternity',         rarity: 'mythic',    c: '#1e1b4b', c2: '#22d3ee', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Quantum Void traveler armor shimmering across dimensions.' }
    ]
  },
  {
    heroId: 'stinger', heroName: 'Hivewing',
    outfits: [
      { slug: 'classic',  name: 'Hivewing Classic Hivewing',            rarity: 'common',    c: '#1e293b', c2: '#f5c242', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Sleek dark titanium wing armor.' },
      { slug: 'bio',      name: 'Hivewing Bio-Wing Gold',              rarity: 'rare',      c: '#78350f', c2: '#f5c242', c3: '#38bdf8', aura: '#f5c242', source: 'Standard Crate',               desc: 'Gilded carbon-fiber exo-jacket with iridescent wings.' },
      { slug: 'crimson',  name: 'Hivewing Red Sting Ops',              rarity: 'epic',      c: '#7f1d1d', c2: '#f5c242', c3: '#ef4444', aura: '#ef4444', source: 'Premium Crate',                desc: 'High-contrast crimson interceptor wing armor.' },
      { slug: 'quantum',  name: 'Hivewing Quantum Wings',              rarity: 'legendary', c: '#e2e8f0', c2: '#f5c242', c3: '#22d3ee', aura: '#22d3ee', source: 'Legendary Crate',              desc: 'Subatomic luminous wing harness.' },
      { slug: 'mythic',   name: 'Hivewing Mythic Sovereign',           rarity: 'mythic',    c: '#3b0764', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Prismatic cosmic stinger regalia.' }
    ]
  },
  {
    heroId: 'windrider', heroName: 'Skyglider',
    outfits: [
      { slug: 'classic',  name: 'Skyglider Classic Glider',            rarity: 'common',    c: '#1e3a8a', c2: '#dc2626', c3: '#e2e8f0', aura: null,      source: 'Hero Unlock / Default',        desc: 'Standard red-and-navy winged flight harness.' },
      { slug: 'stealth',  name: 'Skyglider Stealth Nightglider',          rarity: 'rare',      c: '#18181b', c2: '#dc2626', c3: '#94a3b8', aura: '#ef4444', source: 'Standard Crate',               desc: 'Carbon covert flight frame.' },
      { slug: 'kaelithium',name: 'Skyglider Kaelithium Wings',          rarity: 'epic',      c: '#1e3a8a', c2: '#e2e8f0', c3: '#dc2626', aura: '#38bdf8', source: 'Premium Crate',                desc: 'Kaelith-built commander flight harness with sapphire pinions.' },
      { slug: 'golden',   name: 'Skyglider Golden Eagle',             rarity: 'legendary', c: '#0f172a', c2: '#f5c242', c3: '#38bdf8', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Gilded Kaelithan aerospace commander rig.' },
      { slug: 'mythic',   name: 'Skyglider Mythic Skybreaker',        rarity: 'mythic',    c: '#312e81', c2: '#e879f9', c3: '#38bdf8', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Starforged astral wings trailing plasma light.' }
    ]
  },
  {
    heroId: 'winter_ghost', heroName: 'Frost Specter',
    outfits: [
      { slug: 'classic',  name: 'Frost Specter Classic Ops',      rarity: 'common',    c: '#1f2937', c2: '#dc2626', c3: '#94a3b8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Tactical obsidian armor with silver bionic arm.' },
      { slug: 'whitewolf',name: 'Frost Specter White Wolf',       rarity: 'rare',      c: '#1e293b', c2: '#f5c242', c3: '#cbd5e1', aura: '#cbd5e1', source: 'Standard Crate',               desc: 'Kaelithium-armored trench forged in the Golden City.' },
      { slug: 'battle',   name: 'Frost Specter Thunderbolts Gear',rarity: 'epic',      c: '#334155', c2: '#f59e0b', c3: '#38bdf8', aura: '#fb923c', source: 'Premium Crate',                desc: 'Heavy frontline commando plating.' },
      { slug: 'goldarm',  name: 'Frost Specter Golden Kaelithium', rarity: 'legendary', c: '#111827', c2: '#f5c242', c3: '#fef08a', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Royal Kaelithan gold-etched cybernetic arm.' },
      { slug: 'mythic',   name: 'Frost Specter Mythic Void Ops',  rarity: 'mythic',    c: '#1e1b4b', c2: '#e879f9', c3: '#38bdf8', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Astral shadow supersoldier exo-frame.' }
    ]
  },
  {
    heroId: 'prism', heroName: 'Prism',
    outfits: [
      { slug: 'classic',  name: 'Prism Classic Construct',       rarity: 'common',    c: '#0f766e', c2: '#f5c242', c3: '#fde047', aura: null,      source: 'Hero Unlock / Default',        desc: 'Emerald and golden Prism Core construct frame.' },
      { slug: 'white',    name: 'Prism White Spectral',           rarity: 'rare',      c: '#e2e8f0', c2: '#94a3b8', c3: '#38bdf8', aura: '#38bdf8', source: 'Standard Crate',               desc: 'Reassembled pure white Aegis Division chassis.' },
      { slug: 'battle',   name: 'Prism War Construct',           rarity: 'epic',      c: '#115e59', c2: '#dc2626', c3: '#f5c242', aura: '#10b981', source: 'Premium Crate',                desc: 'Reinforced Ironhold kaelithium carapace.' },
      { slug: 'solar',    name: 'Prism Solar Phase',              rarity: 'legendary', c: '#f8fafc', c2: '#06b6d4', c3: '#38bdf8', aura: '#67e8f9', source: 'Legendary Crate',              desc: 'Spectral white shell humming with phased solar density.' },
      { slug: 'mythic',   name: 'Prism Mythic Eternity Sovereign',rarity: 'mythic',    c: '#4c1d95', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Multiversal Prism Core Omega Core-slayer armor.' }
    ]
  },
  {
    heroId: 'star_rogue', heroName: 'Cosmo Outlaw',
    outfits: [
      { slug: 'classic',  name: 'Cosmo Outlaw Classic Outlaw',       rarity: 'common',    c: '#7f1d1d', c2: '#64748b', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Crimson leather coat with glowing cyber helmet.' },
      { slug: 'vanguard', name: 'Cosmo Outlaw Element Vanguard',      rarity: 'rare',      c: '#991b1b', c2: '#f59e0b', c3: '#38bdf8', aura: '#fb923c', source: 'Standard Crate',               desc: 'Deep-space Outlaw coat reinforced with thrusters.' },
      { slug: 'starlight',     name: 'Cosmo Outlaw Guardians Uniform',     rarity: 'epic',      c: '#1e3a8a', c2: '#dc2626', c3: '#f5c242', aura: '#38bdf8', source: 'Premium Crate',                desc: 'Official The Drift star-team battle uniform.' },
      { slug: 'golden',   name: 'Cosmo Outlaw Celestial Heir',        rarity: 'legendary', c: '#1e293b', c2: '#f5c242', c3: '#fef08a', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Ego-awakened gilded star commander armor.' },
      { slug: 'mythic',   name: 'Cosmo Outlaw Mythic Sun-Lord',       rarity: 'mythic',    c: '#312e81', c2: '#e879f9', c3: '#fde047', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Master of the Sun cosmic regalia.' }
    ]
  },
  {
    heroId: 'starblade', heroName: 'Comet Blade',
    outfits: [
      { slug: 'classic',  name: 'Comet Blade Classic Assassin',         rarity: 'common',    c: '#15803d', c2: '#18181b', c3: '#e879f9', aura: null,      source: 'Hero Unlock / Default',        desc: 'Sleek Duskveil Reach obsidian combat armor.' },
      { slug: 'requiem',  name: 'Comet Blade Requiem Armor',            rarity: 'rare',      c: '#166534', c2: '#f5c242', c3: '#a855f7', aura: '#c084fc', source: 'Standard Crate',               desc: 'Emerald warrior breastplate accented with gold pauldrons.' },
      { slug: 'outlaw',  name: 'Comet Blade Outlaw Blade Suit',       rarity: 'epic',      c: '#1e3a8a', c2: '#dc2626', c3: '#34d399', aura: '#10b981', source: 'Premium Crate',                desc: 'Heavy The Drift corsair plating.' },
      { slug: 'conqueror',   name: 'Comet Blade Golden Warlord',           rarity: 'legendary', c: '#1c1917', c2: '#f5c242', c3: '#fde047', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Forged Uru warlord armor of Ironhold.' },
      { slug: 'mythic',   name: 'Comet Blade Mythic Soul Guardian',     rarity: 'mythic',    c: '#4c1d95', c2: '#fb923c', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Spirit Realm radiant cosmic assassin robes.' }
    ]
  },
  {
    heroId: 'tinker', heroName: 'Tinker',
    outfits: [
      { slug: 'classic',  name: 'Tinker Classic Munitions',        rarity: 'common',    c: '#1e3a8a', c2: '#f97316', c3: '#fde047', aura: null,      source: 'Starter Issue / Default',      desc: 'Cobalt scavenger flight vest with plasma bandoliers.' },
      { slug: 'orange',   name: 'Tinker Outlaw Orange Jumpsuit',  rarity: 'rare',      c: '#c2410c', c2: '#475569', c3: '#38bdf8', aura: '#fb923c', source: 'Standard Crate',               desc: 'High-visibility Hollow Pen breakout flight suit.' },
      { slug: 'last_stand',  name: 'Tinker Last Stand Scarf Tactical',   rarity: 'epic',      c: '#1e293b', c2: '#dc2626', c3: '#38bdf8', aura: '#38bdf8', source: 'Premium Crate',                desc: 'Rebel Heroes time-heist combat harness.' },
      { slug: 'gold',     name: 'Tinker Forge Tech Gunner',        rarity: 'legendary', c: '#7f1d1d', c2: '#f5c242', c3: '#38bdf8', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Custom dwarf-sized Forge nanotech armor.' },
      { slug: 'mythic',   name: 'Tinker Mythic Starlight Commander',      rarity: 'mythic',    c: '#312e81', c2: '#e879f9', c3: '#fde047', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Cosmic Star Corps prime munitions suit.' }
    ]
  },
  {
    heroId: 'bramble', heroName: 'Bramble',
    outfits: [
      { slug: 'classic',  name: 'Bramble Classic Flora',             rarity: 'common',    c: '#78350f', c2: '#15803d', c3: '#6ee7b7', aura: null,      source: 'Hero Unlock / Default',        desc: 'Ancient Planet X living timber.' },
      { slug: 'moss',     name: 'Bramble Bioluminescent Moss',       rarity: 'rare',      c: '#3f6212', c2: '#22d3ee', c3: '#6ee7b7', aura: '#22d3ee', source: 'Standard Crate',               desc: 'Deep-cavern glowing spore flora.' },
      { slug: 'yggdrasil',name: 'Bramble Yggdrasil Bark',            rarity: 'epic',      c: '#78350f', c2: '#10b981', c3: '#6ee7b7', aura: '#34d399', source: 'Premium Crate',                desc: 'Bioluminescent World-Tree timber laced with sap runes.' },
      { slug: 'golden',   name: 'Bramble Golden Amber Titan',        rarity: 'legendary', c: '#92400e', c2: '#f5c242', c3: '#fde047', aura: '#f5c242', source: 'Legendary Crate',              desc: 'Crystallized golden resin war bark.' },
      { slug: 'mythic',   name: 'Bramble Mythic World-Tree King',    rarity: 'mythic',    c: '#064e3b', c2: '#e879f9', c3: '#6ee7b7', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Celestial Yggdrasil crown radiating cosmic spores.' }
    ]
  },
  {
    heroId: 'moonshade', heroName: 'Eclipse Sentinel',
    outfits: [
      { slug: 'classic',  name: 'Eclipse Sentinel Classic Crescent',    rarity: 'common',    c: '#e2e8f0', c2: '#94a3b8', c3: '#38bdf8', aura: null,      source: 'Hero Unlock / Default',        desc: 'Ceremonial silver and alabaster vigilante cape.' },
      { slug: 'mrknight', name: 'Eclipse Sentinel Mr. Knight Tuxedo',   rarity: 'rare',      c: '#f8fafc', c2: '#cbd5e1', c3: '#fde047', aura: '#e2e8f0', source: 'Standard Crate',               desc: 'Crisp white ceremonial suit with glowing golden eyes.' },
      { slug: 'shadow',   name: 'Eclipse Sentinel Shadow Fist',         rarity: 'epic',      c: '#18181b', c2: '#e2e8f0', c3: '#38bdf8', aura: '#94a3b8', source: 'Premium Crate',                desc: 'Nocturnal obsidian armor with silver crescent cowl.' },
      { slug: 'lunar',    name: 'Eclipse Sentinel Lunar Mantle',        rarity: 'legendary', c: '#f8fafc', c2: '#38bdf8', c3: '#e0f2fe', aura: '#bae6fd', source: 'Legendary Crate',              desc: 'Radiant mummy wrappings blessed with lunar steel.' },
      { slug: 'mythic',   name: 'Eclipse Sentinel Mythic Eclipse Avatar',rarity:'mythic',    c: '#1e1b4b', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Eclipse God armor burning with astral moonlight.' }
    ]
  },
  {
    heroId: 'shadowguard', heroName: 'Ruby Sentinel',
    outfits: [
      { slug: 'classic',  name: 'Ruby Sentinel Classic Crimson',       rarity: 'common',    c: '#991b1b', c2: '#450a0a', c3: '#f87171', aura: null,      source: 'Hero Unlock / Default',        desc: 'Iconic crimson vigilante armor of the Lowside district.' },
      { slug: 'yellow',   name: 'Ruby Sentinel Original Gold & Red',   rarity: 'rare',      c: '#b91c1c', c2: '#f5c242', c3: '#fde047', aura: '#f5c242', source: 'Standard Crate',               desc: 'Retro golden-yellow & crimson acrobat suit.' },
      { slug: 'shadow',   name: 'Ruby Sentinel Shadowland Armor',      rarity: 'epic',      c: '#18181b', c2: '#dc2626', c3: '#f87171', aura: '#ef4444', source: 'Premium Crate',                desc: 'Stealth black ninja armor with razor-crimson chest emblem.' },
      { slug: 'hand',     name: 'Ruby Sentinel Fist of the Beast',     rarity: 'legendary', c: '#7f1d1d', c2: '#f5c242', c3: '#fb923c', aura: '#f59e0b', source: 'Legendary Crate',              desc: 'Armored ceremonial ninja-king crimson warplate.' },
      { slug: 'mythic',   name: 'Ruby Sentinel Mythic Guardian Angel', rarity: 'mythic',    c: '#3b0764', c2: '#f5c242', c3: '#e879f9', aura: '#e879f9', source: 'Mythic Crate / Limited Event', desc: 'Stormborn-forged Heimdall-sight crimson astral armor.' }
    ]
  }
];

export const HERO_SKINS = HERO_SKIN_DEFS.flatMap(group =>
  group.outfits.map(o => ({
    id: `hskin_${group.heroId}_${o.slug}`,
    category: 'hero',
    heroId: group.heroId,
    heroName: group.heroName,
    slug: o.slug,
    name: o.name,
    rarity: o.rarity,
    c: o.c,
    c2: o.c2,
    c3: o.c3,
    aura: o.aura,
    isDefault: o.slug === 'classic',
    source: o.source,
    desc: o.desc
  }))
);

export const HERO_SKIN_MAP = Object.fromEntries(HERO_SKINS.map(s => [s.id, s]));

export function getSkinsForHero(heroId) {
  return HERO_SKINS.filter(s => s.heroId === heroId);
}
