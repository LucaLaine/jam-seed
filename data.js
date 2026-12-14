/*
 * Jam Seed data.
 * - WORDS_RAW: whitespace-separated single words (lowercase; title-cased at runtime).
 * - PHRASES_RAW: one hand-picked phrase per line.
 * - PHRASE_PARTS: building blocks combined by templates in script.js for extra variety.
 * - GENRES: "Name|Short description" grouped under "# Category" lines, scoped to ~3 months of work.
 * Duplicates and blank lines are removed automatically, so adding entries is safe.
 */

const WORDS_RAW = `
ember ash frost tide storm thunder lightning rain fog mist smoke flame spark glacier avalanche volcano
eclipse comet meteor orbit gravity moss fungus spore seed root bloom thorn vine petal pollen hive swarm
nest burrow cave canyon cliff dune oasis swamp marsh reef abyss current whirlpool geyser crater aurora
horizon dusk dawn twilight midnight noon harvest drought flood wildfire earthquake lava crystal quartz
amber obsidian rust salt sand pebble boulder mountain valley river lake island archipelago tundra jungle
forest desert meadow lagoon waterfall iceberg blizzard monsoon hurricane tornado drizzle puddle rainbow
sunrise sunset starlight moonlight shade daylight nightfall equinox solstice tremor sediment fossil
lantern compass key lock mirror clock hourglass bell candle map mask crown ring sword shield anchor rope
ladder bridge door window gate wall tower lighthouse well cage box chest jar bottle letter envelope stamp
photograph camera radio telephone television cassette vinyl piano violin drum whistle kite balloon
umbrella coin dice card puppet doll robot machine engine gear spring magnet battery wire signal antenna
satellite rocket submarine train tram bicycle elevator conveyor cauldron potion scroll book library
archive museum gallery theater circus carnival arcade market bakery diner laundromat hotel motel hospital
prison school office factory warehouse farm garden greenhouse orchard vineyard cemetery temple shrine ruin
castle dungeon labyrinth maze attic basement cellar closet hallway staircase chimney fireplace furnace
kettle teapot spoon fork knife plate bowl cup oven fridge freezer toaster blender sink bathtub faucet
pipe valve pump tank boiler sewer drain tunnel mine quarry dam canal harbor dock pier ferry raft canoe
sailboat yacht tugboat lifeboat buoy net hook bait lure trap snare cannon catapult trebuchet slingshot
boomerang arrow bow spear hammer anvil chisel saw drill nail screw bolt hinge latch padlock vault safe
treasure jewel pearl diamond ruby emerald sapphire gold silver copper iron steel tin lead mercury
chalk ink quill pencil eraser paper scissors glue tape thread needle button zipper ribbon yarn quilt
blanket pillow mattress cradle crib hammock tent campfire backpack canteen flashlight flare beacon
telescope microscope prism lens magnifier periscope sextant globe atlas calendar diary journal notebook
postcard parcel package crate barrel bucket shovel rake wheelbarrow scarecrow windmill waterwheel mill
tractor plow silo barn stable kennel aquarium terrarium snowglobe jukebox typewriter projector film
negative polaroid hologram monitor keyboard joystick cartridge disk server cable router modem pixel
voxel sprite polygon vector shader fractal
echo shadow reflection silence noise rhythm harmony chaos order balance symmetry entropy loop cycle
repetition mutation evolution decay growth rebirth resurrection sacrifice betrayal trust loyalty greed
hunger thirst fear hope despair joy grief nostalgia memory dream nightmare illusion deception disguise
identity secret mystery rumor legend myth prophecy curse blessing ritual oath promise debt inheritance
legacy exile refuge escape pursuit chase hunt ambush siege heist rescue delivery trade barter auction
bargain contract gamble risk luck fate chance choice consequence paradox anomaly glitch error bug virus
infection quarantine isolation connection network link bond tether momentum inertia friction pressure
tension weight scale fragment puzzle pattern code cipher password frequency wavelength static pulse
heartbeat breath blink whisper scream song lullaby anthem chorus melody tempo beat silence verse riddle
boundary border edge center core surface depth layer threshold portal rift void vacuum infinity eternity
moment instant deadline countdown overtime curfew detour shortcut journey voyage pilgrimage expedition
quest errand chore routine habit addiction obsession ambition envy pride shame guilt regret revenge
mercy forgiveness redemption justice rebellion revolution uprising protest strike riot mutiny treason
conspiracy propaganda censorship freedom captivity liberation sanctuary haven shelter bunker
outpost frontier colony settlement kingdom empire republic utopia dystopia apocalypse aftermath recovery
survival extinction migration invasion occupation diplomacy treaty alliance rivalry feud duel tournament
championship trophy medal podium underdog comeback upset victory defeat surrender retreat stalemate
truce ceasefire armistice
moth beetle spider ant bee wasp firefly snail slug worm caterpillar butterfly dragonfly mosquito cricket
grasshopper ladybug scorpion centipede frog toad newt salamander lizard gecko chameleon serpent turtle
tortoise crab lobster shrimp octopus squid jellyfish starfish seahorse whale dolphin shark eel
anglerfish pufferfish crow raven owl sparrow pigeon seagull heron swan penguin flamingo peacock parrot
vulture hawk eagle hummingbird woodpecker fox wolf bear deer moose rabbit hare mouse rat squirrel
hamster cat dog goat sheep cow pig horse donkey mole bat badger otter beaver hedgehog raccoon skunk
possum armadillo sloth koala kangaroo panda tiger lion leopard elephant giraffe hippo rhino camel
llama yak walrus seal narwhal axolotl tardigrade amoeba bacteria lichen mushroom cactus bonsai
ghost spirit golem dragon phoenix kraken mermaid siren gargoyle griffin unicorn yeti goblin troll ogre
gnome fairy pixie sprite wraith banshee vampire werewolf zombie mummy skeleton lich demon angel
djinn genie familiar homunculus chimera hydra basilisk minotaur cyclops leviathan behemoth
witch wizard knight thief pirate ninja detective courier mailman janitor chef gardener keeper shepherd
beekeeper astronaut diver miner explorer cartographer alchemist inventor scientist librarian tailor
blacksmith merchant smuggler clown magician puppeteer conductor mime hermit nomad pilgrim stranger twin
clone doppelganger parasite symbiote host guest tourist lodger landlord tenant neighbor bartender
barista butcher baker florist plumber electrician mechanic engineer architect surveyor sheriff outlaw
bandit mercenary assassin spy diplomat ambassador emperor queen king prince princess jester herald
squire monk nun priest oracle prophet shaman druid ranger hunter trapper fisherman sailor captain
navigator pilot driver conductor stowaway refugee orphan heir rival mentor apprentice student teacher
doctor nurse patient surgeon undertaker gravedigger mortician ferryman lamplighter chimneysweep
sink float fall climb dig drift sail fly glide bounce roll slide push pull stack carry throw catch swing
grapple cut slice fold unfold stretch bend break shatter melt freeze burn grow wither hide seek sneak
watch listen follow lead guide herd gather plant cook brew forge craft paint erase draw write sing dance
march wander return remember forget wake sleep rewind pause hover dive leap crawl tumble spin twist
juggle shuffle sort match swap merge split combine connect disconnect build demolish repair restore
recycle salvage scavenge forage hoard share steal borrow lend sell buy trade dodge parry block deflect
reflect absorb consume devour digest grow shrink inflate deflate pop explode implode collapse expand
evolve adapt mutate transform possess haunt summon banish seal unseal hatch nurture raise tame ride
tow drag hook launch land crash steer navigate explore map chart survey excavate unearth bury plant
harvest water prune graft weave knit sew stitch patch mend glue tape nail weld bolt rivet
fragile hollow invisible tiny giant sticky heavy weightless slippery bouncy fuzzy sharp blunt brittle
elastic magnetic radioactive toxic sacred cursed haunted ancient forgotten abandoned overgrown sunken
floating frozen burning flooded upside-down backwards inverted mirrored hidden buried tangled knotted
twisted crooked broken cracked shattered patched mended rusty dusty shiny glowing flickering fading
dim bright loud quiet silent hungry sleepy restless lonely crowded empty endless finite temporary
permanent random chaotic orderly symmetrical asymmetric unstable stable volatile infinite miniature
colossal microscopic analog digital mechanical organic synthetic artificial wild domestic feral
nocturnal seasonal migratory venomous camouflaged transparent opaque luminous shadowy
`;

