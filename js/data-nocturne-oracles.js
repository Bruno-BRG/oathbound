/* ==========================================================================
   OATHBOUND: NOCTURNE — oracle tables
   Oracles for cases, clues, rain, dreams, cults, and the things in the harbor.
   ========================================================================== */
(function (OB) {
  'use strict';

  const pack = OB.SYSTEM_CONTENT.nocturne;
  const base = OB.ORACLES;
  const U = (list, width = 1) => list.map((t, i) => [(i + 1) * width, t]);
  const R = rows => rows;

  const ACTION = [
    'Scheme','Alibi','Betray','Blackmail','Bleed','Broadcast','Bribe','Bury','Call','Case',
    'Cipher','Confess','Cover','Crawl','Decode','Dream','Drown','Escort','Expose','Follow',
    'Frame','Haunt','Hide','Hunt','Interrogate','Investigate','Listen','Lose','Mark','Mirror',
    'Mourn','Open','Pay','Plead','Protect','Read','Remember','Report','Return','Reveal',
    'Run','Sacrifice','Search','Seduce','Shadow','Signal','Spill','Stake','Stalk','Swear',
    'Tail','Tap','Testify','Trace','Trap','Uncover','Vanish','Watch','Whisper','Withdraw',
    'Accuse','Acquire','Ambush','Analyze','Answer','Appeal','Arrive','Ask','Assemble','Assume',
    'Attack','Awaken','Bargain','Beg','Bind','Bluff','Break','Burn','Buy','Capture',
    'Change','Chase','Cheat','Claim','Clean','Close','Collect','Command','Conceal','Confront',
    'Control','Convince','Count','Create','Cut','Damage','Deal','Decide','Deliver','Demand'
  ];

  const THEME = [
    'Alibi','Alley','Asylum','Blood','Broadcast','Bureau','Case','Church','Cipher','City',
    'Clue','Confession','Corpse','Cult','Debt','Dock','Dream','Evidence','Family','Fear',
    'Fog','Harbor','Heir','Job','Key','Knife','Law','Letter','Lie','Lighthouse',
    'Mob','Money','Name','Night','Ocean','Oath','Obsession','Police','Rain','Ritual',
    'Rumor','Secret','Shadow','Ship','Signal','Sin','Star','Static','Street','Tide',
    'Trust','Veil','Witness','Wound','Weather','Whiskey','Widow','Wire','Worry','Zeal',
    'Ashes','Bank','Bed','Bell','Bird','Book','Bridge','Camera','Cellar','Chain',
    'Child','Confessional','Contract','Coup','Crowd','Danger','Deadline','Death','Decay','Detective',
    'Door','Engine','Exit','Eye','Face','Favor','Finger','Fire','Floor','Ghost',
    'Glass','Grief','Gun','Hand','Hymn','Ink','Insomnia','Jazz','Judgment','Kiss'
  ];

  const LOCATION = [
    'Rain-slick alley','Walk-up tenement','Automobile garage','Penthouse','Dockside warehouse',
    'Flophouse','Nightclub','Train platform','Freight yard','Catholic mission',
    'Pawnshop','All-night diner','Harbor lighthouse','City morgue','Precinct house',
    'Newspaper office','Radio station','University archive','Asylum ward','Old family tomb',
    'Ferry pier','Streetcar tunnel','Sewer junction','Boarding house','Jazz cellar',
    'Speakeasy','Betting parlor','Meat-packing plant','Chemical works','Shipwreck',
    'Fog bank','Salt marsh','Abandoned theater','Opera house','Private library',
    'Courthouse','City Hall annex','Laboratory','Observatory','Church crypt',
    'Charity hospital','Railway hotel','Lighthouse keeper’s cottage','Customs house','Submarine cable station',
    'Drowned street','Hidden grotto','Cult chapel','Dream address','Anomaly'
  ];

  const LOCDESC = [
    'Fog-bound','Rain-soaked','Gaslit','Abandoned','Crowded','Silent','Watched','Flooded','Decayed','Bright',
    'Hidden','Exposed','Rich','Poor','Contested','Haunted','Forgotten','New','Old','Crooked',
    'Straight','Narrow','Broad','Cold','Warm','Damp','Dry','Smoke-stained','Salt-stained','Gilded',
    'Rotten','Quiet','Loud','Locked','Open','Familiar','Wrong','Empty','Full','Sinking',
    'Rising','Painted','Peeling','Electric','Dark','Shining','Buried','Borrowed','Sacred','Profane'
  ];

  const RUINFEATURE = [
    'Collapsed ballroom','Flooded vault','Wall of brass nameplates','Rotting archive','Sealed elevator',
    'Mirror that shows another room','Mosaic of a drowned sky','Laboratory of glass tanks','Chapel to an unnamed saint','Underground platform',
    'Furnace still burning','Garden gone to fungus','Map room','Room bigger inside','Stair into water',
    'Crypt of the old family','Telescope aimed down','Wall of radio equipment','Ritual circle, freshly painted','Larder full of teeth',
    'Cells with scratched names','Bridge over a chasm','Theatre with all seats facing one door','Vault door with no keyhole','Something still breathing'
  ];

  const RUINDANGER = [
    'Floor gives way','Lung-filling mold','Gas leak','Occult trap','Static storm',
    'Drowned dead','Rat swarm','Rival treasure hunters','Cult at prayer','Rising water',
    'A curse in the walls','A voice that lies','Darkness that moves','Flesh in the plumbing','A door that remembers',
    'A thing wearing a friend','Gang waiting above','Swarm of insects','Rooms that rearrange','A survivor gone mad',
    'Sleeping horror','Ward that burns','Time skipping','Something mimicking footsteps','Roll twice'
  ];

  const SETTYPE = [
    [18,'Tenement block'],[30,'Streetcar suburb'],[40,'Harbor town'],[48,'Company town'],[55,'Flophouse district'],
    [62,'Market street'],[68,'Old family estate'],[74,'Church mission'],[79,'Asylum or sanatorium'],[84,'Speakeasy and its block'],
    [89,'University quarter'],[93,'Fishing village'],[96,'Ghost town'],[98,'A place that is not on the map'],[100,'Something stranger: a drowned street, a hotel with no ground floor, a town that only appears in fog']
  ];

  const SETNAME = [
    'Blackwater','Bellwether','Cold Harbor','Marrow Street','Lantern Row','Saint Ives','Grey Ferry','The Bottoms','Crown Hill','Saltmarket',
    'Tidewater','Old Mill','Rainier','Vesper Heights','Pale Garden','Harrowgate','Copper Vale','The Narrows','Morrow Bay','Little Ceres',
    'Gallows Wharf','Ashford','Kestrel Point','Lamplight','Red Bank','Sunken Row','Widow’s Walk','The Shallows','Gull Point','Pilgrim’s Rest',
    'Saint Orra','Mire End','Brine Street','The Stack','Drayton','Hollis','Verity','Lowmarsh','Cinder Row','Mercy Hill',
    'Black Chapel','The Hook','Rookery','Gilded Mile','Salt and Bone','Mouth of the River','Chapel Gate','The Last Light','Vesper Bay','The Ninth Ward'
  ];

  const SETTROUBLE = [
    'Blackmail reaches the wrong desk','A body is found twice','A dockside union goes missing','The radio predicts a death','A witness changes their story',
    'Old money calls in a debt','A patrol car never checks in','The river runs warm','A song gets stuck in everyone’s head','A sealed case is reopened',
    'Someone is impersonating the dead','A confession is retracted','The fog does not lift','A family portrait gains a new face','A ship arrives with no crew',
    'The morgue loses a body','A strike turns violent','A journalist gets too close','The wrong man is arrested','A church bell rings backward',
    'A child draws the harbor','The water pressure fails','An asylum patient escapes','A bank vault opens from inside','A speakeasy burns with no fire',
    'A cop sees something in the rain','A star moves','A door appears in a wall','The mayor cancels the sunrise','A medium predicts their own murder',
    'A loan comes due with interest','A gang offers protection','An heiress vanishes','A ship’s manifest lists the dead','A witness recites a cipher',
    'A house changes its address','The tide brings something in','A witness has two shadows','A union boss makes a deal','A detective is found with no wounds',
    'The power fails block by block','A missing person returns wrong','A confession names a thing','A charity is a front','A strike breaks a family'
  ];

  const ROLE = [
    'Private eye','Reporter','Cop','Bootlegger','Singer',
    'Heiress','Dockworker','Occultist','Priest','Mortician',
    'Photographer','Driver','Burglar','Union organizer','Doctor',
    'Nurse','Professor','Student','Veteran','Bodyguard',
    'Con artist','Bookkeeper','Sailor','Fisher','Medium',
    'Collector','Landlord','Waitress','Boxer','Unusual role'
  ];

  const GOAL = [
    'Find a missing person','Clear a name','Cover a debt','Protect a secret','Expose a lie',
    'Bury a body','Keep a promise','Break a curse','Save a neighborhood','Recover an object',
    'Make a deal','Escape a family','Find a home','Win someone back','Get out of the city',
    'Learn the truth','Serve a power','Betray a partner','Survive the night','Own the block',
    'Stop a ritual','Open a door','Close a door','Find a witness','Buy silence',
    'Repay a favor','Start over','Take revenge','Keep the lights on','Unmask a thing'
  ];

  const DESCRIPTOR = [
    'Haggard','Sharp-eyed','Rain-soaked','Immaculate','Nervous','Unreadable','Magnetic','Worn out','Dangerous','Kind',
    'Cruel','Tired','Suspicious','Charming','Quiet','Loud','Scarred','Beautiful','Ordinary','Uncanny',
    'Drunk','Sober','Superstitious','Skeptical','Devout','Cynical','Ambitious','Haunted','Lucky','Doomed',
    'Well-connected','In debt','Armed','Unarmed','Limping','Fastidious','Reckless','Cautious','Curious','Secretive',
    'Obsessed','Patient','Vindictive','Mourning','Exiled','Marked','Sleep-deprived','Two-faced','Old-fashioned','Watched'
  ];

  const HUMAN = [
    'Arthur','Ada','Albert','Alice','Ansel','Audrey','Bennett','Beatrice','Calvin','Clara',
    'Clifford','Cora','Daniel','Dorothy','Edgar','Edith','Elliot','Evelyn','Frank','Florence',
    'George','Grace','Harold','Hazel','Henry','Helen','Hugh','Irene','Jack','Josephine',
    'James','June','Lawrence','Lillian','Leonard','Lorraine','Martin','Mabel','Miles','Margaret',
    'Nathan','Nora','Oliver','Olive','Oscar','Pearl','Philip','Rose','Raymond','Ruth',
    'Samuel','Stella','Stanley','Sylvia','Theodore','Thelma','Thomas','Vera','Victor','Vivian',
    'Walter','Willa','Warren','Winifred','Wesley','Yvonne','Abigail','August','Agnes','Ambrose',
    'Bernard','Bess','Chester','Constance','Curtis','Daisy','Desmond','Dolores','Earl','Elsie',
    'Ernest','Esther','Felix','Frances','Gerald','Gladys','Gordon','Gwendolyn','Howard','Harriet',
    'Isaac','Ida','Julius','Jean','Kenneth','Katherine','Lewis','Lucille','Morris','Myrtle'
  ];

  const FAMILY = [
    'Blackwood','Calloway','Dresden','Ellery','Fairbanks','Grimshaw','Holloway','Irving','Kendrick','Larkin',
    'Marlowe','Merrick','Nolan','Osborne','Pike','Quill','Rook','Sable','Thorne','Underwood',
    'Vance','Wexler','Yarrow','Ashcroft','Bellamy','Crane','Dunmore','Everly','Fenn','Grayson',
    'Hale','Ivers','Jarvis','Kane','Lowell','Marsh','Nightingale','Orwell','Parrish','Reeve',
    'Sterling','Temple','Voss','Whitlock','Winslow','Wolfe','of the Harbor','the Unnamed','Twice-Buried','the Last'
  ];

  const CLUE = [
    'A name written in a dead man’s hand','A matchbook from a club that burned down','A photograph with one face scratched out','A key with no teeth','A receipt dated tomorrow',
    'A radio transcript in an unknown hand','A train ticket to a station that does not exist','The smell of salt in a locked room','A witness who remembers the future','A letter addressed to you, sealed in 1899',
    'A map with the harbor drawn wrong','A child’s drawing of the thing in the dream','A phonograph record that plays a voice','A ledger with a column for souls','A badge from a precinct that never existed',
    'A wedding ring with two sets of initials','A mirror wrapped in newspaper','A bottle of seawater labeled with your name','A bloodstain shaped like a door','A door that was not there yesterday'
  ];

  const CASE = [
    'A missing person who has been seen since','A body with no shadow','A client who pays in memories','A locked room with too many keys','A witness who will only speak through a medium',
    'A debt owed to someone who died','A photograph that changes when developed','A song with a name hidden in the chorus','A building with one extra floor','A radio that only plays at 3:13',
    'A family that wants an heir declared dead','A union that wants a scab scared off','A priest who wants a confession recorded','A cop who wants a case buried','A widow who wants a message delivered',
    'A ship that arrived without a manifest','A map that shows a street under your office','A diary written in your future hand','A charm that has started working','A mirror that shows the room next door'
  ];

  const DREAD = [
    'Your reflection blinks late','Every dog on the block starts howling','The rain falls upward for one breath','You hear your own voice on the radio','The streetlight points at you and goes out',
    'A stranger tips his hat, then walks through a wall','Your watch runs backward for a minute','The temperature drops when the name is spoken','A crowd turns to face the same empty window','Your shadow points the wrong way',
    'The phone rings once, then stops','A smell of low tide fills the room','The same car passes three times','A child says your name in a voice you know','The church bell rings at the wrong hour',
    'A photograph develops a new figure','The floor creaks under footsteps above you','A voice asks permission to enter','Your keys are warm','The fog presses against the glass like a hand'
  ];

  const DREAM = [
    'You are walking a street that does not exist','A dead friend gives you a key','The harbor is full of lit windows','A choir sings a song you almost remember','You are late for a funeral and cannot find the body',
    'Your office has a door that was not there before','A figure with your face watches from a window','The city is under glass','A train arrives at 3:13 and no one gets off','A house you have never entered feels like home',
    'You speak a language you do not know','A map is written on your skin','The sea is a staircase','Your hands are someone else’s','A child asks you to follow them',
    'You are swimming in a room','The stars are very close','A door is breathing','You find your own name carved in a cell wall','Something thanks you for opening the way'
  ];

  const CULT = [
    'A spiral painted in salt','A hymn with no words','A circle of wet footprints','A tuning fork left ringing','A mask with your face',
    'A list of names, all crossed out but one','A door marked with the tide table','A photograph of the congregation from below','A candle that burns black','A child who knows the ritual',
    'A room where everyone speaks at once','A promise written on the back of a menu','A key handed down through a family','A mark under the tongue','A gathering that ends at dawn',
    'A song that makes the listeners agree','A tithe of teeth','A member who wants out','A member who was never in','A god that is still learning'
  ];

  const RUMOR = [
    'The harbor master has not slept in six years','The mayor keeps a list of people who cannot die','There is a thirteenth floor at the Meridian','The VSPR tower is an antenna for something below','A judge is older than the courthouse',
    'The Brass Quarter cellars flood at low tide','A street in the Old Quarter moves once a year','The asylum east wing has no staff','A family portrait in City Hall is always being repainted','The river smells of perfume after midnight',
    'A dead man was elected to the school board','The Trust pays its dividends in names','A patrol car answers calls from 1899','A nightclub serves a drink that makes you remember','A child in Lowmarsh has no reflection',
    'The Drowned Colony has a lawyer','The navy is listening to the city','A newspaper printed tomorrow’s obituary','The observatory is aimed at the harbor','A door in the subway opens onto your childhood',
    'The rain does not fall on one cemetery','A singer lost her voice and gained a choir','The mayor’s shadow has its own office','A key in the morgue opens every lock','A star has been moving toward Vesper'
  ];

  pack.oracles = {
    action: { title: 'Action', group: 'Action and Theme', hint: 'Roll Action and Theme together. “Betray the Lighthouse.” “Open the Confession.” Read the pair.', rows: U(ACTION) },
    theme: { title: 'Theme', group: 'Action and Theme', hint: 'Use with Action for a clue, a character, a case turn, or a thing in the rain.', rows: U(THEME) },

    region: { title: 'District', group: 'Place', hint: 'Choose a district of Vesper at random.', rows: R([[12,'The Docks'],[22,'The Brass Quarter'],[32,'Neon Row'],[40,'The Old Quarter'],[50,'University Heights'],[60,'Hillcrest'],[70,'The Undercity'],[82,'The Estuary'],[92,'The Drowned Colony'],[100,'Outside Vesper, or somewhere that only exists in a dream']]) },
    location: { title: 'Location', group: 'Place', hint: 'A point of interest, a meeting place, or where someone can be found.', rows: U(LOCATION, 2) },
    coastal: Object.assign({}, base.coastal, { title: 'Harbor Location', group: 'Place', hint: 'Where something can be found on the water or at the waterfront.' }),
    locdesc: { title: 'Location Descriptor', group: 'Place', hint: 'Describe the character of a place.', rows: U(LOCDESC, 2) },
    ruinfeature: { title: 'Haunted Site Feature', group: 'Place', hint: 'A part of a sealed cellar, a drowned building, an old house, or a robber baron’s ruin.', rows: U(RUINFEATURE, 4) },
    ruindanger: { title: 'Haunted Site Danger', group: 'Place', hint: 'A threat inside a place the city has tried to forget.', rows: U(RUINDANGER, 4) },

    settype: { title: 'Neighborhood Type', group: 'Settlement', hint: 'What kind of block, town, or institution you find.', rows: R(SETTYPE) },
    setname: { title: 'Neighborhood Name', group: 'Settlement', hint: 'A ready-made name for a block, ward, or village.', rows: U(SETNAME, 2) },
    setquick: { title: 'Quick Neighborhood Name', group: 'Settlement', hint: 'Roll once on each column and join them.', pair: true,
      a: U(['Black','Bell','Cold','Dead','Drown','Fog','Grey','Gull','Harrow','Iron','Lamp','Last','Low','Marrow','Mercy','Moon','Pale','Rain','Rook','Salt','Sable','Saint','Tide','Widow','Wire'], 4),
      b: U(['bank','bar','bridge','chapel','court','dock','ferry','gate','hill','house','lane','light','market','mill','pier','row','square','stairs','station','street','tower','vale','walk','wharf','yard'], 4) },
    settrouble: { title: 'Neighborhood Trouble', group: 'Settlement', hint: 'The trouble a block faces. You can also use it to set your starting case.',
      rows: R([...U(SETTROUBLE, 2), [95,'Roll twice'], [100,'The city itself intervenes']]) },

    role: { title: 'Character Role', group: 'Character', hint: 'What a person does in Vesper.', rows: R([...U(ROLE, 3), [95,'Something wearing a human role'],[100,'Roll twice']]) },
    goal: { title: 'Character Goal', group: 'Character', hint: 'What a person wants, or says they want.',
      rows: R([...U(GOAL, 3), [92,'Escape from something'],[95,'Resolve a dispute'],[100,'Roll twice']]) },
    descriptor: { title: 'Character Descriptor', group: 'Character', hint: 'A trait, a habit, or a condition of a person.', rows: U(DESCRIPTOR, 2) },

    n_human: { title: "Common Given Names", group: "Names", hint: "The names on a pay slip, a draft card, or a hospital wristband.", rows: U(["Jack","Frank","Eddie","Walter","Henry","Sam","Nick","Ray","Charlie","Lou","Roy","Vince","Al","Ben","Harry","Joe","Mike","Tom","Bill","Leo","Rose","Mabel","Doris","Ethel","Ruth","Clara","Alice","Nora","Vivian","Lillian","Hazel","June","Pearl","Rita","Stella","Agnes","Betty","Frances","Gloria","Irene","Jean","Louise","Margaret","Myrtle","Opal","Sylvia","Vera","Wanda","Loretta","Dolores","Alvin","Barney","Benny","Bernice","Bert","Bobby","Carl","Cecilia","Chester","Danny","Della","Dorothy","Edith","Eleanor","Esther","Evelyn","Georgia","Harriet","Inez","Joan","Julia","Kitty","Laura","Leona","Lila","Lloyd","Lorraine","Lucy","Madge","Marion","Max","Mildred","Norma","Olive","Oscar","Phyllis","Ralph","Raymond","Roland","Ruby","Russell","Stanley","Thelma","Tony","Verna","Vincent","Viola","Virginia","Warren","Wilma"], 1) },
    n_elf: { title: "Old Stock Given Names", group: "Names", hint: "The families that built the city and still own the street signs.", rows: U(["Ambrose","Cordelia","Percival","Reginald","Millicent","Horatio","Agatha","Bartholomew","Prudence","Thaddeus","Cornelius","Evangeline","Winthrop","Aurelia","Augustus","Beatrix","Clarence","Delphine","Edmund","Eugenia","Felix","Genevieve","Harold","Imogen","Julian","Katharine","Leopold","Marguerite","Nathaniel","Ophelia","Quentin","Rosalind","Sinclair","Theodora","Ulysses","Victoria","Wallace","Yvonne","Zachariah","Alistair","Bernadette","Cecil","Daphne","Ernest","Florence","Gideon","Henrietta","Irving","Josephine","Kingsley"], 2) },
    n_dwarf: { title: "Harbor Given Names", group: "Names", hint: "First names that came off the boats and stayed.", rows: U(["Seamus","Declan","Padraig","Nuala","Siobhan","Tomás","João","Manoel","Inês","Rafael","Giulia","Enzo","Salvatore","Carmela","Lucia","Stavros","Eleni","Nikos","Demetra","Yuri","Anya","Dmitri","Aleksander","Sofia","Marek","Halina","Tadeusz","Agnieszka","Kristof","Ilona","Pietro","Bianca","Marco","Rosa","Antonio","Filomena","Dario","Giuseppina","Paolo","Chiara","Bernardo","Marta","Katarina","Jozef","Miklos","Zsofia","Oskar","Hilda","Freya","Lena"], 2) },
    n_halfling: { title: "Street and Stage Names", group: "Names", hint: "What the block, the band, or the paper calls you.", rows: U(["Duke","Lucky","Peaches","Tiny","Slim","Ace","Bubbles","Champ","Coco","Dice","Dutch","Fancy","Giggles","Goldie","Houdini","Irish","Jinx","Kid","Lulu","Moxie","Nails","Numbers","Pops","Queenie","Rocco","Sadie","Scraps","Shadow","Shifty","Slick","Smitty","Snaps","Sparkle","Spats","Spider","Sugar","Trixie","Tuffy","Turbo","Velvet","Whistler","Wildcat","Ziggy","Boots","Buster","Candy","Chick","Dolly","Flapper","Gat"], 2) },
    n_gnome: { title: "Surnames", group: "Names", hint: "Roll once, or twice if the name should carry weight.", rows: U(["Callahan","Duarte","Moretti","Kowalski","Brennan","Vásquez","Okafor","Lindqvist","Abernathy","Whitmore","Kravitz","Delacroix","Fontaine","Marsh","Hale","Voss","Crane","Pike","Quill","Rourke","Sable","Teller","Ulm","Ward","Yarrow","Zeller","Ashby","Blackwood","Cross","Doyle","Ellis","Frost","Graves","Hollis","Ives","Jessup","Kane","Lowe","Mercer","Nash","Orr","Pryce","Rowe","Stroud","Thorne","Vance","Weller","Yates","Zimmer","Kowalczyk"], 2) },
    n_orc: { title: "Epithets and Aliases", group: "Names", hint: "What the file says, or what the neighbors say.", rows: U(["The Night Man","Two Coats","The Pale Widow","Half-Past","The Quiet One","Lamps","The Hound","Dead-Eye","The Saint","The Undertaker","The Woman in White","No-Names","The Mouth","The Burner","The Listener","Room Key","The Long Walk","Mr. Nine","Salt","Third Rail","Mother Rain","The Sleeper","The Organist","The Candy Man","The Man Upstairs","The Lawyer","The Twins","The Last Tenant","The Bell-Ringer","The Cartographer","The Confessor","The Gardener","The Ferryman’s Son","The Choirboy","The Drowned Twin","The Letter","The Knife","The Pale Tenant","The Rainmaker","The Man in the Wool Coat","The Late Arrival","The Quiet Tenant","The Landlady","The Night Porter","The Piano Man","The Reader","The Roadman","The Stray","The Wire","The Quiet Girl"], 2) },
    n_goblin: { title: "County Given Names", group: "Names", hint: "The names of people who came in from the farmland.", rows: U(["Abner","Ada","Alfred","Alma","Amos","Annie","Archie","Beulah","Blanche","Calvin","Carrie","Claude","Cleo","Clyde","Cora","Cyrus","Daisy","Earl","Effie","Elmer","Elsie","Emmet","Eula","Floyd","Gertie","Gladys","Gus","Hattie","Homer","Horace","Ida","Ira","Jesse","Josie","Lula","Luther","Mae","Mamie","Milton","Minnie","Ned","Nellie","Odell","Otis","Reuben","Rufus","Selma","Tillie","Wilbur","Zeke"], 2) },
    n_drakkin: { title: "Works Given Names", group: "Names", hint: "First names from the mills, the yards, and the night shift.", rows: U(["Anton","Bela","Bronko","Casimir","Dmytro","Ewa","Fela","Geno","Hanka","Iggy","Irena","Janek","Josip","Kazik","Kiril","Ladislaw","Magda","Misha","Nadia","Olek","Pia","Radek","Ruta","Sasha","Stan","Tessa","Tomek","Vesna","Witek","Yanka","Zofia","Boris","Danka","Elia","Fedya","Grisha","Katya","Luka","Mila","Nika","Oksana","Pavlo","Slava","Tanya","Yulian","Zasha","Ivo","Lech","Bohdan","Daria"], 2) },
    n_faeborn: { title: "What the Entity Wants", group: "Names", hint: "Every one of them wants something. This is what it asks for.", rows: U(["A name it can wear","A door opened inside","A debt paid in years","To be invited in","A face that fits","The last thing you said","A child who will listen","A place in the photo","To be read aloud","A promise kept","To hear its own name","A body that will not rot","The truth, all of it","To be forgiven","A song it half remembers","Permission","A witness who survives","To finish a sentence","A grave with its name","The tide to come back","A family to belong to","To be forgotten","A picture of itself","A bell at the right hour","The rain to stop","A door that locks behind","To be paid what it owes","A story with an ending","One more day","Its own reflection","A list of names","To be let go","The last page","A light left on","A house that stays put","To be seen, clearly","A city that answers","Its own voice, back","A room to itself","To be understood","The word for what it is","A place at the table","Someone to follow home","Its shadow back","A funeral","To be counted","An apology","A night with no witnesses","The key to a lost room","Whatever it was promised"], 2) },
    n_giantkin: { title: "Signs of the Beyond", group: "Names", hint: "What the street does when something is already there.", rows: U(["Every clock stops at 3:07","Rain falls upward, one street","Dogs avoid the tram line","The same car, three times","One extra window per house","A station not on any map","Salt spoils","Mirrors fog on the outside","Birds go quiet","The door is warm","The tide comes in twice","A child counting past ten","A stranger in every photo","The bell rings off the hour","Milk sours in the bottle","A lamp burns with no flame","Footprints end","The phone rings once","Flowers at night","Your name, wrong","Harbor incense","A shadow falls the wrong way","The lift stops on no floor","Singing in a locked room","The same dog, a new corner","Too many stars in a puddle","Wet wallpaper","A stranger knows your name","The hall clock runs back","Candles lean toward water","A key fits every lock","The same page, every paper","A room colder than outside","Steps follow you upstairs","A sealed window opens","Fog with a shape in it","A hymn on a broken organ","The cat will not come in","Prints on every mirror","A street not on the map","The train halts, no station","Fresh flowers, no name","The doves leave at noon","Tap water tastes of salt","The radio knows your name","A stranger at every window","A doorbell, no one there","A foghorn from inland","A dead line rings","Someone walks on the roof"], 2) },
    n_planetouched: { title: "Undercity Given Names", group: "Names", hint: "Names the tunnels gave back, shortened, or kept for themselves.", rows: U(["Ash","Blue","Brick","Cain","Coil","Crook","Damp","Dust","Eel","Fable","Flint","Ghost","Glass","Grit","Halo","Hush","Ink","Iron","Ivory","Junk","Kettle","Lamp","Latch","Ledger","Moss","Mud","Nail","Nine","Nook","Pale","Penny","Pipe","Rag","Rat","Rook","Rust","Shale","Slate","Soot","Sparrow","Spoke","Stone","Tar","Thimble","Tallow","Vellum","Wick","Wisp","Crow","Chalk"], 2) },
    n_forgeborn: { title: "Drowned Colony Names", group: "Names", hint: "The names of the ones who came back from the water.", rows: U(["Amabel","Brine","Cael","Coraline","Dory","Edda","Fenn","Gull","Hali","Ilde","Kelp","Linnet","Marrow","Merrow","Nix","Ondine","Perle","Rill","Seabright","Calla","Dune","Fen","Lir","Maren","Undine","Vane","Wrack","Alga","Bale","Corvid","Drift","Ebb","Fenwick","Haddock","Innes","Jetsam","Lagan","Marle","Neap","Orla","Quay","Runnel","Sedge","Shoal","Tarn","Undertow","Vetch","Wade","Whelk","Zale"], 2) },
    n_beastfolk: { title: "Old Family Surnames", group: "Names", hint: "A household name with a deed and a cold hallway behind it.", rows: U(["Ashcombe","Bellamy","Cartwright","Chamberlain","Constable","Danforth","Ellesmere","Fairchild","Fitzhugh","Hargreaves","Hollingsworth","Kincaid","Langford","Lockhart","Merriweather","Montague","Pemberton","Prescott","Radcliffe","Ravensworth","Sinclair","Clair","Stanhope","Thornbury","Trelawney","Vandermeer","Wainwright","Westbrook","Whitcombe","Winterbourne","Wycliffe","Yarborough","Ashgrove","Braddock","Cavendish","Dewhurst","Ellsworth","Fanshawe","Havelock","Ingleby","Kingsleigh","Northcott","Peverell","Quinlan","Rothwell","Sedgewick","Thurlow","Whitfield","Wexford","Yardley"], 2) },
    n_family: { title: "Family Names and Titles", group: "Names", hint: "A household name, a married name, or the title on a door.", rows: U(["Ashcombe of the Long Night","Bellamy of the Undercity","Cartwright of the Old Rite","Chamberlain of the Lantern","Constable of the Red Hand","Danforth the Twice-Born","Ellesmere of Harbor Row","Fairchild the Wanderer","Fitzhugh the Unbroken","Hargreaves the Merciful","Hollingsworth the Kinless","Kincaid the Widower","Langford the Unlucky","Lockhart the Younger","Merriweather the Silent","Montague the Widow","Pemberton the Quiet","Prescott the Elder","Radcliffe the Last","Ravensworth the Gray","Sinclair the Lame","Clair of the Drowned Mile","Stanhope the Bold","Thornbury the Fair","Trelawney the Lost","Vandermeer of the Old Rite","Wainwright of the Red Hand","Westbrook of the Undercity","Whitcombe of the Lantern","Winterbourne of Harbor Row","Wycliffe of the Long Night","Yarborough the Twice-Born","Ashgrove the Wanderer","Braddock the Unbroken","Cavendish the Merciful","Dewhurst the Kinless","Ellsworth the Widower","Fanshawe the Unlucky","Havelock the Younger","Ingleby the Silent","Kingsleigh the Widow","Northcott the Quiet","Peverell the Elder","Quinlan the Last","Rothwell the Gray","Sedgewick the Lame","Thurlow the Bold","Whitfield the Fair","Wexford the Lost","Yardley of the Drowned Mile"], 2) },

    case: { title: 'Case File', group: 'City', hint: 'The shape of a new job, favor, or investigation.', rows: U(CASE, 5) },
    clue: { title: 'Clue', group: 'City', hint: 'A discovery that points somewhere it should not.', rows: U(CLUE, 5) },
    rumor: { title: 'Whisper on the Street', group: 'City', hint: 'What people are saying, and what they are afraid to say plainly.', rows: U(RUMOR, 5) },
    cult: { title: 'Cult Sign', group: 'City', hint: 'A mark, habit, or absence that reveals the Congregation.', rows: U(CULT, 5) },

    dream: { title: 'Dream', group: 'The Beyond', hint: 'A dream image from the second city. It may be a memory.', rows: U(DREAM, 5) },
    dread: { title: 'Dread', group: 'The Beyond', hint: 'A small wrongness that announces something larger.', rows: U(DREAD, 5) },
    combat: Object.assign({}, base.combat, { title: 'Combat Action', group: 'The Beyond', hint: 'What a foe does next in a fight.' }),
    challenge: Object.assign({}, base.challenge, { title: 'Challenge Rank', group: 'The Beyond', hint: 'Pick a rank at random.' }),
    miscast: { title: 'Occult Backlash', group: 'The Beyond', hint: 'When you miss on Cast a Spell or Overreach, or (twice) when a ritual fails.',
      rows: U(['The spell turns inward. Endure Harm (2 harm).','The power floods your mind. Endure Stress (2 stress).','Your focus drains away. Set your focus to 0.','The spell lands on the wrong target: an ally, a bystander, or you.','A flash of static and a voice. Every foe nearby knows where you are.','The spell works, but in reverse.','Something answers: a drowned voice, a thing in the pipes, a curious guest.','The magic marks you—pale eyes, salt on your breath, rain that follows you—until you Make Camp.','Your gear rusts, burns, or fills with seawater. Suffer -1 supply.','The room changes: water rises, walls breathe, clocks run backward.','Time slips. You lose minutes or hours, and the city moves on without you.','The spell leaves your mind. You cannot use it until you Make Camp.','The spell works later, at the worst possible moment.','An echo of the spell stays in this place and acts on its own.','A rival occultist, a cult, or the Commission learns what you can do.','Your body is not your own for a moment. Suffer -2 momentum.','A door opens for a breath. Something comes through, or is pulled in.','You cannot spend focus until you score a strong hit on Center Yourself.','The magic stains your soul. Mark corrupted, or Endure Stress (3 stress).','Roll twice more. Both results happen.'], 5) },
    plot: { title: 'Noir Twist', group: 'The Beyond', hint: 'When the case needs a turn.',
      rows: U(['It was a setup from the first phone call.','A secret in the file is worse than the crime.','The trap closes.','An alibi collapses.','A partner has been bought.','Your work has made someone powerful afraid.','Someone presumed dead walks in.','The real client is the target.','You and the enemy want the same thing.','A name on the file belongs to someone you trust.','The betrayal was planned before you were hired.','You are already too late.','The thing behind the case is not human.','The opposition gains a new ally.','A new danger arrives with the morning paper.','Someone or something is missing from the evidence room.','A relationship is not what it seemed.','Two unrelated cases are the same case.','A hidden power is revealed.','Roll twice more. If the results match, make it worse.'], 5) },
    omen: { title: 'Sign of the Beyond', group: 'The Beyond', hint: 'When a power sends you a sign. What does it mean?',
      rows: U(['A bird falls dead at your feet.','A statue weeps rainwater.','Your ward charm grows warm.','A stranger repeats a line from your dream.','The sun goes dim for a breath.','A child recites a case number.','Flowers bloom in the rain.','Your reflection does not move with you.','A bell rings from an empty tower.','Every light on the block goes out at once.','A white dog follows you home.','You dream the same dream as your client.','The water in the sink turns brackish.','A shooting star falls toward the harbor.','An old enemy offers help.','A locked door is open.','The city’s name appears in the clouds.','You find a coin from the Drowned Colony.','Every insect stops at once.','A voice says your true name.'], 5) },
    fey: { title: 'Bargain with the Deep', group: 'The Beyond', hint: 'When something from the harbor names its price.',
      rows: U(['Your name','Your reflection','A memory you love','Your firstborn','A year and a day of service','Your voice','A lock of your hair','Your laughter','A true answer to any question','A song never heard before','Your sense of taste','A kiss','A photograph of someone you love','The color of your eyes','A promise to return','Your fear','Your next dream','The last word you will speak','An object you carry','Your loyalty, once, when called'], 5) },
    treasure: { title: 'Evidence and Relics', group: 'The Beyond', hint: 'When you find a reward in a sealed room, a evidence locker, or a dead man’s coat.',
      rows: U(['A purse of old banknotes. Take +2 supply.','Fine jewelry or a family seal. Take +2 supply, or use it to bargain.','A healing draught.','A focus powder.','A ritual page. Roll on the Artifact table for its theme.','A map to a hidden place.','A letter or journal that reveals a secret.','A good pistol or a reinforced coat.','A minor occult charm. Roll on the Artifact tables.','A ward charm.','A saint’s relic.','A key to an unknown door.','A badge, seal, or symbol of authority.','Rare components for a ritual.','A trained dog or a caged bird.','A deed, title, or claim to property.','Something cursed. Roll again for what it seems to be.','An artifact. Roll on the Artifact tables, and give it a story.','Nothing of value—but something that matters to someone you know.','Roll twice.'], 5) },
    magicitem: { title: 'Artifact', group: 'The Beyond', hint: 'Roll once on each column. Decide if it is a minor charm or an artifact, then give it a name and a history.', pair: true, join: ' — ',
      a: U(['Pistol','Knife','Badge','Coin','Photograph','Watch','Ring','Locket','Crown','Camera','Radio','Key','Mirror','Book','Lantern','Bell','Mask','Reel','Bottle','Card','Comb','Glove','Umbrella','Doll','Tuning fork'], 4),
      b: U(['Hums with static','Smells of low tide','Shows the last person who held it','Records a voice that is not there','Opens a door in any wall','Ward off the drowned','Lets you breathe water','Reveals the hidden','Speaks with the dead','Commands the congregation','Charms the mind','Stores a spell','Opens any lock','Grants great strength','Grants great speed','Calls a storm','Summons a servant','Changes your shape','Sees far away','Turns you invisible','Drains a memory','Bends time','Holds a trapped spirit','Points toward the Colony','Remembers a future death'], 4) },
    price: Object.assign({}, base.price, { title: 'Pay the Price', group: 'Fate', hint: 'Roll when you suffer the outcome of a move.' })
  };

  pack.oracleGroups = ['Fate', 'Action and Theme', 'City', 'Place', 'Settlement', 'Character', 'Names', 'The Beyond'];
  pack.oracleGroupLabels = { Settlement: 'Neighborhoods' };
})(window.OB);
