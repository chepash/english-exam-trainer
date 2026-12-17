// Дополнительные примеры для просмотра слов. Строка: слово (точно как в words.js) | пример | пример | ... , само слово в {скобках}
// Первый пример берётся из words.js, в тесте используется только он.
const EXAMPLES = `
adventurous|Try the octopus! Be a bit more {adventurous} with food.|My grandparents are surprisingly {adventurous} travellers.
agreeable|We spent an {agreeable} evening chatting by the fire.|He was in an {agreeable} mood and said yes to everything.
conscientious|A {conscientious} doctor never ignores small symptoms.|He is very {conscientious} about paying his bills on time.
down-to-earth|I like her {down-to-earth} advice: it always works.|The actors were friendly and {down-to-earth}.
enthusiastic|The audience gave the band an {enthusiastic} welcome.|He didn't sound very {enthusiastic} about my idea.
extroverted|{Extroverted} people often enjoy working in sales.|She became more {extroverted} after moving to a big city.
introverted|{Introverted} people often prefer texting to calling.|As a child I was shy and {introverted}.
neurotic|Stop being so {neurotic}: the door is locked!|The film is about a {neurotic} writer who is afraid of everything.
stable|The patient's condition is now {stable}.|He finally has a {stable} job with a regular salary.
unstable|Don't stand on that chair: it's {unstable}.|She was emotionally {unstable} after the accident.
an armchair critic|It's easy to be an {armchair critic} when you don't have to do the work.|The internet is full of {armchair critics} who know how to run the country.
a busybody|Don't be such a {busybody}! It's none of your business.|Some {busybody} told my parents about the party.
to categorize|The books are {categorized} by genre.|Researchers {categorized} the answers into three groups.
typology|Linguists use {typology} to compare languages.|She created a {typology} of online shoppers.
a poker face|I can't keep a {poker face}: everyone sees when I'm lying.|With a perfect {poker face}, she told us the craziest joke.
a spur|Her success was a {spur} to the whole team.|Competition can be a powerful {spur} to innovation.
a go-getter|We are looking for a young {go-getter} for our sales team.|My brother has always been a {go-getter}, while I prefer a quiet life.
a cheapskate|My uncle is such a {cheapskate} that he reuses tea bags.|The {cheapskate} gave her a free calendar for her birthday.
a worrywart|Don't be such a {worrywart}! The plane won't crash.|I'm a bit of a {worrywart}, so I always arrive two hours early.
a trait|Patience is an important {trait} for a teacher.|They share many personality {traits}.
a know-it-all|My cousin is a {know-it-all} who corrects everybody's grammar.|I don't want to sound like a {know-it-all}, but that's wrong.
a wet blanket|I don't want to be a {wet blanket}, but it's time to go home.|He was such a {wet blanket} that nobody invited him again.
a crunch|Do three sets of twenty {crunches}.|{Crunches} alone won't make you lose weight.
an early bird|The {early bird} catches the worm.|{Early birds} can get a 20% discount before 9 a.m.
to grab|He {grabbed} my arm and pulled me back.|I'll just {grab} my coat and we can go.
a kick-starter|The grant was a {kick-starter} for our small business.|Breakfast is a {kick-starter} for your metabolism.
meditation|She does {meditation} every morning before work.|There are many apps that teach {meditation}.
a night owl|Living with a {night owl} is hard if you get up at six.|{Night owls} often feel sleepy in morning classes.
to reach|We {reached} the hotel just before midnight.|I can't {reach} the top shelf.
tiredness|{Tiredness} is one of the main causes of road accidents.|His eyes were red with {tiredness}.
time management|The course teaches {time management} to new managers.|My {time management} is terrible: I'm always late.
a to-do list|Calling the bank is at the top of my {to-do list}.|My {to-do list} is getting longer and longer.
an ultimate goal|The {ultimate goal} of the project is to help homeless people.|Winning is not our {ultimate goal}: we want to learn.
vision|She shared her {vision} of a school without grades.|The company has lost its {vision}.
a workout|A 20-minute {workout} is better than nothing.|He listens to loud music during his {workouts}.
to catch up on|I need to {catch up on} my emails after the holiday.|We met for coffee to {catch up on} each other's news.
to do push-ups|I try to {do push-ups} every morning.|The coach made us {do} fifty {push-ups} for being late.
to go smoothly|The wedding {went smoothly}, and everyone was happy.|If everything {goes smoothly}, we'll finish by Friday.
to incorporate|The new design {incorporates} many of your ideas.|She {incorporated} jokes into her presentation.
to pull oneself together|He took a deep breath and {pulled himself together}.|I need a minute to {pull myself together} before the interview.
to rush out|She {rushed out} of the room in tears.|Fans {rushed out} to buy the new album.
to set an alarm clock|I always {set} two {alarm clocks} before an early flight.|I forgot to {set} my {alarm clock} and overslept.
to shake off|I can't {shake off} this cold.|He couldn't {shake off} the feeling that someone was watching him.
to visualize|Close your eyes and {visualize} a quiet beach.|I find it hard to {visualize} how the room will look.
on the way|We stopped for petrol {on the way} to the airport.|Don't worry, the ambulance is {on the way}.
inner|Listen to your {inner} voice.|She has great {inner} strength.
a guarantee|The laptop comes with a two-year {guarantee}.|There is no {guarantee} that the plan will work.
to chill out|We spent the weekend {chilling out} at home.|He needs to {chill out} and stop worrying about work.
to ease off|The pain {eased off} after I took the pill.|{Ease off} the gas: there's a speed camera ahead.
to ease up|{Ease up} on him: he's only a beginner.|The snow {eased up} in the afternoon.
to idle away|We {idled away} the afternoon in a café.|Don't {idle away} your summer holidays!
to laze around|He {lazes around} all day while his wife works.|We {lazed around} on the beach for a week.
to lounge around|She {lounged around} in her pyjamas until noon.|Stop {lounging around} on the sofa and do something useful!
to optimize|This app {optimizes} your phone's battery.|They {optimized} the website for mobile users.
to prioritize|You should {prioritize} your health over your career.|The hospital {prioritizes} the most serious cases.
to proceed|We can't {proceed} without the manager's approval.|The work is {proceeding} according to plan.
to rush around|She {rushes around} like crazy before every holiday.|Stop {rushing around} and sit down for a minute.
to slave away|He has been {slaving away} at his thesis for months.|I don't want to {slave away} in an office until I'm 65.
to squeeze somebody/something in|I can {squeeze in} a quick meeting before lunch.|She managed to {squeeze} a workout {in} between two calls.
to wind down|After a hard week, we like to {wind down} with a film.|I need an hour to {wind down} after work.
efficient|Trains are a fast and {efficient} way to travel.|She is an {efficient} assistant who never forgets anything.
entrepreneurial|He has shown {entrepreneurial} talent since childhood.|The city has a strong {entrepreneurial} culture.
inventive|Children are very {inventive} when they are bored.|It was an {inventive} solution to an old problem.
repetitive|The song is so {repetitive} that it gets on my nerves.|{Repetitive} tasks can be done by robots.
snowed under|We're always {snowed under} before Christmas.|Sorry I didn't call: I was {snowed under}.
an advantage|One {advantage} of living here is the clean air.|Tall players have an {advantage} in basketball.
development|Play is important for a child's {development}.|There have been some new {developments} in the case.
earnings|She spends half of her {earnings} on rent.|The company's {earnings} fell last year.
an employee|The firm has over 500 {employees}.|She was chosen as {employee} of the month.
growth rate|The population {growth rate} is slowing down.|Investors love companies with a high {growth rate}.
guilty conscience|It must be your {guilty conscience} speaking.|Her {guilty conscience} kept her awake all night.
inaction|Climate experts warn about the cost of {inaction}.|After months of {inaction}, they finally started repairs.
an income|Families on a low {income} can get help.|Tourism is the island's main source of {income}.
improvisation|The actors forgot their lines, so the scene was pure {improvisation}.|Good teachers are not afraid of {improvisation}.
a manufacturer|Contact the {manufacturer} if the device is broken.|It is one of the largest furniture {manufacturers} in Europe.
means|The bicycle is my main {means} of transport.|They tried to win by any {means}.
a plantation|We visited a tea {plantation} in Sri Lanka.|The old {plantation} is now a museum.
a rate|The bank has raised its interest {rates}.|Children learn at different {rates}.
timber|The ship was carrying {timber} from Finland.|Pine is a cheap type of {timber}.
to affect|The new law {affects} millions of people.|The flood badly {affected} the whole region.
to aim|The campaign {aims} to reduce smoking.|This book is {aimed} at teenagers.
to aspire|She {aspires} to be a surgeon.|As a young man he {aspired} to a political career.
to benefit from|Patients {benefit from} regular exercise.|Who {benefits from} this decision?
to conclude|The jury {concluded} that he was not guilty.|What can we {conclude} from these results?
to confuse|People often {confuse} me with my twin brother.|The instructions {confused} everyone.
to differentiate|Babies soon learn to {differentiate} their mother from other people.|What {differentiates} this phone from the others?
to distinguish|Some people can't {distinguish} red from green.|Her accent {distinguishes} her from the locals.
to draw|The exhibition {draws} thousands of visitors.|She {drew} the curtains and went to bed.
loss-making|The airline cancelled its {loss-making} routes.|He turned a {loss-making} café into a success.
an expense|We had to cut our {expenses}.|The company pays my travel {expenses}.
to force|Bad weather {forced} us to cancel the trip.|Nobody {forced} you to come.
to give up|He {gave up} smoking two years ago.|I {give up}! Tell me the answer.
to influence|My grandmother strongly {influenced} my choice of career.|Don't let your friends {influence} your decision.
to impose on|The government {imposed} a new tax {on} alcohol.|She tries to {impose} her taste {on} the whole family.
to prevent|The rain {prevented} us from playing tennis.|A helmet can {prevent} serious injuries.
to suffer from|She has {suffered from} asthma since childhood.|The region {suffers from} a lack of water.
crushing|Losing the job was a {crushing} blow.|They live under the {crushing} weight of debt.
desirable|They live in a highly {desirable} area.|It is {desirable} to book tickets in advance.
to fake|Someone had {faked} my signature.|She {faked} a smile for the camera.
fruitful|The two companies have a long and {fruitful} partnership.|It was not a very {fruitful} search.
to idle|He {idled} all summer instead of looking for a job.|Two men were {idling} on the corner.
profitable|Selling coffee is a highly {profitable} business.|The airline stopped flying there because the route wasn't {profitable}.
transparent|The box is {transparent}, so you can see what's inside.|Voters want a more {transparent} government.
for starters|{For starters}, you could apologise to her.|There are many problems here: the noise, {for starters}.
to bear down on|The storm was {bearing down on} the coast.|We saw an angry dog {bearing down on} us.
to cherish|She {cherishes} her independence.|He {cherished} the watch his father had given him.
to discharge|She was {discharged} from hospital two days after the operation.|He was {discharged} from the army in 2010.
to envision|The founders {envisioned} a company without offices.|It wasn't the future she had {envisioned}.
to head|We were {heading} for the station when it started to rain.|They {headed} north along the coast.
to smash|The plate fell and {smashed} on the floor.|He {smashed} his phone in anger.
devastated|The whole town was {devastated} by the news.|I was {devastated} when my dog died.
to limp|The injured player {limped} off the field.|Why are you {limping}? Did you twist your ankle?
limp|The flowers went {limp} in the heat.|His body went {limp} as he fell asleep.
at fault|The report found that the company was {at fault}.|Who was {at fault} in the accident?
actually|I thought he was joking, but he was {actually} serious.|{Actually}, I've changed my mind.
after that|She graduated in 2015. {After that}, she moved to London.|First we'll eat, and {after that} we can play.
all of a sudden|{All of a sudden}, someone screamed.|He was fine, and then {all of a sudden} he fainted.
as soon as|{As soon as} I saw her, I knew something was wrong.|We'll leave {as soon as} the rain stops.
believe me|{Believe me}, you don't want to meet that dog.|I tried everything, {believe me}.
by the way|{By the way}, what time is it?|I met Anna yesterday. She's getting married, {by the way}.
despite|{Despite} being tired, she finished the race.|He passed the exam {despite} his illness.
despite the fact that|{Despite the fact that} it was late, nobody wanted to leave.|She bought the dress {despite the fact that} it was too expensive.
even so|I know he's busy. {Even so}, he could have called.|The exam was easy, but {even so} many students failed.
finally|She has {finally} found a job.|{Finally}, add some salt and serve.
first of all|{First of all}, turn off the electricity.|{First of all}, I want to thank my parents.
however|He studied hard. {However}, he failed the test.|The hotel is lovely. The food, {however}, is awful.
in the end|We wanted to go to Spain, but {in the end} we stayed at home.|{In the end}, only you can make this decision.
instead|Don't drive: walk {instead}.|Let's stay in tonight {instead} of going out.
next|What shall we do {next}?|{Next}, I'd like to talk about our plans.
once|{Once} everyone arrives, we'll start.|I'll call you {once} I've finished work.
on the whole|{On the whole}, I enjoyed the film.|People here are, {on the whole}, very friendly.
to start off with|{To start off with}, let's look at the numbers.|{To start off with}, we had a quick tour of the city.
suddenly|{Suddenly}, the door opened.|He {suddenly} realised that he had lost his keys.
then|Turn left and {then} go straight on.|She looked at me and {then} started to laugh.
to begin with|{To begin with}, I have no money. Also, I'm tired.|I was nervous {to begin with}, but then I relaxed.
to be honest|I was bored, {to be honest}.|{To be honest}, I didn't expect you to win.
to tell you the truth|{To tell you the truth}, I've never liked him.|I'm a bit scared, {to tell you the truth}.
unexpectedly|The weather was {unexpectedly} warm for March.|He {unexpectedly} quit his job.
what's more|She speaks five languages. {What's more}, she learned them all by herself.|The food is tasty and, {what's more}, healthy.
yet|The task is easy, {yet} nobody has done it.|He is rich, {yet} he isn't happy.
crossed arms|She stood at the door with {crossed arms}.|Avoid {crossed arms} during a job interview.
eye contact|He avoided {eye contact} because he was embarrassed.|We made {eye contact} across the room.
posture|Yoga can improve your {posture}.|A confident {posture} makes you look taller.
to fidget|Stop {fidgeting} and sit still!|He {fidgeted} with his pen during the interview.
to lean|She {leaned} forward to hear better.|He {leaned} his bike against the fence.
to peer|He {peered} at the small print through his glasses.|Someone was {peering} through the window.
to shake hands|The two presidents {shook hands} for the cameras.|They {shook hands} on the deal.
a perspective|The book is written from a child's {perspective}.|Living abroad gave me a new {perspective} on my own country.
a through-line|Love is the {through-line} of all her novels.|I couldn't find any {through-line} in his speech.
a world view|Our {world view} is shaped by our childhood.|They had very different {world views}.
to back out|The buyer {backed out} at the last minute.|It's too late to {back out} of the contract.
to be supposed to|He {was supposed to} call me yesterday.|What {am} I {supposed to} do now?
to bridge|Music can {bridge} cultural differences.|The course helps to {bridge} the gap between school and university.
to mean|What do you {mean} by that?|I've been {meaning} to call you all week.
to reveal|The survey {revealed} some surprising facts.|She refused to {reveal} her source.
to serve|The room {serves} as both an office and a bedroom.|Breakfast is {served} from 7 to 10.
to slash|The company {slashed} its budget by half.|Someone {slashed} the tyres of his car.
to spark|The article {sparked} a heated debate.|The trip {sparked} her interest in history.
to stir|The speech {stirred} the crowd.|The old photos {stirred} painful memories.
to weave|My grandmother {weaves} baskets.|The author {weaves} together three different stories.
core|Maths and English are {core} subjects.|The {core} problem is a lack of money.
vivid|She described the place in {vivid} detail.|He has a {vivid} imagination.
an eyewitness|According to {eyewitnesses}, the car didn't stop.|The police have an {eyewitness} account of the robbery.
misinformation|The website was closed for spreading {misinformation}.|How can we protect children from {misinformation}?
a mishmash|The city is a {mishmash} of old and new buildings.|His essay was a {mishmash} of other people's ideas.
to activate|Smoke will {activate} the alarm.|Music {activates} different parts of the brain.
to alter|The tailor {altered} the dress to fit her.|That trip {altered} the course of her life.
to distort|The mirror {distorts} your reflection.|Anger {distorts} the way we see things.
to insinuate|He {insinuated} that she had got the job because of her father.|What exactly are you {insinuating}?
to manipulate|Advertisers {manipulate} our emotions.|She {manipulated} her parents into buying her a car.
to reactivate|The old smell {reactivated} her childhood memories.|Call the bank to {reactivate} your card.
to reconstruct|The church was {reconstructed} after the war.|We often {reconstruct} memories instead of replaying them.
to refresh|A cold shower will {refresh} you.|{Refresh} the page to see the new comments.
to water down|The juice had been {watered down}.|The final law was a {watered-down} version of the original idea.
fictional|The story takes place in a {fictional} town.|All the characters in the film are {fictional}.
long-term|What are your {long-term} goals?|They are in a {long-term} relationship.
permanent|The accident left a {permanent} scar on his face.|They are looking for a {permanent} home.
suggestive|The shape of the rock is {suggestive} of a sleeping lion.|{Suggestive} questions can influence a witness.
an order|The officer gave the {order} to attack.|I don't take {orders} from you!
therefore|The road is closed; {therefore}, we must find another way.|She is under 18 and {therefore} can't vote.
eventually|{Eventually}, they reached the top of the mountain.|Keep trying and you'll {eventually} succeed.
immediately|She {immediately} recognised his voice.|Stop that {immediately}!
in addition|{In addition}, all students get a free lunch.|{In addition} to English, she speaks Italian.
incidentally|{Incidentally}, the wine you chose is excellent.|The new manager, who is {incidentally} my cousin, starts on Monday.
initially|The plan {initially} seemed impossible.|{Initially}, only ten people signed up.
moreover|The job is boring; {moreover}, it is badly paid.|The method is cheap. {Moreover}, it is safe.
alternatively|You can call us or, {alternatively}, send an email.|We could eat out. {Alternatively}, I could cook.
as a matter of fact|{As a matter of fact}, we've already met.|I know him well. {As a matter of fact}, he's my neighbour.
broadly speaking|{Broadly speaking}, there are two types of learners.|{Broadly speaking}, I agree with you.
by and large|{By and large}, the weather was good.|The new system works well, {by and large}.
to limit|The number of places is {limited} to twenty.|I {limit} myself to one coffee a day.
passionate|He gave a {passionate} speech about freedom.|They are {passionate} football fans.
to link|The bridge {links} the two islands.|The two crimes are {linked}.
to inspire|The film was {inspired} by a true story.|Her courage {inspired} me to change my life.
to deliver a speech|She {delivered} a moving {speech} at the ceremony.|He was nervous because he had never {delivered a speech} before.
the flip side|Fame has a {flip side}: you lose your privacy.|On {the flip side}, remote work can be lonely.
to put someone at ease|The doctor's calm voice {put} me {at ease}.|He told a joke to {put} everyone {at ease}.
approachable|Good teachers are {approachable} and patient.|Her friendly smile makes her seem {approachable}.
unapproachable|The star seemed distant and {unapproachable}.|Crossed arms make you look {unapproachable}.
confident|I'm {confident} that we will win.|He is a {confident} driver.
unconfident|She sounded {unconfident} when she answered.|{Unconfident} speakers often look at the floor.
trustworthy|We need a {trustworthy} babysitter.|Is this website {trustworthy}?
untrustworthy|The information came from an {untrustworthy} source.|My instinct told me that the salesman was {untrustworthy}.
chipper|Grandpa is 90 and still {chipper}.|Why are you so {chipper} on a Monday?
to be up to one's ears in|She {is up to her ears in} debt.|We{'re up to our ears in} paperwork.
far-fetched|The plot is a bit {far-fetched}, but the film is fun.|It may seem {far-fetched}, but people could live on Mars one day.
involuntary|She gave an {involuntary} cry when she saw the spider.|A hiccup is an {involuntary} movement.
deliberative|The committee has only a {deliberative} role.|She has a calm, {deliberative} style of leadership.
with ease|He lifted the heavy box {with ease}.|They won the match {with ease}.
lucid|Her writing is {lucid} and elegant.|The patient was {lucid} and knew where he was.
volitional|Forgiveness is a {volitional} act.|Breathing can be both automatic and {volitional}.
to blur the line|Working from home {blurs the line} between work and rest.|His novels {blur the line} between dream and reality.
euphoric|She felt {euphoric} after finishing the marathon.|The {euphoric} crowd sang all night.
viral|Her post went {viral} overnight.|Antibiotics don't help against a {viral} infection.
to bring out|This sauce {brings out} the flavour of the fish.|He {brings out} the worst in me.
captivating|She has a {captivating} smile.|It was a {captivating} story about two brothers.
to stem from|His anger {stems from} jealousy.|The problem {stems from} a lack of communication.
to bookmark|I've {bookmarked} a few recipes for the weekend.|{Bookmark} our site to stay up to date.
to count on|We're {counting on} your support.|Don't {count on} good weather in April.
to be on the house|The dessert {is on the house}, as you waited so long.|The owner said that coffee {was on the house}.
a prop|The actor dropped a {prop} during the scene.|She is responsible for costumes and {props}.
an apron|The waiter was wearing a white {apron}.|Grandma wiped her hands on her {apron}.
a launch|Thousands of people watched the rocket {launch}.|The book {launch} will take place on Friday.
a speciality|Fish soup is a local {speciality}.|Her {speciality} is children's medicine.
current affairs|The students discuss {current affairs} once a week.|She hosts a {current affairs} programme on TV.
bias|The newspaper was accused of political {bias}.|There is still a {bias} against older workers.
expertise|His {expertise} in law is very useful to us.|The job requires technical {expertise}.
to resolve|The issue was {resolved} within an hour.|They couldn't {resolve} their differences and got divorced.
to seek|He is {seeking} a new job.|They {sought} advice from a lawyer.
an impetus|Her words gave me the {impetus} to start again.|The discovery was an {impetus} for further research.
to allot|Each speaker was {allotted} five minutes.|They {allotted} more money to education.
to cultivate|She {cultivated} an image of a strong leader.|Farmers {cultivate} rice in this valley.
to foster|The school {fosters} creativity.|Parents should {foster} a love of reading in children.
to frequent|This bar is {frequented} by tourists.|She {frequents} the local library.
to launch|NASA {launched} a new satellite.|They {launched} a campaign against plastic bags.
to relish|He {relished} every minute of his holiday.|I don't {relish} the idea of getting up at five.
to savour|She {savoured} the moment of victory.|He {savoured} his coffee on the balcony.
to wear out|The kids have {worn} me {out} today.|My favourite shoes have {worn out}.
to regain|She slowly {regained} consciousness.|The team wants to {regain} its title.
a notion|The {notion} that money brings happiness is wrong.|I have only a vague {notion} of how it works.
to reflect on|The essay {reflects on} the nature of love.|She {reflected on} what he had said.
hectic|Life in a big city is {hectic}.|We had a {hectic} schedule with ten meetings a day.
to immerse|The best way to learn a language is to {immerse} yourself in it.|She was {immersed} in her work and didn't hear me.
to extend|They are {extending} their house.|My visa was {extended} for three months.
to enthuse|He {enthused} about the new restaurant.|"It's brilliant!" she {enthused}.
to miss out on|I {missed out on} the discount because I was late.|Don't {miss out on} this great opportunity!
grounded|His family keeps him {grounded}.|She is a {grounded} person who doesn't chase fame.
preconceived|Try to listen without any {preconceived} opinions.|The trip destroyed all my {preconceived} notions about Africa.
an accomplishment|Finishing the book was a real {accomplishment}.|She is proud of her academic {accomplishments}.
hustle and bustle|I love the {hustle and bustle} of the market.|The village is far from the {hustle and bustle} of modern life.
to get goosebumps|She {got goosebumps} during the horror film.|I{'m getting goosebumps} just thinking about it.
to have nerves of steel|Surgeons must {have nerves of steel}.|She {has nerves of steel}: she didn't even blink.
on edge|The noise put me {on edge}.|He has been {on edge} since he stopped smoking.
irrational|Fear often makes people {irrational}.|It was an {irrational} decision, and I regret it.
scared stiff|She was {scared stiff} of speaking in public.|The kids were {scared stiff} by the thunder.
to overtake|A red car {overtook} us on the motorway.|Tiredness {overtook} her, and she fell asleep.
hindsight|With {hindsight}, it was a mistake to sell the house.|It's easy to be wise in {hindsight}.
ill at ease|She looked {ill at ease} in her formal dress.|His silence made me feel {ill at ease}.
persistent|The {persistent} salesman called me five times.|{Persistent} rain caused floods.
to go to pieces|She {went to pieces} when she heard the news.|Don't {go to pieces} now: we need you!
a phobia|He has a {phobia} of flying, so he travels by train.|Many {phobias} can be treated.
at ease|He is equally {at ease} with children and adults.|Her warm welcome made us feel {at ease}.
anxious|Parents are {anxious} about their children's safety.|There was an {anxious} silence in the room.
to get over|I can't {get over} this flu.|She has {got over} her fear of dogs.
miserable|He looked {miserable} sitting there alone.|We had a {miserable} holiday: it rained every day.
a relief|What a {relief}! I've found my passport.|The medicine brought quick {relief} from the pain.
well-being|The company cares about the {well-being} of its staff.|Money doesn't guarantee emotional {well-being}.
stuck|The door is {stuck}: I can't open it.|If you get {stuck} on a question, move on to the next one.
a stigma|In the past, divorce carried a social {stigma}.|The campaign aims to remove the {stigma} of asking for help.
to open up|After a few meetings she began to {open up} to me.|He never {opens up} to strangers.
to bottle up|She {bottled up} her anger for years.|{Bottling up} your emotions can make you ill.
distressing|Some viewers may find these images {distressing}.|It was a {distressing} experience for the whole family.
to fast|She {fasts} one day a week.|You must {fast} for eight hours before the blood test.
to pig out|I {pigged out} at the buffet and felt sick.|Let's order burgers and {pig out} tonight!
a craving|Pregnant women often have strange food {cravings}.|He had a sudden {craving} for a cigarette.
to restrict|Access to the building is {restricted}.|The school {restricts} the use of phones.
intermittent|The forecast promises {intermittent} rain.|We have an {intermittent} internet connection.
to give in|The children begged for a dog until their parents {gave in}.|Never {give in} to threats.
nutritional|Check the {nutritional} information on the label.|Nuts have high {nutritional} value.
aesthetics|The building's {aesthetics} matter as much as its function.|I love the {aesthetics} of old films.
to cost an arm and a leg|The repairs {cost} us {an arm and a leg}.|A good laptop doesn't have to {cost an arm and a leg}.
to cut out|She has {cut out} meat completely.|{Cut out} the noise, please!
to fancy|I don't {fancy} going out tonight.|I think he {fancies} you!
greedy|The {greedy} owner raised the rent again.|He's not hungry, just {greedy}.
refreshments|Light {refreshments} are included in the ticket price.|We stopped for {refreshments} on the way.
to substitute|The coach {substituted} the tired player.|Nothing can {substitute} for real experience.
a sweet tooth|My dad has a real {sweet tooth} and always orders dessert.|This shop is paradise for anyone with a {sweet tooth}.
to make one's mouth water|The photos in this cookbook {make my mouth water}.|The smell from the kitchen {made our mouths water}.
go-to|Black jeans are my {go-to} outfit.|She's the {go-to} person for computer problems.
staple|Bread and potatoes are {staple} foods here.|Fish is a {staple} part of their diet.
superb|The view from the top is {superb}.|She gave a {superb} performance.
to go easy on|{Go easy on} the wine: you're driving.|{Go easy on} him, it's his first day.
to starve|The lost dog had nearly {starved} to death.|When's lunch? I'm {starving}!
to swallow|{Swallow} the pill with some water.|He {swallowed} his pride and apologised.
I could eat a horse|I haven't eaten since breakfast. {I could eat a horse}!|After that hike, {I could eat a horse}.
to detect|The test can {detect} the disease early.|I {detected} a note of anger in his voice.
a trend|She follows the latest fashion {trends}.|If the {trend} continues, prices will double.
advancement|The job offers good opportunities for {advancement}.|Medical {advancements} help people live longer.
a concern|Parents expressed {concern} about the new rules.|My only {concern} is the price.
to come up with|She {came up with} a brilliant solution.|Who {came up with} this name?
to reduce|The shop {reduced} its prices by 20%.|Exercise {reduces} the risk of heart disease.
to soothe|Honey can {soothe} a sore throat.|His words {soothed} her fears.
lifelike|The artist paints {lifelike} portraits.|The robot's movements are surprisingly {lifelike}.
to pet|The cat loves being {petted}.|Don't {pet} the animals in the zoo.
robotic|He answered in a {robotic} voice.|{Robotic} vacuum cleaners are getting cheaper.
to respond|She didn't {respond} to my question.|The patient is {responding} well to the treatment.
accessible|The beach is {accessible} only by boat.|He makes science {accessible} to everyone.
technological|The factory needs {technological} changes.|{Technological} advances have changed medicine.
neat|He has very {neat} handwriting.|That's a {neat} trick! Can you teach me?
a blood vessel|Smoking damages your {blood vessels}.|Cold makes the {blood vessels} in your skin narrower.
a fraction|She hesitated for a {fraction} of a second.|Only a small {fraction} of the money was spent on food.
a skin graft|The {skin graft} healed well.|Doctors took skin from his leg for the {skin graft}.
tissue|Scientists can grow human {tissue} in a lab.|Scar {tissue} is less flexible than normal skin.
to devise|They {devised} a clever plan to escape.|She {devised} a new way of teaching maths.
to enhance|Good lighting {enhances} a room.|The course will {enhance} your career prospects.
to inhibit|Fear of mistakes {inhibits} learning.|Cold weather {inhibits} plant growth.
to tackle|Firefighters {tackled} the blaze for three hours.|Let's {tackle} the most difficult question first.
to transcend|Great art {transcends} time.|Their friendship {transcended} politics.
to utilise|The old factory is {utilised} as an art centre.|The vitamins can be easily {utilised} by the body.
a clinical trial|Two hundred volunteers took part in the {clinical trial}.|{Clinical trials} can last for years.
to mimic|He can {mimic} any of his teachers perfectly.|The fabric {mimics} human skin.
to relay|She {relayed} the news to the rest of the team.|The signal is {relayed} by satellite.
to screen|All passengers are {screened} at the airport.|The company {screens} job applicants carefully.
reportedly|The couple {reportedly} paid two million for the house.|The singer is {reportedly} working on a new album.
subsequently|The book was {subsequently} made into a film.|{Subsequently}, new safety rules were introduced.
to crave|I {crave} something sweet after dinner.|He {craved} fame all his life.
to commit something to memory|Actors have to {commit} long texts {to memory}.|I {committed} her address {to memory}.
mere|The {mere} thought of food made him sick.|The tickets cost a {mere} five dollars.
a point|I don't see the {point} of this meeting.|There's no {point} in waiting any longer.
to be worth|The painting {is worth} a million dollars.|It {was worth} the wait.
impairment|Alcohol causes {impairment} of judgement.|The school helps children with hearing {impairment}.
significant|She made a {significant} contribution to science.|There is no {significant} difference between the two groups.
anticipation|The crowd was buzzing with {anticipation}.|They bought extra food in {anticipation} of the storm.
to deteriorate|The weather is {deteriorating} quickly.|Relations between the two countries have {deteriorated}.
to trigger|The smell {triggered} memories of her childhood.|Stress can {trigger} headaches.
to turn out|It {turned out} that we had gone to the same school.|The cake {turned out} really well.
an interference|The teacher stopped the game without any {interference} from parents.|There was some {interference} on the radio.
to touch base|I just wanted to {touch base} before the weekend.|We {touched base} by phone yesterday.
a thumbs-up|She gave me a {thumbs-up} from the back of the room.|The project finally got the {thumbs-up} from the council.
to be in awe of|I{'m in awe of} her talent.|As a child he {was in awe of} his grandfather.
to get across|He couldn't {get} his idea {across} to the team.|The advert {gets} the message {across} in ten seconds.
rife|Rumours are {rife} about his resignation.|The office was {rife} with gossip.
an application|This {application} lets you edit photos.|Fill in the {application} form, please.
to be on the move|The army {is on the move} again.|With three kids, she{'s on the move} all day.
to come in handy|Your Spanish will {come in handy} in Mexico.|The extra money {came in handy}.
a character|The main {character} of the novel is a young doctor.|A tweet used to be limited to 140 {characters}.
time-consuming|Making pasta by hand is {time-consuming}.|It's a slow and {time-consuming} process.
to type|{Type} your password and press Enter.|She {typed} a quick reply.
a connotation|The word "home" has warm {connotations}.|In some cultures, white has {connotations} of death.
an inclination|I have no {inclination} to argue with you.|My first {inclination} was to say no.
to evolve|Humans {evolved} from apes.|The small shop {evolved} into an international company.
to fade|The colours {faded} in the sun.|Her smile slowly {faded}.
to overdo|I {overdid} it at the gym, and now everything hurts.|Use some perfume, but don't {overdo} it.
a facade|They kept up a {facade} of a happy marriage.|The {facade} of the building is being restored.
to get acquainted|We {got acquainted} at a conference.|Take some time to {get acquainted} with the new software.
prospective|The school invites {prospective} students to an open day.|He was nervous about meeting his {prospective} in-laws.
like-minded|She started a company with a few {like-minded} friends.|It's easy to talk to {like-minded} people.
scattered|The family is {scattered} around the world.|We expect {scattered} showers tomorrow.
to expand|Metal {expands} when it gets hot.|Reading {expands} your vocabulary.
receptive|The audience was warm and {receptive}.|Children are more {receptive} to new languages.
a technique|The artist uses an unusual painting {technique}.|Good {technique} is important in swimming.
to empathise|A good doctor can {empathise} with patients.|I find it hard to {empathise} with the main character.
focused|She is very {focused} on her career.|We need a more {focused} approach.
nonverbal|Babies use {nonverbal} signals to show what they need.|Pay attention to {nonverbal} cues such as posture.
verbal|She has excellent {verbal} skills.|He received a {verbal} warning from his boss.
to be all ears|You have a plan? I{'m all ears}!|The kids {were all ears} when Grandpa started his story.
to beat around the bush|Stop {beating around the bush} and answer the question.|She didn't {beat around the bush}: she said no.
to burst someone's bubble|He was so happy that I didn't want to {burst his bubble}.|Sorry to {burst your bubble}, but that bag is a fake.
to get a word in edgewise|With my three sisters, nobody else can {get a word in edgewise}.|He talked for an hour, and I couldn't {get a word in edgewise}.
to get to the point|Let me {get to the point}: we need more money.|It took him ages to {get to the point}.
to get your wires crossed|Somehow we {got our wires crossed} and bought two cakes.|I think you've {got your wires crossed}: the meeting is tomorrow.
like talking to a brick wall|Asking him to clean his room is {like talking to a brick wall}.|I tried to explain, but it was {like talking to a brick wall}.
to keep someone posted|{Keep me posted} on your progress.|She {kept us posted} with daily messages.
an agenda|Education is high on the government's {agenda}.|Let's add this question to the {agenda}.
to manoeuvre|She {manoeuvred} the boat into the harbour.|He {manoeuvred} his way to the top of the company.
to spill over|The conflict could {spill over} into neighbouring countries.|The crowd {spilled over} onto the street.
to exclude|The price {excludes} drinks.|Police have {excluded} the possibility of murder.
to maintain|The car is old but well {maintained}.|She {maintains} a healthy weight by swimming.
destructive|The earthquake was the most {destructive} in years.|He has a {destructive} habit of criticising himself.
to establish|The company was {established} in 1920.|We need to {establish} clear rules.
to enable|The scholarship {enabled} her to study abroad.|{Enable} cookies in your browser settings.
an interlocutor|He listened carefully to his {interlocutor}.|A good {interlocutor} asks questions.
inexplicable|She felt an {inexplicable} sadness.|His decision was completely {inexplicable} to us.
a circle|He is well known in artistic {circles}.|Only a small {circle} of people knew the truth.
to compete|Athletes from 50 countries will {compete} in the event.|The brothers always {competed} for their father's attention.
to nail down|We finally {nailed down} the details of the contract.|It's hard to {nail} him {down} to an exact date.
to rank|The university {ranks} third in the country.|She is {ranked} number one in the world.
to surpass|She {surpassed} her teacher in skill.|Sales {surpassed} one million copies.
at odds|His words are {at odds} with his actions.|The two parties are {at odds} over taxes.
bound|It's {bound} to rain: look at those clouds.|There are {bound} to be some problems at first.
certain|One thing is {certain}: we need help.|She is {certain} to win.
sure|I'm not {sure} what to do.|Be {sure} to lock the door.
due|The train is {due} at 6:15.|The rent is {due} on Friday.
likely|What is the most {likely} cause of the fire?|Young drivers are more {likely} to have accidents.
unlikely|In the {unlikely} event of a fire, use the stairs.|They are {unlikely} to agree.
values|My parents taught me traditional {values}.|We chose partners who share our {values}.
to boost|Praise {boosts} children's confidence.|Vitamin C may {boost} your immune system.
to grasp|He {grasped} my hand and wouldn't let go.|She quickly {grasped} how the machine worked.
to pay with a credit card|I {paid} for the flight {with a credit card}.|It's safer to {pay with a credit card} online.
to pay in cash|We {paid in cash} and got a discount.|Nobody {pays in cash} here anymore.
to purchase|They {purchased} the land in 1998.|All items must be {purchased} before midnight.
a purchase|A house is the biggest {purchase} most people ever make.|She was happy with her {purchases}.
a scammer|{Scammers} often pretend to be bank employees.|The {scammer} was caught by the police.
annual|Her {annual} income is $60,000.|I've booked my {annual} health check.
cumbersome|The {cumbersome} sofa didn't fit through the door.|Getting a visa is a {cumbersome} process.
inevitable|A conflict between them was {inevitable}.|They tried to delay the {inevitable}.
patchy|My knowledge of history is {patchy}.|There was {patchy} fog on the road.
vulnerable|Small children are especially {vulnerable}.|Your computer is {vulnerable} without an antivirus.
GDP|The country spends 5% of its {GDP} on education.|{GDP} per person is higher in the north.
an incentive|Tax cuts give companies an {incentive} to invest.|There's no {incentive} to save money.
internet coverage|The company promises better {internet coverage} in rural areas.|Check the {internet coverage} before you rent the house.
to bind|The pages are {bound} together with string.|The contract {binds} both sides.
an athlete|Professional {athletes} train every day.|She was a talented {athlete} at school.
esports|{Esports} tournaments fill huge stadiums.|Some universities offer {esports} scholarships.
to balloon|His weight {ballooned} after he stopped training.|The company's debt has {ballooned} in the last year.
an obstacle|She overcame many {obstacles} to become a pilot.|The horse jumped over the {obstacle}.
perseverance|Her {perseverance} finally paid off.|Success requires talent and {perseverance}.
a tournament|She won her first chess {tournament} at the age of ten.|The {tournament} lasts two weeks.
to kick-start|Coffee helps me {kick-start} my day.|The film {kick-started} her career.
to reframe|The therapist helped her {reframe} her negative thoughts.|Let's {reframe} the question.
accuracy|The {accuracy} of the forecast surprised everyone.|The machine measures with great {accuracy}.
to modify|The car was {modified} for racing.|You can {modify} the recipe to your taste.
to retain|The soil {retains} water well.|The company is trying to {retain} its best workers.
`;