const PHRASES_RAW = `
A Mysterious Voice
The Last Lighthouse
Beneath the Surface
Out of Control
Only One Left
Running Out of Time
Lost in Translation
A Stranger Arrives
The Floor Is Lava
Two Sides of the Same Coin
Roles Reversed
It's Not a Bug, It's a Feature
Small World
Bigger on the Inside
Everything Is Connected
Light and Shadow
The Calm Before the Storm
Home Sweet Home
One Last Job
The Long Way Home
Under Pressure
Built to Break
Falling Apart
Holding It Together
A Door That Wasn't There
The House Remembers
Nobody Is Coming
Something in the Water
Don't Look Back
Follow the Light
The Wrong Address
Wrong Place, Wrong Time
Letters Never Sent
The Final Delivery
After the Flood
Before the Dawn
The Morning After
A Quiet Town
The Empty City
Signal Lost
Static on the Line
Message in a Bottle
A Map With No Edges
Off the Map
Here Be Dragons
The Edge of the World
The Bottom of the Sea
Deeper and Deeper
Climb Higher
What Goes Up
Gravity Is Optional
Upside Down
Inside Out
Back to Front
Mirror, Mirror
The Other Side
Through the Looking Glass
A Hole in the Sky
The Sky Is Falling
Cracks in the Ceiling
The Walls Are Closing In
Room for One More
Last Train Home
The Night Shift
Closing Time
Open All Night
Lights Out
Power Outage
Out of Battery
Low on Fuel
Running on Empty
Borrowed Time
Stolen Moments
A Second Chance
Third Time Lucky
Nine Lives
Thirteen Steps
Seven Doors
One Room
Two Players, One Body
Shared Controls
Three Wishes
A Wish Gone Wrong
Be Careful What You Wish For
The Price of Power
Every Step Costs
You Are the Monster
You Are the Villain
Not the Hero
The Sidekick
The Henchman's Day Off
Unlikely Allies
Enemies to Friends
Strength in Numbers
Alone Together
Sole Survivor
The Last of Its Kind
Extinction Event
Uncharted Waters
New Neighbors
The Neighbor's Garden
A Garden in Space
Reclaimed by Nature
Overgrown
The Machines Are Dreaming
Ghost in the Machine
A Robot Learns to Love
The Lost Robot
Clockwork Heart
A Heart of Gold
Fool's Gold
All That Glitters
Buried Treasure
X Marks the Spot
The Map Is Wrong
Wrong Way
Dead End
No Exit
One Way Ticket
The Journey Is the Destination
Are We There Yet?
Pack Light
Everything Must Go
Final Sale
Grand Opening
Under New Management
Help Wanted
Employee of the Month
First Day on the Job
The Tutorial Never Ends
Press Any Key
Insert Coin
Extra Life
High Score
One Hit
Glass Cannon
Fragile Cargo
Handle With Care
This Side Up
Do Not Open
Do Not Disturb
Keep Out
Authorized Personnel Only
Beware of Dog
Mind the Gap
Watch Your Step
Slippery When Wet
Wet Paint
Out of Order
Batteries Not Included
Some Assembly Required
Lost and Found
The Missing Piece
Puzzle Box
A Box of Memories
Fading Memories
A Faded Photograph
The Family Portrait
The Family Business
Grandmother's Recipe
A Secret Ingredient
Too Many Cooks
Recipe for Disaster
Food Fight
The Last Slice
Hungry Ghosts
Feed the Beast
The Beast Within
Wolf in Sheep's Clothing
Counting Sheep
Can't Sleep
Wide Awake
Lucid Dream
Waking Up
A Dream of Flying
Learning to Fly
Wings of Wax
Too Close to the Sun
Catching Stars
Falling Star
Starlight
The Moon Is Missing
Two Moons
The Longest Night
The Shortest Day
Endless Summer
Eternal Winter
The Last Snowfall
Melting Point
Boiling Point
Breaking Point
Point of No Return
No Turning Back
Burn the Bridges
Building Bridges
Connect the Dots
Tangled Threads
Hanging by a Thread
Pulling Strings
The Puppet Master
Cut the Strings
No Strings Attached
Loose Ends
Full Circle
Round and Round
Stuck in a Loop
Déjà Vu
Again and Again
Rinse and Repeat
One More Turn
Turn Back Time
Frozen in Time
Time Stands Still
Time Flies
Killing Time
Out of Time
Time Is Money
Money Can't Buy It
Pay It Forward
Debts to Pay
The Collector
Collect Them All
Too Much Stuff
Spring Cleaning
Moving Day
A New Home
The House Is Alive
The House Is Hungry
Living Furniture
The Chair Is Watching
Eyes in the Dark
Afraid of the Dark
Night Light
The Light at the End
Tunnel Vision
Blind Spot
Hide and Seek
Ready or Not
Tag, You're It
Cat and Mouse
Predator and Prey
The Hunter Becomes the Hunted
Survival of the Fittest
Adapt or Die
Natural Selection
Something Is Growing
Spreading
The Cure
Patient Zero
Keep Your Distance
Too Close for Comfort
Personal Space
Crowded Room
Find the Imposter
Who Did It?
The Butler Did It
A Locked Room
Locked In
Locked Out
Lost the Key
Skeleton Key
The Gatekeeper
Behind Closed Doors
Opening Doors
Knock Knock
Who's There?
Unexpected Guests
Uninvited
The Party Crasher
Life of the Party
The Last Dance
Dance With Death
Dancing in the Rain
Rain Check
Under the Weather
Weather the Storm
Eye of the Storm
Chasing Storms
Lightning Strikes Twice
A Spark of Life
Bring It to Life
Dead or Alive
Graveyard Shift
Back From the Dead
A Friendly Ghost
The Ghost Who Couldn't Scare
Unfinished Business
Haunted by the Past
Echoes of the Past
Voices From Below
The Whispering Woods
Deep in the Forest
The Forest Moves
Walking Trees
Roots Run Deep
Family Tree
Branching Paths
Fork in the Road
The Road Not Taken
Crossroads
The Scenic Route
Off the Beaten Path
Tracks in the Snow
Leave No Trace
Without a Trace
Vanishing Act
Sleight of Hand
Smoke and Mirrors
Hall of Mirrors
House of Cards
Stack the Deck
Wild Card
Ace in the Hole
Roll the Dice
Luck of the Draw
Double or Nothing
All In
The House Always Wins
Beat the Odds
Against All Odds
Long Shot
Underdog
Big Fish, Small Pond
Fish Out of Water
Out of Your Depth
Sink or Swim
Making Waves
Ride the Wave
Low Tide
High Tide
Shipwrecked
Stranded
Desert Island
Misfits
Outcasts
Secondhand
Hand-Me-Downs
Many Hands
Lend a Hand
Hand in Hand
Just Out of Reach
Reach for the Sky
Sky High
Head in the Clouds
Cloud Nine
Castles in the Air
Floating Islands
Sky Pirates
Pirate Radio
Walk the Plank
Mutiny
Abandon Ship
All Hands on Deck
Overboard
Lost at Sea
Sea Monster
Leviathan
Oxygen Running Low
Hold Your Breath
One Breath
Last Breath
Second Wind
Blown Away
Paper Airplane
Paper Thin
Origami
Fold It
Cut and Paste
Too Many of Me
Meet Yourself
Past Self
Future Self
Letter to Your Future Self
Time Capsule
Ancient Ruins
Lost Civilization
Forgotten Gods
A God Is Born
Divine Intervention
Act of God
Leap of Faith
Trust Fall
Trust No One
Broken Trust
Broken Promises
A Promise Is a Promise
Pinky Swear
Heart on Your Sleeve
Heart of Stone
Cold Feet
Thin Ice
Breaking the Ice
Snowed In
Snowball Effect
Chain Reaction
Domino Effect
Butterfly Effect
Cause and Effect
Ripple Effect
One Small Step
Baby Steps
Growing Pains
Coming of Age
Getting Old
The Last Birthday
Surprise Party
A Gift Unopened
Return to Sender
Lost in the Mail
Special Delivery
The Messenger
Don't Shoot the Messenger
Broken Telephone
Word of Mouth
Rumor Has It
Keep a Secret
The Secret Room
The Secret Garden
Hidden in Plain Sight
Camouflage
Blend In
Stand Out
Odd One Out
Spot the Difference
Same but Different
Opposites Attract
Push and Pull
Tug of War
Tipping Point
Delicate Balance
On the Edge
Over the Edge
Cliffhanger
Hanging On
Letting Go
Moving On
The Last Goodbye
Hello, World
First Contact
We Come in Peace
Take Me to Your Leader
Invasion
Defend the Base
Hold the Line
Last Stand
Fortress
Build and Defend
Stack It
Higher and Higher
Tall Order
Order Up
Orders From Above
Following Orders
Disobey
Break the Rules
Change the Rules
New Rules Every Round
House Rules
Unwritten Rules
Lawless
Wanted
Bounty
On the Run
Getaway
Jailbreak
Escape the Room
Escape Velocity
Leaving Orbit
Space Junk
Spaceship Janitor
Life Support
Engine Trouble
Something Broke
Held Together With Tape
Scrap Heap
One Person's Trash
Treasure in the Trash
Trash Day
A Second Life
Nothing Goes to Waste
Leftovers
The Last Bite
Midnight Snack
Sweet Tooth
Sugar Rush
Coffee Break
Vacation Gone Wrong
Road Trip
Tourist Trap
Souvenir
Postcard From Nowhere
Middle of Nowhere
Somewhere Else
Anywhere but Here
Back and Forth
Left Behind
Right Turns Only
Only Go Forward
Can't Stop Moving
Keep Moving
Don't Blink
Don't Wake the Baby
Don't Feed the Animals
Don't Touch Anything
Don't Press the Button
The Big Red Button
Self Destruct
Countdown
Ten Seconds
Sixty Seconds
One Minute to Midnight
Five More Minutes
Last Minute
Just in Time
Late for Work
Rush Hour
Traffic Jam
Speed Bump
Pit Stop
Finish Line
Photo Finish
Second Place
Sore Loser
Winner Takes All
Everyone Wins
No One Wins
Stalemate
Checkmate
A Pawn's Journey
Climbing the Ladder
Snakes and Ladders
Office Politics
A Meeting That Could Have Been an Email
Reply All
Paperwork
Red Tape
Stamp of Approval
Signed in Blood
Blood Moon
Red Sky at Night
Northern Lights
Lost Compass
True North
Polar Opposites
Hot and Cold
Fire and Ice
Playing With Fire
Where There's Smoke
Smoke Signals
Signal Fire
Light the Way
Guiding Light
Lights, Camera, Action
Stage Fright
Behind the Curtain
The Show Must Go On
Encore
Curtain Call
Final Act
Plot Twist
Unreliable Narrator
The Narrator Lies
Breaking the Fourth Wall
Someone Is Watching
Under the Microscope
Tiny Worlds
A World in a Jar
Ship in a Bottle
Snow Globe
Dollhouse
Toy Box
When the Toys Wake Up
Playtime's Over
Recess
Detention
Pop Quiz
Science Fair
Mad Science
Experiment Gone Wrong
Lab Rat
Test Subject
Trial and Error
Page Not Found
Connection Lost
Loading
Lag
Low Resolution
Pixel Perfect
Out of Bounds
Off the Grid
Back to Square One
Starting Over
New Game Plus
Cheat Code
Hidden Level
Secret Ending
Bad Ending
Happy Ending
Ever After
Once Upon a Time
In a Land Far Away
Long Ago
The Wait Is Over
Waiting Room
Take a Number
Now Serving
The Customer Is Always Right
Complaints Department
Lost Luggage
Baggage Claim
Emotional Baggage
Heavy Load
Carry the Weight
The Weight of the World
On Your Shoulders
Piggyback
Hitchhiker
Along for the Ride
Wild Ride
Rollercoaster
Abandoned Amusement Park
The Carnival Comes to Town
Fortune Teller
Read the Signs
Bad Omen
Black Cat
Broken Mirror
Seven Years of Bad Luck
Lucky Charm
Four-Leaf Clover
Down the Rabbit Hole
Mad Tea Party
Tea Time
Storm in a Teacup
Pressure Cooker
Simmer
Half-Baked
Fresh From the Oven
Bread and Butter
Butterfingers
Slippery Slope
Downhill
Uphill Battle
Base Camp
Thin Air
Out of Thin Air
Vanish
Gone
Missing Person
Search Party
Search and Rescue
Rescue Mission
Mission Control
Launch Day
Liftoff
Crash Landing
Soft Landing
Kickoff
Halftime
Final Whistle
Sudden Death
Extra Innings
Foul Play
Fair Play
Teamwork
Divide and Conquer
Split Up
Two Minds
Hive Mind
Swarm Intelligence
Colony
Ant Farm
Busy as a Bee
Queen Bee
Worker Bee
Autopilot
Remote Control
Backseat Driver
Passenger Seat
Take the Wheel
Wheels Within Wheels
Gears Turning
Cogs in the Machine
Well-Oiled Machine
Oil and Water
Water Under the Bridge
Troll Under the Bridge
Bridge to Nowhere
Endless Road
Endless Stairs
Infinite Hallway
Impossible Geometry
Optical Illusion
Forced Perspective
Change of Perspective
Point of View
Bird's-Eye View
Through Their Eyes
In Their Shoes
Walk a Mile
Paper Cranes
Kites in the Wind
Balloon Journey
Up, Up and Away
Full of Hot Air
Air Raid
Shelter
Bunker
Underground
Down in the Mines
Canary in the Coal Mine
Strike Gold
Gold Rush
Rush Job
Clean Sweep
Dust Bunnies
Swept Under the Rug
Skeletons in the Closet
Monster Under the Bed
Monster in the Closet
Night Terrors
Things That Go Bump
Creaking Floorboards
Footsteps Above
Knocking From Inside
The Basement Door
Never Go in the Attic
Attic Treasures
Grandpa's Workshop
Rusty Nail
Nailed It
If It Ain't Broke
Broken Things
Kintsugi
Beautiful Scars
Battle Scars
War Stories
Tall Tales
The One That Got Away
Bait and Switch
Hook, Line and Sinker
Gone Fishing
Catch of the Day
Set Free
Caged Bird
Free as a Bird
Early Bird
Night Owl
Carrier Pigeon
Paper Trail
Follow the Breadcrumbs
Gingerbread House
Trick or Treat
Masquerade
Behind the Mask
Many Faces
Faceless
Nameless
What's in a Name?
Name Tag
Identity Crisis
Who Am I?
Body Swap
Possession
Mind Control
Telekinesis
Psychic Hotline
Senses Swapped
Sound Only
In the Dark
Echolocation
Blindfolded
No Hands
One Button
Left Hand Only
Reversed Controls
Mirrored
Backwards
Rewind
Slow Motion
Fast Forward
Freeze Frame
Stop Motion
Flipbook
Doodles Come Alive
Sketchbook
Blank Canvas
Paint the Town
Color Returns
A World Without Color
Black and White
Shades of Gray
Pot of Gold
End of the Rainbow
Prism
Spectrum
Neon Nights
Rainy Neon Streets
Back Alley
Black Market
Night Market
Market Crash
Supply and Demand
Hostile Takeover
Lemonade Stand
When Life Gives You Lemons
Sour Grapes
Bad Apple
Rotten to the Core
Meltdown
Aftermath
Aftershock
Ground Zero
Rebuild
Starting From Scratch
Rise From the Ashes
Born Again
Reincarnation
Cat Nap
Hibernation
Cryosleep
Wake-Up Call
Alarm Clock
Snooze
A Light in the Window
The Last Candle
Keep the Fire Burning
The Fire Goes Out
Tend the Flame
Cold Open
The Long Winter
First Frost
Spring Thaw
Summer's End
Autumn Leaves
Harvest Moon
Seasons Change
Weather Report
Forecast: Chaos
Sunny With a Chance of Doom
The Sun Won't Set
The Sun Never Rises
Eternal Night
Day and Night
Day One
The Final Day
Yesterday's News
Old News
Breaking News
Fake News
Headlines
Extra! Extra!
The Paper Route
Read Between the Lines
Fine Print
Terms and Conditions
Small Print, Big Problem
Lost in the Library
Overdue Books
The Book Reads You
Pages Missing
The Final Chapter
Write Your Own Ending
The Author Is Dead
Ink and Paper
Blot
Doodle
Scribble
The Lighthouse Keeper
The Last Ferry
Bridge Out
Road Closed
Under Construction
Wrecking Ball
Demolition Day
Moving Walls
Shifting Sands
Quicksand
Sinking Feeling
Rising Water
The Flood Is Coming
Higher Ground
Hold the Door
Shut the Gate
Gate Crasher
The Wall Must Fall
Over the Wall
Under the Fence
Greener Grass
Grass Is Greener
Lawn Care
Weeds
Pest Control
Exterminator
Bugs in the System
Infestation
Rats in the Walls
The Cat Came Back
Lost Pet
Good Boy
Walking the Dog
Fetch
Sit, Stay
Leash
Off the Leash
Unleashed
Born Wild
Call of the Wild
Back to Nature
Into the Wilderness
Campfire Stories
Ghost Stories
Lights in the Sky
Strange Signals
Radio Silence
Dead Air
Frequency
Tune In
Channel Surfing
Late Night TV
Test Pattern
Rerun
Season Finale
Previously On
To Be Continued
The End?
Not the End
Every End Is a Beginning
Beginnings
First Steps
Hatchling
New Life
Nursery
Raising a Monster
Monster Parents
Babysitter
Feeding Time
Mealtime
Picky Eater
Eat Your Vegetables
Grow Your Own
Seeds of Change
Plant a Tree
The Last Tree
One Seed
Pollinate
Bloom Where You're Planted
Wilted
Thorns and Roses
Every Rose Has Thorns
Poison Ivy
The Fungus Among Us
Spore Season
Mold
Rot
Compost
Circle of Life
Food Chain
Top of the Food Chain
Bottom Feeder
Scavenger
Vultures Circling
Carrion
Bones
Skeleton Crew
Bare Bones
Make No Bones
Chilled to the Bone
Shiver
Goosebumps
Heebie-Jeebies
Jump Scare
Fright Night
Haunted Hotel
Check In, Never Check Out
Room Service
Housekeeping
The Twelfth Floor
Missing Floor
Elevator Music
Stuck in an Elevator
Going Up
Going Down
Ground Floor
Penthouse
Basement Level
Sublevel Zero
Deep Underground
The Core
Journey to the Center
Hollow Earth
Inner World
Outer Space
Zero Gravity
Weightless
Floating Away
Drifting Apart
Lost Signal
Comms Down
Mayday
SOS
Distress Call
Rescue Me
Save the Princess
The Princess Saves Herself
Damsel Not in Distress
Dragon's Hoard
Slay the Dragon
Befriend the Dragon
Dragon Sitter
Knight Errant
Quest for the Grail
Fetch Quest
Side Quest
The Main Quest Can Wait
Level Up
Grinding
Power Creep
Overpowered
Underpowered
Nerfed
Buffed
Patch Notes
Speedrunner
Any Percent
No Damage
Permadeath
Hardcore
One Life
Lives Remaining
Respawn
Checkpoint
Save Point
Save Scumming
Corrupted Save
Memory Leak
Out of Memory
Stack Overflow
Infinite Loop
Null
Undefined
Divide by Zero
Blue Screen
Reboot
Factory Reset
Have You Tried Turning It Off?
Unplugged
Power Surge
Short Circuit
Live Wire
Electric Dreams
Androids
Rogue AI
Kill Switch
Off Switch
On/Off
Binary
Ones and Zeros
Bits and Pieces
Odds and Ends
Spare Parts
Frankenstein's Workshop
Stitched Together
Patchwork
Quilted
Knitted World
Yarn Ball
Unravel
Pull the Thread
Loose Thread
Needle in a Haystack
Haystack
Scarecrow
Crows
Murder of Crows
Parliament of Owls
Flock
Herd
Stampede
Pack Mentality
Lone Wolf
Howl at the Moon
Full Moon
New Moon
Moonlighting
Second Job
Side Hustle
Gig Economy
Overworked
Burnout
Day Off
Lazy Sunday
Monday Morning
Weekend Warrior
Holiday Rush
Black Friday
Last-Minute Shopping
Wrapping Paper
Unboxing
What's in the Box?
Mystery Box
Loot Box
Treasure Chest
Mimic
Trapped Chest
Booby Trap
Pitfall
Spikes
Rolling Boulder
Pressure Plate
Lever Puzzle
Secret Passage
Hidden Door
False Wall
Trap Door
Sliding Puzzle
Missing Tile
The Last Piece
Jigsaw
Assemble
Some Glue Required
Instructions Unclear
Lost the Manual
Read the Manual
User Error
Operator Error
Human Error
Human Resources
Inhuman
Not Quite Human
Almost Human
Uncanny Valley
Puppet Show
Marionette
Ventriloquist
Dummy
Crash Test
Test Drive
Joyride
Getaway Car
Car Chase
Police Chase
Cops and Robbers
The Heist
Inside Job
Safe Cracker
Vault Door
Bank Run
Counterfeit
Forgery
Art Thief
Priceless
Museum After Dark
Statues Move
Don't Turn Around
Behind You
Over Your Shoulder
Look Up
Look Down
Look Closer
Zoom In
Zoom Out
The Big Picture
Small Details
Micro Management
Giant Steps
Giant Problem
Tiny Hero
Shrinking Violet
Grow and Shrink
Size Matters
Scaling Up
Scaling Down
Stretch Goal
Rubber Band
Bounce Back
Spring Loaded
Coiled
Wound Up
Clockwork
Tick Tock
Time Bomb
Ticking Clock
Clock Tower
Midnight Bell
Bell Tower
For Whom the Bell Tolls
Saved by the Bell
Ring the Alarm
False Alarm
Fire Drill
Fire Escape
Emergency Exit
Exit Strategy
Escape Plan
Plan B
Backup Plan
No Plan
Improvise
Make It Up as You Go
Winging It
Fly by Night
Night Flight
Red-Eye
Jet Lag
Turbulence
Air Pocket
Pocket Dimension
Pocket Universe
Parallel Worlds
Alternate Timeline
What If?
Butterfly Wings
Metamorphosis
Cocoon
Chrysalis
Shedding Skin
New Skin
Thick Skin
Skin Deep
Beauty and the Beast
Beastly
Feral
Domesticated
Housebroken
House Arrest
Grounded
No Phone
Unplugged Weekend
Digital Detox
Screen Time
Doomscrolling
Going Viral
Influencer
Followers
Cult Following
The Cult Next Door
Secret Society
Members Only
VIP
Guest List
Not on the List
Bouncer
Velvet Rope
Red Carpet
Paparazzi
Fame
Fifteen Minutes of Fame
Has-Been
Comeback Tour
Reunion
Old Friends
Long Lost Twin
Separated at Birth
Long Distance
Pen Pals
Love Letters
Secret Admirer
Matchmaker
Blind Date
Speed Dating
Third Wheel
Love Triangle
Heartbreak
Mending Hearts
Heart Transplant
Spare Heart
Clockwork Organs
The Tin Heart
Hollow Inside
Empty Shell
Shell Game
Hermit Crab
House on Your Back
Tiny Home
Mobile Home
Home on Wheels
Walking City
The City Sleeps
City That Never Sleeps
Sleepwalker
Dreamwalker
Dream Thief
Dream Catcher
Nightmare Fuel
Bad Dream
Recurring Dream
Same Dream Every Night
Wake Me Up
Can't Wake Up
Sleep Paralysis
Insomnia
Counting Down
Last One Standing
King of the Hill
Capture the Flag
Musical Chairs
Hot Potato
Simon Says
Red Light, Green Light
Follow the Leader
Freeze Tag
Duck, Duck, Goose
Hopscotch
Jump Rope
Marbles
Paper, Rock, Scissors
Heads or Tails
Pick a Card
Shuffle
Draw Two
Skip a Turn
Your Move
Endgame
`;

