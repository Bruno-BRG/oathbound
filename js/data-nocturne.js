/* ==========================================================================
   OATHBOUND: NOCTURNE — setting data

   A Lovecraftian noir skin for Oathbound. Vesper, 1936: rain, old money,
   radio static, cults, and a harbor that is deeper than it should be.
   The rules do not change. The city does.
   ========================================================================== */
(function (OB) {
  'use strict';

  const N = OB.SYSTEM_CONTENT = OB.SYSTEM_CONTENT || {};
  const pack = N.nocturne = N.nocturne || {};

  pack.truths = [
    { key: 'city', name: 'The City', opts: [
      ['Vesper is younger than it looks. The flood of 1907 opened cellars and foundations that no colony built, and the city paved over them. Every new tower stands on an older, darker address.',
        'A demolition crew has opened a stair beneath the Brass Quarter. The contractor wants it sealed. The foreman wants you to look first. What did the crew hear down there?'],
      ['Vesper is a machine for forgetting. The newspapers print what the families allow, the police file what the mayor can bury, and the rest of the city pays to lose its memory in a glass.',
        'A woman hires you to find a night she cannot remember. Every witness remembers it differently, and all of them are lying. Who paid them?'],
      ['The city is alive. The street grid is not a plan; it is a diagram. Some mornings, a block has moved, and the people who live there do not notice until the rent comes due.',
        'Your office is now on a street that was not there yesterday. A client is waiting inside. She says she has been dead for three years and needs your help.']] },

    { key: 'signal', name: 'The Signal', opts: [
      ['VSPR went dark in 1929. At 3:13 every morning, it broadcasts again: a woman reading names of the recently dead. Sometimes she reads a name before the person dies.',
        'The voice on the radio has just read your name. It gave an address, a time, and a second name. What do you do before the hour arrives?'],
      ['The signal is a Navy numbers station. The numbers are not a code. They are a countdown. The harbor master has been ordered to keep the ships in port.',
        'A deserter from the signal station gives you a sheet of numbers and asks you to deliver it to a man who has been dead for a decade. Why do you take the job?'],
      ['There is no signal. The sound is in the water pipes, the fillings of your teeth, the bones of the city. Everyone hears it at once, and no one admits it.',
        'The tenants in your building have started humming the same note in their sleep. A doctor offers to make it stop. What does he want in return?']] },

    { key: 'veil', name: 'The Veil', opts: [
      ['The occult is a parlor game for the rich and a trade for the poor. Most people do not believe. The ones who do carry charms, keep their doors salted, and do not talk to reporters.',
        'A society séance has gone wrong, and a debutante is missing from a locked room. The family will pay well for silence. What are you willing to hide?'],
      ['Everyone knows. The police keep a special-cases drawer. The Church has an office for exorcisms. The papers call it the weather. The city runs on the unspoken agreement not to look up.',
        'A patrolman has brought you a box from the special-cases drawer. Inside is a photograph of you at a crime scene you have never visited. When was it taken?'],
      ['The veil is gone. Things walk openly after midnight, and daylight is a truce nobody understands. Some districts have learned to live with it. Others have learned to feed it.',
        'A neighborhood has voted to make a bargain with something in the fog. They want you to negotiate the terms. What do they offer, and who wrote the contract?']] },

    { key: 'powers', name: 'The Powers', opts: [
      ['The mayor, the mob, and the Vesper Trust own the city. They hate each other, share a boardroom, and agree on one rule: never disturb the harbor.',
        'A reform candidate is shot on the steps of City Hall. Her last note names three benefactors and one address. The police call it a mugging. Why do you believe her?'],
      ['The old families are not families. They are vessels for something that has worn their names for generations. The portraits in their halls are the only honest records of what they are.',
        'You are hired to appraise a family estate. Every portrait in the house has your face. The lawyer says the will was written before you were born.'],
      ['The real power is the Harbor Commission. Every ship pays a tithe. Every missing sailor is a receipt. The Commission has no public meetings and no living treasurer.',
        'A Commission clerk wants to defect. She has a ledger that proves where the tithe goes. The Commission knows she has it. Where do you hide her?']] },

    { key: 'peoples', name: 'The Peoples', opts: [
      ['Humans, old-blood families, and the strange folk of the harbor live side by side. Prejudice is real, solidarity is real, and the man pouring your coffee may have been alive for two hundred years.',
        'A boarding house refuses to rent to a family from the Estuary. The landlord has a good reason. The family has a better one. Whose side are you on?'],
      ['The peoples are masks. Under the skin, everyone is cousin to something older. Some can pass. Some cannot. The city is a refuge for those who fled worse places than Vesper.',
        'A refugee from the Drowned Colony asks you to help her disappear. The people hunting her wear police badges, but their shadows do not match.'],
      ['The old war between the peoples never ended. It moved into the precincts, the unions, and the boarding houses. The peace is a rota of favors and funerals.',
        'A peace meeting between two neighborhoods is bombed. Both sides blame the other. You have forty-eight hours to find the third party before the city burns.']] },

    { key: 'dead', name: 'The Dead', opts: [
      ['The dead stay dead unless someone pays for a séance. Most mediums are frauds. The ones who are not charge more, and they do not guarantee what answers.',
        'A medium has gone missing after a private sitting. Her last client is a widower whose wife has been seen walking the block. What did the medium summon?'],
      ['The dead do not leave. They take jobs, ride the trolley, and vote in the wards where no one checks too closely. The living have learned not to notice.',
        'A dead man has been elected to the school board. His opponent hires you to prove he is not alive. The dead man hires you to prove he is a citizen. Which case do you take?'],
      ['Death is a door with a bad lock. Things come back wrong, and the wrongness spreads through the people who touch them. The mortuaries have a protocol for this. It is not in writing.',
        'The morgue has lost a body. The coroner says it walked out. A child has been found wearing the dead woman’s coat, and she remembers dying.']] },

    { key: 'deep', name: 'The Deep', opts: [
      ['The harbor is deep, but not bottomless. Something built the reef. The sailors know the safe channels by the old songs, and the harbor master keeps the soundings in a locked room.',
        'A salvage crew has raised a bell from the harbor floor. It rings at low tide, and every ship in port turns toward it. What does the bell want?'],
      ['The Drowned Colony is real. Its inhabitants trade with the city, and the city pretends they are smugglers. The exchange happens on the third pier at moonrise, and no one photographs it.',
        'A customs officer has stopped a crate of “salt fish” that is breathing. He wants you to open it somewhere safe. Where is safe in this city?'],
      ['The sea is rising from below. The tunnels flood a little more each year, and the water is warm. The city engineers have stopped filing reports. The tide charts have started to disagree with the moon.',
        'Your building’s basement is full of seawater at low tide. Something has left wet footprints on the stairs. They lead to your door.']] },

    { key: 'beyond', name: 'The Beyond', opts: [
      ['Dreams are a second city. You can visit, and you cannot always leave. Some addresses exist only there, and a few of the people you meet will remember you when you wake.',
        'A client’s husband has gone missing in a dream. She has an address written on the back of a photograph. The street does not exist in Vesper, but you have seen it before.'],
      ['The stars are a map, and Vesper is a pin. The astronomers at Bellwether University have stopped publishing certain coordinates. Their telescope points at the harbor when it should point at the sky.',
        'A student has stolen the university’s observation log. She says it shows the stars moving toward the city. She wants you to publish it. Who wants it buried?'],
      ['There are other worlds, and one of them has filed a claim on ours. The paperwork is in City Hall. The lawyers are not human. The hearing is scheduled for the next new moon.',
        'You are served with a summons. The plaintiff is a thing with no name, and the property in dispute is your body. Who represents you in the Pale Court?']] }
  ];

  pack.regions = [
    { n: 1, name: 'The Docks', brief: 'Blackwater, foreign slips, and the third pier where the city pays its tithe.', places: 'The Black Bell; Pier Three; the Customs House' },
    { n: 2, name: 'The Brass Quarter', brief: 'Banks, City Hall, and old money built on older foundations.', places: 'The Vesper Trust; City Hall; the Brass Exchange' },
    { n: 3, name: 'Neon Row', brief: 'Jazz cellars, speakeasies, hotels by the hour, and the glow of signs that never sleep.', places: 'The Blue Hour; Hotel Meridian; the VSPR tower' },
    { n: 4, name: 'The Old Quarter', brief: 'Tenements, churches, pawnshops, and stones the flood did not move.', places: 'Saint Ives; the Rookery; the drowned street' },
    { n: 5, name: 'University Heights', brief: 'Bellwether University, its archives, and an observatory aimed the wrong way.', places: 'Bellwether; the Morrow Archive; the observatory' },
    { n: 6, name: 'Hillcrest', brief: 'Mansions, fog gardens, and the asylum that the families fund and never visit.', places: 'Hillcrest Asylum; the Pale Garden; the old cemeteries' },
    { n: 7, name: 'The Undercity', brief: 'Service tunnels, the abandoned subway, and cellars that flood upward.', places: 'The old platform; the Cistern; the sealed stair' },
    { n: 8, name: 'The Estuary', brief: 'Salt marsh, fishing shacks, and a village that keeps its own tide charts.', places: 'Lowmarsh; the ferry landing; the tide gate' },
    { n: 9, name: 'The Drowned Colony', brief: 'A ruin under the harbor. It trades with the city on moonless nights.', places: 'The reef road; the drowned market; the Mother’s house' }
  ];

  pack.regionInfo = {
    'The Docks': {
      text: 'The working heart of Vesper: cranes, coal smoke, wet rope, and ships from ports that are not always on the map. The city’s wealth arrives here, and so does everything it would rather not name.',
      features: ['Blackwater channel, deep enough for freighters and for things that follow them in.', 'Pier Three, where the Harbor Commission collects its tithe and the clocks run slow.', 'The Customs House, half warehouse and half evidence locker for the occult.', 'The Black Bell, a salvaged church bell that rings at low tide, though no one rings it.'],
      quests: ['A freighter has arrived with a full manifest and an empty crew. The harbor master wants the ship opened before dawn. What is written on the cargo?', 'A dockworker’s union is being blackmailed by a photograph of a drowned man. The union hires you to find the photographer. Why does every print show a different face?']
    },
    'The Brass Quarter': {
      text: 'Marble steps, brass doors, and the city’s real government. The mayor gives speeches; the Vesper Trust tells him what to say. Beneath the bank vaults are foundations older than any European colony.',
      features: ['City Hall, with a basement that appears on no blueprint.', 'The Brass Exchange, where money, favors, and memories are traded in the same room.', 'The Vesper Trust, a private bank with a ledger of names instead of numbers.', 'A new subway entrance that the city keeps opening and closing.'],
      quests: ['A municipal clerk has died at his desk with the word “ledger” written on his hand. His office is being cleaned out by men in new suits. What was he counting?', 'A reform candidate asks you to guard a sealed file until the election. The file is heavier than paper. Who wrote it?']
    },
    'Neon Row': {
      text: 'Jazz, gin, and the warm glow of signs that promise a good night. The clubs are owned by the mob, the mob is owned by the Trust, and the Trust is owned by something that does not sleep. The VSPR tower rises at the end of the street like a dead antenna.',
      features: ['The Blue Hour, the best jazz cellar in the city and the worst place to ask questions.', 'Hotel Meridian, twelve floors of rooms rented by the hour and one floor that is always booked.', 'The VSPR tower, dark since 1929, still warm to the touch.', 'A neon sign that spells a different word each time the rain short-circuits it.'],
      quests: ['A torch singer has lost her voice after a private performance at the Blue Hour. She whispers that the audience is still waiting. Who booked the room?', 'A radio engineer offers to take you inside the VSPR tower. He wants you to witness a broadcast that has not happened yet. What name is read first?']
    },
    'The Old Quarter': {
      text: 'The city before the city: crooked tenements, church steps worn by generations, and pawnshops that buy things nobody should own. The flood left marks on the walls and something else in the cellars.',
      features: ['Saint Ives, an old church with a bell that rings backward on foggy nights.', 'The Rookery, a tenement block where four separate languages share one stairwell.', 'The drowned street, still visible at low tide beneath a warehouse floor.', 'A pawnshop that accepts memories, names, and years of your life.'],
      quests: ['A family has been evicted from an apartment they have rented for ninety years. The landlord says the lease expired in 1846. The family says the landlord has been dead since then.', 'A priest asks you to hear a confession he cannot repeat. The penitent is not human, and the sin has not happened yet. Do you stop it?']
    },
    'University Heights': {
      text: 'Bellwether University stands on the highest ground in the city, which is not saying much. The archive holds books the library will not catalog; the observatory holds a telescope the faculty will not point at the sky.',
      features: ['The Morrow Archive, a basement of restricted books and colder reading rooms.', 'The observatory, whose telescope follows the harbor rather than the stars.', 'A lecture hall where the same class has been enrolled for thirty years.', 'A garden of plants that open only when someone lies.'],
      quests: ['A professor has vanished from a locked office during a lecture. His notes are still warm, and the last page is a map of the city’s streets as they will be next year.', 'A student offers you a thesis on “local folklore.” The appendix is a ritual. The bibliography lists you. Why?']
    },
    'Hillcrest': {
      text: 'Old mansions behind iron gates, gardens that stay green in winter, and the asylum on the hill. The families fund it generously. They also make sure no one visits the east wing.',
      features: ['Hillcrest Asylum, where the quiet patients are the ones who have seen the truth.', 'The Pale Garden, where the flowers are white and the gardeners never speak.', 'Family crypts that are larger inside than the mausoleums above them.', 'A fog that follows the property line and stops at the street.'],
      quests: ['A patient at Hillcrest asks you to deliver a letter to a house you have never heard of. The address is your own. The letter is in your handwriting.', 'A family wants you to find a missing heir. The heir has been seen at three funerals in one week, always in the same coat. Whose funeral is next?']
    },
    'The Undercity': {
      text: 'Service tunnels, coal cellars, and the bones of an abandoned subway. The city above pretends this place is empty. The people below know better. Some tunnels are older than the streets they run under, and some are not tunnels at all.',
      features: ['The old platform, where a train arrives at 3:13 and leaves without passengers.', 'The Cistern, a brick chamber of black water that reflects rooms above it.', 'A sealed stair marked with the city surveyor’s sign and a newer, less human mark.', 'A market in the tunnels that trades in things the surface has forgotten.'],
      quests: ['A subway worker has found a door in the tunnel wall with his own name on it. He wants you to open it with him. What does he remember about the last time?', 'The city is flooding from below, a block at a time. The engineers have vanished. A neighborhood hires you to find the source. What is the water carrying?']
    },
    'The Estuary': {
      text: 'The city ends where the river meets the sea, but the estuary has its own rules. Fishing families, salt marsh, and a village that keeps its own tide charts. The people here are polite to outsiders and careful about what they name aloud.',
      features: ['Lowmarsh, a village on stilts above the tide flats.', 'The ferry landing, where the last boat leaves at dusk and the first returns before dawn.', 'The tide gate, built to keep the sea out and lately used to keep something in.', 'A chapel with no saint and a congregation that sings below the waterline.'],
      quests: ['A ferryman has stopped taking passengers across after dark. He says the other shore has moved. A woman from Lowmarsh needs to cross tonight. What is waiting for her?', 'The tide charts disagree with the moon, and the village elders will not explain. A child gives you a seashell that repeats a conversation from your office.']
    },
    'The Drowned Colony': {
      text: 'Below the harbor, beyond the reef, a city of pale stone and green light. It predates Vesper by centuries. Its people trade with the surface on moonless nights, and every treaty has a clause no living lawyer will read aloud.',
      features: ['The reef road, a causeway visible only at the lowest tide.', 'The drowned market, where the stalls sell air, years, and names.', 'The Mother’s house, a spiral shell the size of a cathedral.', 'A courthouse where the laws are written in tides.'],
      quests: ['A translator from the Harbor Commission wants you to witness a treaty renewal. The previous translator has been erased from every record. What does the new treaty ask of Vesper?', 'A pearl diver brings up a brass key with your name on it. The key opens a door in the Drowned Colony. Why does the colony insist the door belongs to you?']
    }
  };

  pack.foes = [
    { kind: 'The City', list: [['Common Thug','troublesome'],['Bagman','troublesome'],['Corrupt Cop','dangerous'],['Racketeer','dangerous'],['Private Army','formidable'],['Hitman','formidable'],['Crime Boss','extreme']] },
    { kind: 'The Damned', list: [['Drowned Sailor','troublesome'],['Pale Tenant','dangerous'],['Séance Ghost','dangerous'],['Ghoul','dangerous'],['Hollow Saint','formidable'],['Dream Stalker','formidable'],['Revenant','extreme']] },
    { kind: 'The Congregation', list: [['Acolyte','troublesome'],['Whisperer','dangerous'],['Medium','dangerous'],['Masked Dancer','formidable'],['Cult Priest','formidable'],['Summoner','extreme'],['Herald of the Choir','epic']] },
    { kind: 'The Deep', list: [['Barnacle Hound','dangerous'],['Tidal Servant','dangerous'],['Hybrid','formidable'],['Deep One','formidable'],['Reef Horror','extreme'],['The Drowned Mother','epic']] },
    { kind: 'The Unnatural', list: [['Rat Swarm','troublesome'],['Fungus Bloom','dangerous'],['Mimic','dangerous'],['Static Phantom','formidable'],['Flesh Sculpture','formidable'],['The Choir','extreme'],['The Guest','extreme'],['The Building','epic']] },
    { kind: 'The Beyond', list: [['Moth Child','troublesome'],['Night Cabbie','dangerous'],['Pale Gardener','dangerous'],['The Tall Woman','formidable'],['Lens Walker','formidable'],['Star-Spawn','formidable'],['The Stair Dweller','extreme']] },
    { kind: 'The Named', list: [['The Page Boy','dangerous'],['The Man in the Rain','formidable'],['The Laughing Surgeon','formidable'],['The Widow of Glass','extreme'],['The Lamb','extreme'],['The Conductor','extreme'],['The Colossus Beneath','epic']] }
  ];
  pack.foesNote = 'sample foes from Vesper, by kind and rank.';

  pack.travel = [
    ['Across a few blocks, or a short ride', 'troublesome'],
    ['Across a district, or through bad weather', 'dangerous'],
    ['Across the city, or into the tunnels', 'formidable'],
    ['To the Estuary, or through the night roads', 'extreme'],
    ['Beyond Vesper, or somewhere the map denies', 'epic']
  ];

  pack.magicSources = [
    ['Learned occultism', 'Archives, grimoires, university basements. Scholars use it. Precise and broad, but slow to master. (Thaumaturge, Clairvoyant)'],
    ['Blood magic', 'Born in the medium, or inherited from a bloodline that should have ended. Raw, emotional, and hungry. (Storm-Touched, Changeling)'],
    ['Faith magic', 'Saints, old churches, and promises made in fear. Priests and guardians receive it. A gift, and gifts can be withdrawn. (Lumen, Undertaker, Penitent)'],
    ['Hedge magic', 'Roots, weather, estuary charms, and the old bargains of the marsh. Druids and some rangers know it. (Skinwalker, Rootbound, Handler)'],
    ['Song magic', 'Jazz, torch songs, and a voice that makes people agree. Bards are its masters. (Torch Singer, Hypnotist)'],
    ['Pact magic', 'Borrowed from something beneath the harbor or beyond the stars. Warlocks wield it, and they pay. (Infernal Pact, Fairy Pact)']
  ];

  pack.scopes = [
    { key: 'minor', name: 'Minor', cost: 0, ex: 'Light a match in the rain, pick a lock, send a whisper across a room, make a shadow move, sense whether a room has been watched.' },
    { key: 'major', name: 'Major', cost: 1, ex: 'Put a room of witnesses to sleep, open a warded door, breathe under the harbor, read a dead man’s last memory, hide a car from every eye on the block.' },
    { key: 'mighty', name: 'Mighty', cost: 2, ex: 'Call the fog down over a district, still a riot, reveal the thing wearing a friend’s face, raise a drowned street, end a family curse.' }
  ];

  pack.spellRules = [
    'Attack spells work through **Strike**, **Clash**, or **Battle**. A spell attack from a spell asset counts as a deadly weapon (2 harm), unless the asset says otherwise.',
    'Defensive spells work through **Face Danger**, **Clash**, or **Endure Harm**.',
    'Divination spells work through **Gather Information** or **Secure an Advantage**. In Vesper, the clue usually finds you first.',
    'Healing spells work through **Heal**. A back-alley doctor and a miracle can both leave a scar.',
    'Spells of influence work through **Compel**. A voice, a badge, or a gun can all be a casting tool.',
    'Other spells create effects that no other move covers. Then you **Cast a Spell**.',
    'When you use a spell through another move, roll the stat the spell names. If it names none, roll your casting stat. The spell costs no focus unless the asset says so.',
    '**Magic without a spell asset:** the cost is one step higher. Minor costs 1 focus, major costs 2 focus, and mighty effects are beyond you. If the magic does not fit your role or paths at all, you cannot try it—unless you Perform a Ritual.'
  ];

  pack.rituals = [
    ['Bless a tenement’s water against what listens below', 'troublesome'],
    ['Seal a cellar so the drowned cannot come up', 'dangerous'],
    ['Call a spirit of the harbor to bargain', 'dangerous'],
    ['Break a family curse that has lasted three generations', 'formidable'],
    ['Bind a thing from the Choir to answer three questions', 'formidable'],
    ['Raise a ward of salt and iron around a block', 'formidable'],
    ['Open a sealed stair beneath the Brass Quarter', 'extreme'],
    ['Call back a soul that has just passed', 'extreme'],
    ['Banish the Herald from its chosen body', 'extreme'],
    ['Close the door between Vesper and the Drowned Colony', 'epic']
  ];

  pack.gods = [
    ['The Lantern', 'Roads, promises, the last light', 'A brass lantern'],
    ['The Drowned Mother', 'Sea, fertility, forgetting', 'A spiral shell'],
    ['The Choir Beneath', 'Dreams, music, obedience', 'A tuning fork'],
    ['The Pale Court', 'Law, debt, old blood', 'A white mask'],
    ['The Saint of Ash', 'Mercy, fire, endings', 'A charred hand'],
    ['The Widow in Glass', 'Mirrors, memory, grief', 'A cracked mirror'],
    ['The Hound of Doors', 'Thresholds, pursuit, secrets', 'A brass key'],
    ['The Unnamed', 'Everything that refuses a name', 'A blank card']
  ];

  pack.patrons = [
    ['The voice in the VSPR tower', 'To be heard by every house in Vesper, at once'],
    ['The Drowned Mother', 'Tithes of names, years, and children'],
    ['An old family that is no longer human', 'Continuity, obedience, and a suitable heir'],
    ['The sleeper under Hillcrest Asylum', 'To wake without waking the city'],
    ['The star that is not a star', 'A new address in the sky'],
    ['The city itself', 'To be remembered exactly as it was']
  ];

  pack.consumables = [
    ['Healing draught', 'When you drink it, take +2 health. A better draught also clears the wounded condition.'],
    ['Focus powder', 'When you take it, take +2 focus. Then Endure Stress (1 stress) if you have already used it this session.'],
    ['Ritual page', 'You may Cast a Spell written on the page, even outside your class, at its normal cost. Then the page curls to ash.'],
    ['Ward charm', 'When you Endure Harm or Endure Stress from a magical source, you may break the charm to suffer 2 less harm or stress.']
  ];

  pack.artifacts = [
    { name: 'The Ash Blade', sub: 'Artifact', text: 'A trench sword from the Great War. Its edge still holds the heat of a fire that has no source.', abilities: [
      'When you Strike or Clash with the Ash Blade, inflict +1 harm on a hit. The drowned and the things from below take +1 more.',
      'When you hold the blade high in darkness, its cinders light the way and hold back fear. When you Endure Stress in darkness, add +1.',
      'When you Swear an Oath to destroy a great evil with this blade, add +1. If you Forsake Your Oath, the blade goes cold until you redeem yourself.'] },
    { name: 'The Crown of the Drowned King', sub: 'Artifact', text: 'A crown of black pearl and harbor coral. It is always wet, even in a locked drawer.', abilities: [
      'When you Gather Information from the dead or Compel the restless dead, roll +presence and add +1.',
      'When you wear the crown underwater, you breathe as a fish and see as clearly as by day.',
      'When you spend 2 focus and command the drowned dead to rise, a troublesome host serves you for one scene. Then Endure Stress (2 stress) as the crown whispers.'] },
    { name: 'The Signal Box', sub: 'Artifact', text: 'A portable radio with no batteries. Its dial is stuck at 3:13, and the voice inside knows your name.', abilities: [
      'When you use a spell, you may spend 1 focus from the Signal Box instead of your own. The box holds 3 focus. It recharges when you Make Camp.',
      'When you Cast a Spell, add +1.',
      'When you break the box, Strike or Battle +insight with all of its stored power. Inflict 5 harm on a hit. The box is destroyed.'] },
    { name: 'The Widow’s Veil', sub: 'Artifact', text: 'A gray veil worn by a widow who never attended a funeral. It shimmers like rain on a window.', abilities: [
      'When you Face Danger to hide or sneak, add +1.',
      'When you spend 1 focus, you can become invisible until you attack or the scene ends.',
      'When you Ask the Oracle about luck, chance, or fortune, roll twice and choose.'] },
    { name: 'The Saint’s Tooth', sub: 'Artifact', text: 'A molar set in silver, said to have been pulled from a saint who refused to stay dead.', abilities: [
      'When you Endure Harm from a magical source, suffer 1 less harm.',
      'When you Face Danger against a spell, a curse, or a ward, add +1.',
      'When you spend 2 focus, the tooth raises a shield. All allies near you suffer 1 less harm until the scene ends.'] }
  ];

  pack.classRoles = {
    Warrior: 'Veteran / Enforcer',
    Guardian: 'Bodyguard / Guardian',
    Ranger: 'Hunter / Tracker',
    Rogue: 'Fixer / Thief',
    Wizard: 'Occultist / Scholar',
    Sorcerer: 'Medium / Blood-Touched',
    Cleric: 'Confessor / Exorcist',
    Druid: 'Naturalist / Hedge Witch',
    Bard: 'Torch Singer / Hypnotist',
    Warlock: 'The Bound / Pact-Bearer'
  };

  pack.heritageRoles = {
    Human: 'Common stock',
    Elf: 'Old blood',
    Dwarf: 'Stone line',
    Halfling: 'The lucky',
    Gnome: 'Gearwork',
    Orc: 'Iron line',
    Goblin: 'Alley folk',
    Drakkin: 'Ember blood',
    Faeborn: 'Veil-touched',
    Giantkin: 'Titan blood',
    Beastfolk: 'Wild blood',
    Forgeborn: 'The made',
    Planetouched: 'The marked'
  };

  pack.upbringingRoles = {
    City: 'The blocks',
    Frontier: 'The county',
    Wilds: 'The estuary',
    Road: 'The rails',
    Cloister: 'The seminary',
    Deep: 'The undercity'
  };

  pack.pathRoles = {
    Warrior: { Champion: 'The Ace', Warlord: 'The Boss' },
    Guardian: { Sentinel: 'The Bodyguard', Avenger: 'The Penitent' },
    Ranger: { Beastmaster: 'The Handler', Deadeye: 'The Marksman' },
    Rogue: { Shadowblade: 'The Assassin', Trickster: 'The Grifter' },
    Wizard: { Evoker: 'The Thaumaturge', Seer: 'The Clairvoyant' },
    Sorcerer: { Stormblood: 'The Storm-Touched', Wildsoul: 'The Changeling' },
    Cleric: { Lightbringer: 'The Lumen', Gravekeeper: 'The Undertaker' },
    Druid: { Shapeshifter: 'The Skinwalker', Greenwarden: 'The Rootbound' },
    Bard: { Warsinger: 'The Torch Singer', Enchanter: 'The Hypnotist' },
    Warlock: { Fiendbound: 'The Infernal Pact', Feybound: 'The Fairy Pact' }
  };

  pack.comboLabels = { settlement: 'Neighborhood', ruin: 'Haunted Site', coast: 'Harbor' };

  pack.guide = {
    worldIntro: 'Vesper is a city of three million people, one river, and a harbor that the surveys keep measuring wrong. It is 1936. The Depression is still here, the war in Europe is a rumor, and the rain has not stopped since Tuesday. Every case begins with something ordinary: a missing husband, a bad debt, a song on the radio. Then the ordinary thing opens a door.',
    worldTravel: 'Travel in Vesper is measured in risk, not miles. A streetcar across town can be a dangerous journey in a storm. The Undercity is always a rank higher than the map suggests. The Estuary is another world with its own tides, and the Drowned Colony is a journey the living are not meant to make twice.',
    worldNote: 'Use the same Oathbound rules and moves. The city is the only thing that changes.',
    magicIntro: 'The occult in Vesper is not hidden. It is licensed, taxed, and denied in the newspapers. The Church keeps a file. The university keeps a basement. The Harbor Commission keeps a ledger. Magic works, and it always sends a bill.',
    magicGodsNote: 'The powers below are not a pantheon in the ordinary sense. They are names people give to things that have names of their own. Choose one, an ideal, a saint, or a thing you refuse to name.',
    lineageIntro: 'Bloodlines, backgrounds, and roles work exactly as written in Oathbound. In Vesper, a warrior is a veteran or an enforcer; a wizard is an occultist with a library card and a bad landlord; an elf is old blood with a family name that opens doors and closes others. The mechanics stay; the wardrobe changes.',
    creditsNote: 'Nocturne is an original Lovecraftian-noir setting layer created for this sheet. It draws on the public-domain mood of weird fiction and 1930s noir. No text from H. P. Lovecraft is reproduced here. Oathbound remains by Bruno Rocha Guimarães, based on Ironsworn by Shawn Tomkin, CC BY-NC-SA 4.0.',
    systemNote: 'The rules are shared. The truths, districts, oracles, foes, powers, and look belong to the selected system.'
  };

  pack.creationSteps = [
    ['Envision your character.', 'Think about their history, their hopes, and their flaws.'],
    ['Choose one bloodline and a background.', 'Record the starting and legacy abilities under your bloodline.'],
    ['Choose a role and one of its two paths.', 'Take the role card and the Foundation card of the path. Note your max focus.'],
    ['Choose a name.', ''],
    ['Set your stats.', 'Arrange +3, +2, +2, +1, +1 across agility, strength, heart, presence, and insight, in any order.'],
    ['Set your tracks.', 'Health, spirit, and supply start at +5. Focus starts at your max focus.'],
    ['Set momentum.', 'Momentum +2, max momentum +10, momentum reset +2.'],
    ['Mark background bonds.', 'Up to three, one tick each.'],
    ['Choose one talent or companion.', ''],
    ['Note important equipment.', 'Keep it simple.'],
    ['Set a background oath of extreme or epic rank.', 'Then envision your inciting incident and Swear an Oath.']
  ];
})(window.OB);