// Building blocks for template-generated phrases (see script.js).
const PHRASE_PARTS = {
  adjectives: `Forgotten Hidden Broken Lonely Silent Hollow Ancient Endless Lost Wandering Sleeping Burning
    Frozen Sunken Floating Crooked Shattered Whispering Restless Borrowed Stolen Haunted Clockwork Paper Glass
    Iron Golden Rusty Tiny Giant Invisible Upside-Down Secret Forbidden Cursed Mechanical Living Fading
    Flickering Midnight Crimson Silver Velvet Electric Wooden Patchwork Feral Gentle Reluctant Accidental
    Unlikely Curious Abandoned Distant Final Impossible Infinite Little Melancholy Mysterious Peculiar Quiet
    Stubborn Tired Wild Weary Overgrown Underground Starlit Moonlit Rainy Foggy Dusty Sticky Heavy Hungry
    Sleepy Nervous Brave Clumsy Hollow Bitter Fragile Humble Last Lucky Unlucky Noisy Second Strange Sudden
    Tangled Unseen Unwanted Vanishing Wretched Neon Pale Drowned Buried Weightless Backwards Rotten Sweet`,
  nouns: `Voice Lighthouse Door Key Clock Mirror Lantern Map Garden Kingdom Machine Robot Ghost Letter Song
    Island Tower Train Bridge City Village Forest Ocean Star Moon Crown Mask Puppet Heart Shadow Signal
    Compass Bell Well Cage Cat Fox Wolf Moth Whale Crow Knight Witch Thief Detective Courier Gardener
    Astronaut Diver Stranger Traveler King Queen Child Dragon Golem Spirit Dream Memory Promise Recipe
    Melody Planet Comet Satellite Submarine Elevator Hotel Library Museum Carnival Circus Diner Bakery
    Factory Orchard Cathedral Labyrinth Attic Staircase Umbrella Balloon Kite Teapot Suitcase Typewriter
    Radio Telescope Hourglass Candle Feather Seed Flower Tree Mountain River Storm Cloud Ember Ship Raft
    Engine Scarecrow Snowman Jukebox Gramophone Carousel Windmill Greenhouse Mine Tunnel Sword Shield Potion
    Book Photograph Postcard Doll Toy Beetle Jellyfish Octopus Rabbit Owl Bear Hermit Prince Heir Twin
    Clone Orphan Giant Monster Sun Rain Wish Riddle Coin Dice Card Room House`,
  // "X of Y" endings
  ofs: `Echoes|Whispers|Ashes|Bones|Thorns|Glass|Smoke|Silence|Shadows|Secrets|Dreams|Memories|Tomorrow|
    Yesterday|Midnight|Dust|Rust|Stars|Storms|Tides|Lost Things|Broken Promises|Forgotten Names|Endless Rain|
    a Thousand Doors|Small Things|Second Chances|Salt|Honey|Teeth|Feathers|Mirrors|Clocks|Lanterns|Sorrow|
    Wonder|Hunger|Embers|Static|Moss|Paper|Strings|Keys|Masks|the Deep|the Lost|the Forgotten|the Drowned|
    the Sleeping|No Return|Many Faces|Ten Thousand Steps|Falling Leaves|Quiet Hours|Old Songs|Little Lies`,
  // places for "Beneath the X", "Beyond the X", etc.
  places: `Sea|Ice|Stairs|Waves|Clouds|City|Forest|Static|Moon|Wall|Veil|Horizon|Surface|Snow|Dunes|Mountain|
    Mirror|Fog|Storm|Stars|Floorboards|Glass|Ruins|Rain|Bridge|Hill|Lake|Garden|Sand|Mist|Ashes|Canopy|Ocean|
    Woods|Valley|Map|Screen|Bed|Stage|Tracks|Ridge|Clocktower|Lighthouse|Waterline|Treeline`,
  placePreps: `Beneath the|Beyond the|Lost in the|Above the|Across the|Under the|Behind the|Inside the|
    Through the|Past the|Into the|Below the|Over the|Return to the|Escape the|Echoes Beyond the`,
  // possessive templates: "The Witch's Recipe"
  owners: `Witch|Gardener|Clockmaker|Lighthouse Keeper|Cartographer|Alchemist|Puppeteer|Beekeeper|Astronaut|
    Detective|Ghost|Robot|Giant|Dragon|King|Queen|Thief|Courier|Ferryman|Baker|Tailor|Hermit|Stranger|
    Magician|Collector|Inventor|Scarecrow|Mermaid|Pirate|Janitor|Librarian|Mail Carrier|Night Guard|
    Shopkeeper|Blacksmith|Fisherman|Knight|Squire|Monster|Mayor|Sheriff|Chef|Shepherd|Miner|Diver|Mole`,
  possessions: `Recipe|Last Wish|Secret|Lantern|Apprentice|Garden|Revenge|Promise|Journal|Map|Lullaby|
    Shadow|Debt|Key|Dilemma|Mistake|Masterpiece|Farewell|Gambit|Heist|Day Off|Retirement|Shopping List|
    Final Delivery|Lost Hat|Nightmare|Pet|Bargain|Curse|Inheritance|Labyrinth|Toolbox|Clock|Ghost|
    Daughter|Rival|Last Stand|First Day|Lost Key|Big Break|Bad Day|Second Chance|Hidden Room|Diary`,
  // "When the Clock Stops"
  verbs: `Stops|Breaks|Sleeps|Wakes|Sings|Falls|Speaks|Burns|Melts|Disappears|Returns|Remembers|Forgets|
    Shrinks|Grows|Runs Out|Goes Dark|Starts Ticking|Moves|Leaves|Arrives|Stays|Cries|Laughs|Lies|Floats|Sinks|Hungers`,
};

// Genres scoped so a small team can finish one in about 3 months.
// "# Category" lines group the genres below them; fusion mode pairs genres from different categories.
// Each genre line is "Name|Short description".
const GENRES = `
# Platforming
Platformer|Run, jump and land your way to the end.
Precision Platformer|Tight controls, brutal jumps, instant respawns.
Puzzle Platformer|Platforming where every room is a riddle.
3D Platformer|Jump around a compact 3D playground.
Auto-Scrolling Platformer|The screen moves on; keep up or get squished.
Momentum Platformer|Build speed on slopes and keep the flow going.
Grappling Platformer|Swing, hook and zip from point to point.
Wall-Jump Climber|Scale a tall shaft one wall jump at a time.
Vertical Climber|Keep going up; don't fall.
Punishing Climber|One long climb where a single slip can cost everything.
Single-Screen Platformer|Every level fits on one screen.
Cinematic Platformer|Deliberate movement, deadly traps, atmosphere first.
Gravity-Flip Platformer|Flip which way is down.
Co-op Platformer|Two players must help each other reach the exit.
Physics Platformer|Your character is wobbly, bouncy or round.
World-Swap Platformer|Switch between two versions of each level to get through.

# Action
Beat 'em Up|Brawl through waves of enemies.
Hack and Slash|Fast melee combat against crowds.
Boss Rush|Nothing but boss fights, back to back.
Arena Brawler|Survive escalating waves inside a single arena.
Top-Down Brawler|Melee scraps seen from above.
Room-Clearing Action|Clear one room of enemies, then the next.
Dodge 'em Up|You can't attack. Just survive.
Parry Game|Every fight hinges on perfectly timed parries.
Minimalist Duel|One-hit duels where timing is everything.
Stealth|Stay unseen and avoid a fight.
Stealth Action|Sneak, strike, vanish.
Heist Game|Plan the job, then watch the plan fall apart.
Chase Game|You're being hunted; keep moving.
Vehicle Combat|Arm a car and smash rivals in an arena.
Tank Battle|Aim, ricochet shots and outmaneuver other tanks.
Dogfight|Arcade plane battles in open skies.
Naval Battle|Ship-to-ship fights with cannons and wind.
Monster Rampage|You're the giant monster; flatten the town.

# Shooter
Bullet Heaven|You are the bullet storm; mow down endless hordes.
Bullet Hell|Weave through screens full of projectiles.
Shoot 'em Up|Scrolling shooter with waves of enemies.
Twin-Stick Shooter|Move with one stick, aim with the other.
Top-Down Shooter|Run and gun from a bird's-eye view.
Run and Gun|Side-scrolling shooting on the move.
Rail Shooter|The path is fixed; your aim is not.
Retro FPS|Fast, sprite-based first-person shooting.
Arena Shooter|Survive and score in a single enclosed arena.
Gallery Shooter|Targets pop up; hit them fast.
Fixed Shooter|Hold the bottom of the screen against what descends.
Inertia Shooter|Drift with momentum while blasting debris.
Artillery Game|Set angle and power, then lob shells across the terrain.
Sniper Game|One shot, careful observation.
Bullet-Time Shooter|Slow time to line up impossible shots.
Solo Extraction|Grab what you can and get out before it's too late.

# Strategy
Tower Defense|Place defenses to stop waves along a path.
Reverse Tower Defense|You're the attacker, sending units through the defenses.
Lane Defense|Hold several lanes against advancing enemies.
Turn-Based Tactics|Position units on a grid and outthink the enemy.
Tactics Puzzle|Fixed tactical scenarios with one best solution.
Hex Skirmish|Short turn-based battles on a hex grid.
Wargame Lite|Small armies, simple rules, big decisions.
Base Defense|Fortify by day, defend by night.
Siege Game|Break into a fortress, or hold one.
Territory Control|Spread across a small map and hold ground.
Commander Game|You give orders; your units act on their own.
Chess Variant|Familiar pieces, new rules.
Abstract Strategy|Simple pieces, deep decisions, no luck.

# Cards & Dice
Deckbuilder|Grow and refine a deck of cards as you play.
Card Battler|Duel opponents with a hand of cards.
Solitaire-like|A single-player card game with a twist.
Dice Builder|Roll, upgrade and combo a pool of dice.
Dice Battler|Roll dice and assign them to actions.
Poker-like|Build scoring hands, then bend the rules.
Trick-Taking Card Game|Win tricks, follow suit, break expectations.
Card Crawler|Explore a dungeon made of cards.
Drafting Game|Pick one, pass the rest.
Push-Your-Luck|Keep going for more, or stop before you bust.
Bag Builder|Draw tokens from a bag you slowly improve.
Slot Machine Builder|Upgrade the reels until the machine breaks.
Tile-Laying|Place tiles to build a map and score points.
Worker Placement|Send a few workers to claim limited actions.
Card Puzzle|Solve fixed puzzles with the hand you're given.
Digital Board Game|A tabletop-style game played on screen.

# Roguelike
Roguelike|Permadeath runs through procedurally generated rooms.
Roguelite|Die, keep a little progress, and try again stronger.
Traditional Roguelike|Turn-based and grid-based, one careful step at a time.
Action Roguelite|Fast real-time combat in short procedural runs.
Puzzle Roguelike|Turn-based, puzzle-like fights in short runs.
Roguelike Deckbuilder|Build a deck over a single run, then start fresh.
Backpack Battler|Arrange items in a grid inventory for synergies.
Descent Game|Go down floor by floor. How deep can you get?
Daily Challenge Game|One seeded run per day, the same for everyone.
Dungeon Crawler|Grid-based exploration of dark corridors.

# Puzzle
Puzzle|Pure brain teasers, one level at a time.
Physics Puzzle|Solve problems with gravity, momentum and things that tip over.
Block-Pushing Puzzle|Push boxes onto goals without getting stuck.
Logic Grid Puzzle|Deduce the solution from clues on a grid.
Falling Block Puzzle|Arrange falling pieces before they stack up.
Match-3|Swap tiles to make matches and chain combos.
Pair-Matching|Find and clear matching pairs.
Programming Puzzle|Solve problems by writing simple instructions.
Escape Room|Get out of a locked space using what you find.
Hidden Object|Search detailed scenes for hidden items.
Sliding Puzzle|Slide pieces into the right arrangement.
Laser Puzzle|Redirect beams with mirrors and prisms.
Pipe Puzzle|Connect the flow from source to goal.
Circuit Puzzle|Wire up logic to make the lights turn on.
Rotation Puzzle|Rotate pieces, or the whole world, to line things up.
Perspective Puzzle|Change the view to change what's possible.
Time-Loop Puzzle|Replay the same moments with more knowledge each time.
Rewind Puzzle|Undoing time is the core mechanic.
Recursion Puzzle|Levels inside levels inside levels.
Line-Drawing Puzzle|Draw one path that satisfies every rule.
Color-Mixing Puzzle|Blend colors to match the target.
Packing Puzzle|Fit every shape into the space.
Ice-Sliding Puzzle|You slide until you hit something.
Clone Puzzle|Record yourself, then cooperate with past copies.
Gravity Puzzle|Change gravity to move everything around.
Bridge-Building Puzzle|Build structures that hold under load.
Chain-Reaction Puzzle|Set off one thing and let the cascade do the rest.
Contraption Builder|Assemble a silly machine to complete a simple task.
Rule-Discovery Puzzle|Work out the unspoken rules from examples.
Minesweeper-like|Read number clues to avoid hidden danger.
Mechanism Puzzle|Fiddle with intricate boxes, locks and devices.
Crowd-Guiding Puzzle|Lead a group of wanderers to safety with indirect tools.

# Narrative
Walking Simulator|Atmosphere and story discovered by exploring.
Narrative Adventure|A story-first game with light interaction.
Point-and-Click Adventure|Click on things, collect items and solve odd puzzles.
Single-Room Adventure|A whole adventure inside one detailed room.
Visual Novel|Read, choose and follow branching routes.
Interactive Fiction|A story told in text and shaped by choices.
Text Parser Adventure|Type commands, read what happens.
Choice-Driven Narrative|Quick decisions with consequences that pile up.
Branching Short Story|One sitting, many endings.
Dating Sim|Build relationships through conversation and choices.
Conversation Game|Dialogue is the only verb.
Epistolary Game|Tell the story through letters, emails or documents.
Desktop Simulator|Investigate through a fake computer desktop.
Detective / Deduction|Gather clues and name the culprit.
Investigation Game|Examine scenes and piece together what happened.
Courtroom Drama|Present evidence and catch lies in testimony.
Interrogation Game|Question suspects and spot contradictions.
Document Inspector|Check paperwork against the rules and decide who passes.
Memory Exploration|Walk through someone's memories to understand them.
Vignette Collection|A handful of short scenes tied together by a theme.
Journaling Game|Reflect, write and react to prompts.
Slice of Life|Small everyday moments that matter.

# Horror
Survival Horror|Scarce resources, scary things and nowhere safe.
Psychological Horror|Dread that comes from the mind, not just monsters.
Found-Footage Horror|Explore through a camera lens.
Analog Horror|Unsettling tapes, broadcasts and static.
Lo-Fi Horror|Low-poly, short and deeply uneasy.
Spot-the-Anomaly|Notice what changed before it's too late.
Hide-and-Seek Horror|Something hunts you. Hide well.
Night Shift Horror|Survive a shift by watching cameras and doors.
Cosmic Horror|Small humans, huge unknowable things.
Horror Comedy|Scary situations played for laughs.
Liminal Spaces|Explore empty, familiar places that feel wrong.

# Sim & Cozy
Cozy Game|Low stakes and gentle goals in a warm atmosphere.
Cooking Game|Prepare dishes fast and get the orders right.
Virtual Pet|Care for a creature that depends on you.
Fishing Game|Cast, wait, reel and discover what's down there.
Job Simulator|Do a specific job, absurdly or faithfully.
Delivery Game|Get the package from A to B, whatever it takes.
Small Survival|Get through a few nights with what you can scavenge.
Idle / Incremental|Numbers go up; unlock systems over time.
Clicker|Click to earn, spend to click better.
Cleaning Game|Make a filthy place spotless.
Restoration Game|Repair and restore old objects.
Organizing Game|Find a place for everything.
Decorating Game|Arrange a space until it feels right.
Gardening Game|Grow one small garden your own way.
Photography Game|Explore and capture the perfect shot.
Caretaking Game|Look after someone or something for a short while.
Bartending Game|Mix drinks and listen to customers.
Tinkering Game|Take apart and fix gadgets on your workbench.
Traffic Controller|Route trains, planes or cars without collisions.
Chill Driving|A calm drive with nowhere to be.

# Arcade
Score Attack Arcade|One screen, one mechanic, chase the high score.
Endless Runner|Keep running and dodging as long as you can.
Snake-like|Grow longer, steer carefully, don't bite yourself.
Maze Chase|Collect everything in the maze while pursuers close in.
Crossing Game|Get across busy lanes in one piece.
Brick Breaker|Bounce a ball to smash every block.
Pinball|Flippers, bumpers and multiball.
One-Button Game|Everything is controlled with a single input.
Stacking Game|Pile things up without toppling them.
Balance Game|Keep something from tipping over.
Catch Game|Catch the good stuff, avoid the bad.
Whack-a-Mole|React fast to things popping up.
Timing Game|Everything comes down to pressing at the right moment.
Reaction Game|Pure reflexes, measured in milliseconds.
Hyper-Casual|One tap, instant fun, infinite retries.
Claw Machine|Grab prizes with a frustratingly weak claw.

# Racing & Movement
Arcade Racer|Fast, forgiving racing with drifts and boosts.
Top-Down Racer|Race from above on tight tracks.
Time Trial|You versus the clock.
Combat Racer|Race and attack your rivals.
Drift Game|Score points by sliding sideways.
Physics Driving|Wobbly vehicles over rough terrain.
Boat Racing|Race on choppy water.
Downhill|Ride, ski or roll down a mountain.
Skateboarding|Chain tricks and find grind lines.
Parkour|Flow across rooftops and walls.
Flight / Gliding|The joy of moving through the air.
Sailing|Read the wind and navigate.
Diving Game|Explore underwater with limited air.

# Sports
Arcade Sports|Simplified, exaggerated sports action.
Physics Golf|Get the ball in the hole any way physics allows.
Minigolf|Short holes with silly obstacles.
Bowling|Roll the ball, knock down the pins.
Billiards-like|Angles, spin and pockets.
Curling-like|Slide, sweep and knock rivals out of the house.
Dodgeball|Throw, catch, dodge.
Tennis-like|Rally back and forth until someone misses.
Archery|Account for wind and gravity.
Sumo / Push-Out|Shove opponents out of the ring.

# Music & Rhythm
Rhythm Game|Act on the beat.
Rhythm Action|Fight, move or dodge in time with the music.
Music Toy|Playful, open-ended sound making.
Music Sequencer|Compose loops to solve challenges.
Musical Puzzle|Solve puzzles with melodies and notes.
Audio-Only Game|Play by sound alone.
Interactive Music Video|Play through a single song.

# Party & Multiplayer
Party Game|Chaotic short rounds for a group on one screen.
Microgame Collection|A rapid-fire string of five-second games.
Local Co-op|Work together on the same couch.
Couch Versus|Friends compete on one screen.
Cooperative Chaos|A shared task that falls apart without teamwork.
Asymmetric Local Co-op|Two players with very different roles and views.
One-Controller Co-op|Two people share one controller.
Hot-Seat Game|Pass the controller between turns.
Last One Standing|Knock your friends off the stage.
Drawing Party Game|Draw it, then guess it.
Bluffing Game|Lie convincingly and catch the liars.

# Sandbox & Toys
Physics Sandbox|A playground of systems to poke at.
Destruction Sandbox|Break things in satisfying ways.
Digital Toy|No goals, just something satisfying to play with.
Falling-Sand Sandbox|Pour, burn and mix particles.
Level-Editor Game|Building levels is the game.
Creature Builder|Assemble a creature and see how it moves.
Vehicle Builder|Bolt parts together and test what you made.
Ecosystem Sim|Set up a tiny world and watch it balance itself.
Cellular Automaton|Simple rules, emergent patterns.
Generative Art Toy|Make pretty things from simple inputs.

# Exploration
Exploration|Find what's out there; the map is the reward.
Tiny Open World|A small world packed with secrets.
Cartography Game|Map the world as you explore it.
Excavation|Dig carefully and uncover what's buried.
Planet Hopping|Visit a handful of strange little planets.
Spelunking|Descend into caves with limited light and rope.
Hiking Game|A peaceful trek up a mountain.
Treasure Hunt|Follow clues to buried loot.

# Words & Knowledge
Typing Game|Your keyboard is your weapon.
Word Game|Make, guess or unscramble words.
Word Guessing|Guess the hidden word with limited tries.
Crossword-like|Fill a grid from clues.
Word Search|Hunt for words hidden in a grid.
Spelling Battle|Spell words to attack.
Language Puzzle|Decipher an unknown language from context.
Cipher Game|Crack codes and secret messages.
Poetry Game|Assemble verses from fragments.
Trivia Game|Know things, score points.
Quiz Show|A game show with a host and rising stakes.

# Experimental
Art Game|Experience comes first and mechanics second.
Experimental|Break a convention and see what happens.
Anti-Game|Subvert what players expect from a game.
Meta Game|The game knows it's a game.
Empathy Game|Put the player in someone else's situation.
Serious Game|Tackle a real issue through play.
Educational|Learn something real by playing.
Ambient Game|Calm, atmospheric and barely interactive.
`;
