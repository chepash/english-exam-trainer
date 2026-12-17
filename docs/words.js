// Слова. Строка: слово | часть речи | группа похожих (или -) | перевод | определение | пример, пропуск в {скобках}
// Слова с одинаковой группой не попадают в варианты ответа друг к другу. Прогресс привязан к слову и id раздела.
const WORDS = [
{ id: "w1", title: "Personality", raw: `
adventurous|adj|-|авантюрный, любящий приключения|willing to try new and often risky things|He is so {adventurous} that he went to Nepal alone.
agreeable|adj|-|приятный, покладистый|pleasant and easy to get on with|Our new neighbour is very {agreeable} and never argues.
conscientious|adj|-|добросовестный|doing your work carefully and thoroughly|She is a {conscientious} student who always checks her work.
down-to-earth|adj|ground|приземлённый, практичный|practical, sensible and realistic|Despite his fame, he is a very {down-to-earth} person.
enthusiastic|adj|-|полный энтузиазма|showing a lot of excitement and interest|The kids were {enthusiastic} about the trip to the zoo.
extroverted|adj|-|экстравертный, общительный|outgoing and energised by being with other people|My {extroverted} sister loves big parties.
introverted|adj|-|интровертный, замкнутый|quiet and preferring to spend time alone|He is {introverted} and needs time alone after parties.
neurotic|adj|unst|невротичный|too anxious and worried about everything|She is {neurotic} about germs and washes her hands all day.
stable|adj|-|стабильный, уравновешенный|calm, steady and not likely to change|Children need a {stable} home.
unstable|adj|unst|нестабильный, неуравновешенный|likely to change suddenly; not steady|The situation is {unstable} and may change any minute.
an armchair critic|n|-|диванный критик|a person who criticises others but has no real experience of the matter|He has never played football; he is just an {armchair critic}.
a busybody|n|-|человек, сующий нос в чужие дела|a person who is too interested in other people's private lives|Our neighbour is a real {busybody}: she knows everyone's secrets.
to categorize|v|-|классифицировать|to put things into groups according to their type|It's hard to {categorize} people by just one feature.
typology|n|-|типология|a system of dividing things into types|The {typology} describes sixteen types of personality.
a poker face|n|-|непроницаемое лицо|an expression that does not show your feelings|He kept a {poker face}, so nobody knew he was nervous.
a spur|n|push|побуждение, стимул|something that encourages you to act|The prize was a {spur} to work harder.
a go-getter|n|-|целеустремлённый человек|an ambitious person who works hard to succeed|She's a real {go-getter}: she opened her own firm at 22.
a cheapskate|n|-|скряга|a person who hates spending money|Don't be a {cheapskate}! Leave the waiter a tip.
a worrywart|n|-|паникёр, беспокойный человек|a person who worries too much about unimportant things|My mum is a {worrywart}: she calls me five times a day.
a trait|n|-|черта характера|a particular quality in someone's personality|Honesty is his best {trait}.
a know-it-all|n|-|всезнайка|a person who behaves as if they know everything|Nobody likes him because he is a {know-it-all}.
a wet blanket|n|-|зануда|a person who spoils other people's fun|Don't be a {wet blanket}! Come and dance with us.
` },
{ id: "w2", title: "Productive routine", raw: `
a crunch|n|workout|скручивание (упражнение)|an exercise for your stomach muscles|I do fifty {crunches} a day to have a flat stomach.
an early bird|n|-|жаворонок (человек)|a person who gets up early in the morning|I'm an {early bird}: I'm always up by six.
to grab|v|-|схватить; перехватить|to take something quickly|Let's {grab} a coffee before the meeting.
a kick-starter|n|push|то, что даёт толчок, заряд|something that gives you energy or helps a process begin|A cold shower is a great {kick-starter} for the day.
meditation|n|-|медитация|the practice of calming and focusing your mind|Ten minutes of {meditation} helps me calm down.
a night owl|n|-|сова (человек)|a person who likes to stay up late|I'm a {night owl}: I work best after midnight.
to reach|v|reach|достигать|to achieve or arrive at something|She worked hard to {reach} her goal.
tiredness|n|-|усталость|the feeling that you need rest or sleep|Lack of sleep causes {tiredness}.
time management|n|-|управление временем|the skill of planning how you use your hours|Good {time management} helps me finish work by five.
a to-do list|n|-|список дел|a set of tasks that you plan to complete|I write a {to-do list} every morning and cross out the tasks.
an ultimate goal|n|-|конечная цель|the final and most important thing you want to achieve|Her {ultimate goal} is to run a marathon.
vision|n|-|видение (будущего)|a clear idea of what you want the future to be like|A good leader has a clear {vision} of the future.
a workout|n|workout|тренировка|a session of physical exercise|I feel great after a {workout} at the gym.
to catch up on|v|-|навёрстывать|to do something you did not have time to do earlier|At weekends I {catch up on} sleep.
to do push-ups|v|-|отжиматься|to exercise by lifting your body off the floor with your arms|He can {do push-ups} on one arm.
to go smoothly|v|-|проходить гладко|to happen without any problems|I hope the exam will {go smoothly}.
to incorporate|v|-|включать, внедрять|to include something as part of something larger|Try to {incorporate} exercise into your daily routine.
to pull oneself together|v|-|взять себя в руки|to become calm and control your feelings|Stop crying and {pull yourself together}!
to rush out|v|rush|выбежать|to leave a place in a great hurry|I was late, so I had to {rush out} without breakfast.
to set an alarm clock|v|-|поставить будильник|to make sure that something will wake you up at a certain time|Don't forget to {set an alarm clock} for 6 a.m.
to shake off|v|-|стряхнуть, избавиться|to get rid of something unpleasant such as a cold or a bad mood|A walk helps me {shake off} bad thoughts.
to visualize|v|imagine|визуализировать|to form a picture in your mind|Athletes often {visualize} their victory before a race.
on the way|adv|-|по дороге|while going from one place to another|I'll buy some bread {on the way} home.
inner|adj|-|внутренний|inside a person; private and not shown|Yoga helps me find {inner} peace.
` },
{ id: "w3", title: "The theory of laziness", raw: `
a guarantee|n|-|гарантия|a firm promise that something will happen|Hard work is not a {guarantee} of success.
to chill out|v|relax|расслабиться, остыть|to relax and stop being stressed (informal)|{Chill out}! It's only a game.
to ease off|v|ease|ослабевать; сбавлять обороты|to become less strong or work less hard (ends in "off")|We'll go out when the rain {eases off}.
to ease up|v|ease|сбавить темп, смягчиться|to slow down or be less strict (ends in "up")|You should {ease up} a little or you'll burn out.
to idle away|v|relax|праздно проводить (время)|to spend a period of time doing nothing useful|They {idled away} the hours playing cards.
to laze around|v|relax|бездельничать|to relax and do very little|On Sundays we just {laze around} at home.
to lounge around|v|relax|валяться, лениться|to sit or lie in a relaxed way doing nothing|The guests like to {lounge around} by the pool all day.
to optimize|v|improve|оптимизировать|to make something work as well as possible|We need to {optimize} the process to save time.
to prioritize|v|-|расставлять приоритеты|to decide what is most important and do it first|With ten tasks a day, you must learn to {prioritize}.
to proceed|v|-|продолжать, приступать|to continue or move forward|Please {proceed} to gate number five.
to rush around|v|rush|носиться, суетиться|to hurry from place to place doing many things|I had to {rush around} all day to get everything ready.
to slave away|v|-|вкалывать|to work very hard, usually with little reward|I {slaved away} in the kitchen all day, and no one said thanks.
to squeeze somebody/something in|v|-|втиснуть (в расписание)|to find time for someone in a busy schedule|The dentist can {squeeze you in} at 4 p.m.
to wind down|v|relax|расслабляться после работы|to relax gradually after work or stress|I read a book to {wind down} before bed.
efficient|adj|-|эффективный|working well without wasting time or energy|The new system is more {efficient} and saves us hours.
entrepreneurial|adj|-|предпринимательский|good at starting businesses and taking financial risks|With her {entrepreneurial} spirit, she opened three shops.
inventive|adj|-|изобретательный|good at thinking of new and original ideas|He is an {inventive} cook who creates new dishes.
repetitive|adj|-|однообразный, повторяющийся|doing the same thing many times, so it becomes boring|Factory work can be very {repetitive}.
snowed under|adj|-|заваленный работой|having too much work to deal with|I can't go out tonight: I'm {snowed under} with work.
` },
{ id: "w4", title: "How they manipulate us, part 1", raw: `
an advantage|n|-|преимущество|something that puts you in a better position than others|Speaking two languages is a big {advantage}.
development|n|growth|развитие|the process of growing or becoming more advanced|The company invests in the {development} of its staff.
earnings|n|income|заработок|the money you get for your work (plural noun)|His {earnings} have doubled since he changed jobs.
an employee|n|-|сотрудник|a person who works for a company|Every {employee} gets a bonus at Christmas.
growth rate|n|growth|темп роста|the speed at which something increases in size|The economy has an annual {growth rate} of 3%.
guilty conscience|n|-|нечистая совесть|a bad feeling because you know you did something wrong|He has a {guilty conscience} because he lied to her.
inaction|n|-|бездействие|a lack of activity when something should be done|The government was criticised for its {inaction}.
an income|n|income|доход|money received regularly from work or investments|She has a steady {income} from renting out flats.
improvisation|n|-|импровизация|doing something without preparing it first|Jazz musicians are masters of {improvisation}.
a manufacturer|n|-|производитель|a company that makes goods in large numbers|Toyota is a famous car {manufacturer}.
means|n|-|средство, способ|a method or way of doing something|Email is a quick {means} of communication.
a plantation|n|-|плантация|a large farm where crops such as coffee or sugar are grown|They work on a coffee {plantation} in Brazil.
a rate|n|growth|темп; ставка|the speed or level at which something happens|The unemployment {rate} fell to 5%.
timber|n|-|древесина|wood that is used for building|The house is built of {timber}.
to affect|v|infl|влиять, затрагивать|to produce a change in somebody or something|Stress can {affect} your health.
to aim|v|aspire|стремиться, нацеливаться|to plan or try to achieve something|We {aim} to finish the project by May.
to aspire|v|aspire|стремиться, мечтать|to have a strong wish to become or achieve something great|Many young actors {aspire} to become stars.
to benefit from|v|-|извлекать пользу|to get an advantage because of something|You would {benefit from} a long holiday.
to conclude|v|-|сделать вывод|to decide that something is true after considering all the facts|From the evidence, scientists {conclude} that the ice is melting.
to confuse|v|-|запутывать|to make somebody unable to understand clearly|Too many details will only {confuse} people.
` },
{ id: "w5", title: "How they manipulate us, part 2", raw: `
to differentiate|v|disting|различать|to see or show how two things are not the same (from Latin "different")|It's hard to {differentiate} between the two brands.
to distinguish|v|disting|отличать, различать|to recognise that one thing is not the same as another|Can you {distinguish} a fake from the original?
to draw|v|-|привлекать; тянуть|to attract attention or interest|Bright colours {draw} attention to the product.
loss-making|adj|-|убыточный|not bringing in money but losing it|They closed the {loss-making} factory.
an expense|n|-|расход|money that you spend on something|Rent is our biggest monthly {expense}.
to force|v|-|заставлять|to make somebody do something they don't want to do|You can't {force} him to eat if he doesn't want to.
to give up|v|give|сдаваться, бросать|to stop trying or stop doing something|Don't {give up}! You're nearly there.
to influence|v|infl|влиять|to have an effect on how somebody thinks or behaves|Adverts {influence} what we buy.
to impose on|v|-|навязывать|to make people accept your beliefs or rules|Don't {impose} your opinion {on} others.
to prevent|v|stop|предотвращать|to stop something from happening|Vaccines help {prevent} diseases.
to suffer from|v|-|страдать от|to have an illness or a problem|Many people {suffer from} headaches.
crushing|adj|-|сокрушительный|extremely strong, severe or destructive|The team suffered a {crushing} defeat, 9–0.
desirable|adj|-|желательный, желанный|worth having; wanted by many people|Experience is {desirable} but not essential for this job.
to fake|v|-|притворяться, подделывать|to pretend, or to make something false look real|He tried to {fake} an illness to stay at home.
fruitful|adj|profit|плодотворный|producing good and useful results|We had a {fruitful} discussion and solved the problem.
to idle|v|-|бездельничать|to spend time doing nothing|Stop {idling} and help me with the dishes!
profitable|adj|profit|прибыльный|making money|The business became {profitable} in its second year.
transparent|adj|clear|прозрачный|clear and easy to see through or understand|The company's pricing is {transparent}: there are no hidden costs.
for starters|adv|first|для начала (разг.)|used to introduce the first point in a list (informal)|Why not? Well, {for starters}, we have no money.
` },
{ id: "w6", title: "An amazing storyteller, part 1", raw: `
to bear down on|v|-|надвигаться на|to move quickly towards someone in a threatening way|A huge truck was {bearing down on} us.
to cherish|v|enjoy|лелеять, дорожить|to love something and keep it as very important to you|I will always {cherish} the memory of that day.
to discharge|v|-|выписывать (из больницы)|to officially allow somebody to leave hospital|The hospital will {discharge} him on Monday.
to envision|v|imagine|представлять себе (будущее)|to imagine something that may happen in the future|I {envision} a world without wars.
to head|v|-|направляться|to go in a particular direction|It's late. Let's {head} home.
to smash|v|-|разбить вдребезги|to break something noisily into many pieces|The thieves had to {smash} the window to get in.
devastated|adj|-|раздавленный горем|extremely shocked and sad|She was {devastated} by her father's death.
to limp|v|-|хромать|to walk with difficulty because one leg is hurt|He hurt his knee and started to {limp}.
limp|adj|-|вялый, обмякший|soft, not firm or strong|A {limp} handshake makes a bad impression.
at fault|adj|-|виноватый|responsible for something bad that happened|The other driver was {at fault}, not me.
actually|adv|honest|на самом деле|used to say what is really true|She looks 20, but she is {actually} 35.
after that|adv|then|после этого|following the thing just mentioned|We had lunch. {After that}, we went for a walk.
all of a sudden|adv|sudden|вдруг (4 слова)|quickly and without warning (four-word phrase)|We were talking when, {all of a sudden}, the lights went out.
as soon as|conj|then|как только|immediately when|Call me {as soon as} you get home.
believe me|adv|honest|поверь(те) мне|used to stress that what you say is true|It's not easy, {believe me}!
by the way|adv|btw|кстати|used to introduce a new, less important topic|{By the way}, have you seen my keys?
despite|conj|contrast|несмотря на (1 слово)|in spite of; followed by a noun or -ing|{Despite} the rain, we went out.
despite the fact that|conj|contrast|несмотря на то что|although; followed by a subject and a verb|He came {despite the fact that} he was ill.
even so|adv|contrast|даже при этом, всё равно (2 слова)|in spite of what has just been said (two words)|It was raining. {Even so}, we had fun.
` },
{ id: "w7", title: "An amazing storyteller, part 2", raw: `
finally|adv|end|наконец|after a long time; as the last thing|After hours of waiting, the bus {finally} came.
first of all|adv|first|прежде всего (3 слова)|before anything else (three words)|{First of all}, let me introduce myself.
however|adv|contrast|однако|used to introduce a contrasting statement|It's expensive. {However}, the quality is great.
in the end|adv|end|в конце концов|after everything has been considered or has happened|We argued for hours, but {in the end} we agreed.
instead|adv|-|вместо этого|in place of something or someone|There was no tea, so I had coffee {instead}.
next|adv|then|затем, далее (4 буквы, на n)|immediately after this, as the following step|First, wash the apples. {Next}, cut them.
once|conj|then|как только; однажды (4 буквы)|as soon as; from the moment when|{Once} you learn the rule, it's easy.
on the whole|adv|gen|в целом|generally; considering everything|There were a few problems, but {on the whole} it went well.
to start off with|adv|first|для начала (to start…)|used to introduce the first event or point (four words)|{To start off with}, I'd like to thank everyone.
suddenly|adv|sudden|внезапно (1 слово)|quickly and unexpectedly|The car {suddenly} stopped.
then|adv|then|потом (4 буквы, на t)|after that moment|We watched a film and {then} went to bed.
to begin with|adv|first|для начала (to begin…)|used to introduce your first reason or point (three words)|{To begin with}, the hotel was dirty.
to be honest|adv|honest|честно говоря|used when you say what you really think|{To be honest}, I don't like this film.
to tell you the truth|adv|honest|по правде говоря|used when you admit something (five words)|{To tell you the truth}, I forgot about it.
unexpectedly|adv|sudden|неожиданно (на un-)|in a way that surprises you because nobody predicted it|Guests arrived {unexpectedly}, and we had no food.
what's more|adv|add|более того|used to add another, often stronger, point|The flat is big and, {what's more}, it's cheap.
yet|adv|contrast|однако, но (3 буквы)|but; in spite of that (one short word)|It was a simple {yet} effective idea.
` },
{ id: "w8", title: "Nonverbal communication, public speaking", raw: `
crossed arms|n|-|скрещённые руки|a closed body position with your hands over your chest|{Crossed arms} may show that a person is defensive.
eye contact|n|-|зрительный контакт|looking directly at the person you are talking to|Keep {eye contact} with your audience.
posture|n|-|осанка|the way you hold your body when you stand or sit|Sitting all day is bad for your {posture}.
to fidget|v|-|ёрзать, вертеться|to make small nervous movements|Children {fidget} when they are bored.
to lean|v|-|наклоняться, прислоняться|to move your body towards something or rest against it|Don't {lean} against the wall: the paint is wet.
to peer|v|-|вглядываться|to look carefully because it is hard to see|She had to {peer} through the fog to see the road.
to shake hands|v|-|пожимать руки|to greet someone by holding their palm and moving it up and down|In business it's polite to {shake hands} with your partner.
a perspective|n|view|точка зрения|a particular way of thinking about something|Try to see it from a different {perspective}.
a through-line|n|-|сквозная идея|the main idea that connects all parts of a talk|Every good talk has a clear {through-line} that links its parts.
a world view|n|view|мировоззрение|a person's general beliefs about life|Travelling can change your whole {world view}.
to back out|v|-|отказаться, пойти на попятную|to decide not to do something you promised to do|You promised to help! You can't {back out} now.
to be supposed to|v|-|быть должным, предполагаться|to be expected or required to do something|You {are supposed to} be at school now!
to bridge|v|-|соединять, преодолевать (разрыв)|to reduce the gap between two things|We must {bridge} the gap between rich and poor.
to mean|v|-|иметь в виду; намереваться|to intend to say or do something|Sorry, I didn't {mean} to hurt you.
to reveal|v|-|раскрывать|to make something secret known|The magician never {reveals} his secrets.
to serve|v|-|служить|to be useful for a particular purpose|This box can {serve} as a table.
to slash|v|reduce|резко сокращать; резать|to cut or reduce something by a large amount|Shops {slash} prices on Black Friday.
to spark|v|excite|вызывать, зажигать|to cause something to start, such as interest or a debate|A good question can {spark} curiosity.
to stir|v|excite|пробуждать (чувства); мешать|to mix with a spoon, or to make someone feel emotion|{Stir} the soup with a spoon.
to weave|v|-|вплетать, ткать|to combine threads or details into one whole|A good speaker can {weave} stories into a talk.
core|adj|-|основной, ключевой|central and most important|Honesty is one of our {core} values.
vivid|adj|clear|яркий, живой|producing very clear pictures in your mind|I have {vivid} memories of my childhood.
` },
{ id: "w9", title: "False memories", raw: `
an eyewitness|n|-|очевидец|a person who saw a crime or an accident happen|An {eyewitness} described the robber to the police.
misinformation|n|-|дезинформация|false facts that are spread to people|There is a lot of {misinformation} on social media.
a mishmash|n|-|мешанина|a confused mixture of different things|The film is a {mishmash} of different styles.
to activate|v|activ|активировать|to make something start working|Enter the code to {activate} your account.
to alter|v|distort|изменять|to change something, usually slightly|We had to {alter} our plans because of the weather.
to distort|v|distort|искажать|to change facts so that they are no longer true|Newspapers sometimes {distort} the facts.
to insinuate|v|-|намекать (на плохое)|to suggest something unpleasant indirectly|Are you trying to {insinuate} that I'm lying?
to manipulate|v|-|манипулировать|to control someone cleverly and dishonestly|He knows how to {manipulate} people to get what he wants.
to reactivate|v|activ|вновь активировать|to make something start working again|I had to {reactivate} my old account after a year.
to reconstruct|v|activ|восстанавливать|to build something again or create a picture of past events|The police tried to {reconstruct} the crime.
to refresh|v|-|освежить|to make something clearer or fresher again|Let me {refresh} your memory.
to water down|v|-|смягчать, разбавлять|to make something weaker or less strong|They had to {water down} the report to avoid a scandal.
fictional|adj|-|вымышленный|invented for a book or film; not real|Sherlock Holmes is a {fictional} character.
long-term|adj|perm|долгосрочный|continuing far into the future|Smoking has {long-term} effects on your health.
permanent|adj|perm|постоянный|lasting forever or for a very long time|After a trial period she got a {permanent} job.
suggestive|adj|-|наводящий на мысль|making you think of a particular thing|The music is {suggestive} of the sea.
` },
// extra: слова из личного словаря Skyeng, которых нет в списке к экзамену
{ id: "w10", extra: true, title: "Linking words and public speaking", raw: `
an order|n|-|приказ|something that a person in authority tells you to do|Soldiers must follow every {order}.
therefore|adv|result|следовательно|for that reason; as a result|He was ill and {therefore} could not come.
eventually|adv|end|в конце концов, со временем|after a long time or many problems (starts with "e")|It took years, but {eventually} she became a doctor.
immediately|adv|sudden|немедленно|at once, without waiting|Call an ambulance {immediately}!
in addition|adv|add|вдобавок, к тому же (2 слова)|used to add one more fact (two words)|The hotel has a pool. {In addition}, there is a gym.
incidentally|adv|btw|кстати (1 слово)|used to add a less important remark (one formal word)|{Incidentally}, I saw your brother yesterday.
initially|adv|first|первоначально|at the beginning, before things changed|{Initially} I hated the job, but now I love it.
moreover|adv|add|более того (1 слово)|used to add a further point (one formal word)|The flat is small; {moreover}, it is expensive.
alternatively|adv|-|в качестве альтернативы|used to suggest another possibility|We can drive or, {alternatively}, take the train.
as a matter of fact|adv|honest|собственно говоря|in reality (five words, with "matter")|I don't mind. {As a matter of fact}, I'm glad you came.
broadly speaking|adv|gen|по большому счёту (2 слова)|speaking in a general way, without details (two words)|{Broadly speaking}, the plan is good.
by and large|adv|gen|в общем и целом (3 слова)|mostly, in most ways (three words)|{By and large}, the students are happy with the course.
to limit|v|reduce|ограничивать|to keep something below a certain level|Try to {limit} your screen time to two hours a day.
passionate|adj|-|страстно увлечённый|having very strong feelings about something|She is {passionate} about saving animals.
to link|v|-|связывать|to make a connection between two things|Scientists {link} stress to heart problems.
to inspire|v|-|вдохновлять|to make someone want to do something great|Great teachers {inspire} their students.
to deliver a speech|v|-|произносить речь|to give a formal talk to an audience|The president will {deliver a speech} tonight.
the flip side|n|-|обратная сторона|the less pleasant aspect of a situation|The pay is good; the {flip side} is the long hours.
to put someone at ease|v|-|успокоить, расслабить кого-то|to make someone feel relaxed and not nervous|A smile will {put} your guests {at ease}.
approachable|adj|-|доступный, открытый в общении|friendly and easy to talk to|Our boss is very {approachable}: you can ask him anything.
unapproachable|adj|-|неприступный|unfriendly and difficult to talk to|He looks cold and {unapproachable}, so people avoid him.
confident|adj|-|уверенный в себе|sure of your own abilities|She felt {confident} before the exam because she had studied hard.
unconfident|adj|-|неуверенный|not sure of your own abilities|He is shy and {unconfident}, so he rarely speaks up.
trustworthy|adj|-|заслуживающий доверия|honest, so you can rely on them|You can tell her your secret: she is {trustworthy}.
untrustworthy|adj|-|ненадёжный|dishonest, so you can't rely on them|He lies all the time. He is {untrustworthy}.
chipper|adj|-|бодрый|cheerful and full of energy|You look very {chipper} this morning! Did you sleep well?
to be up to one's ears in|v|-|быть по уши в чём-то|to have too much of something to deal with|I'm {up to my ears in} work this week.
` },
{ id: "w11", extra: true, title: "Phobias: ideas and goals", raw: `
far-fetched|adj|-|притянутый за уши|very unlikely to be true|His story about aliens sounds {far-fetched}.
involuntary|adj|-|невольный|done without wanting to or without control|Blinking is an {involuntary} action.
deliberative|adj|-|вдумчивый|involving careful thought and discussion|Choosing a president should be a {deliberative} process.
with ease|adv|-|с лёгкостью|without any difficulty|She passed the test {with ease}.
lucid|adj|clear|ясный, понятный|clearly expressed and easy to understand|He gave a {lucid} explanation that everyone understood.
volitional|adj|-|волевой|done by your own choice and will|Raising your hand is a {volitional} movement.
to blur the line|v|-|стирать границу|to make the difference between two things less clear|Reality shows {blur the line} between truth and fiction.
euphoric|adj|-|эйфорический|extremely happy and excited|The fans were {euphoric} after the victory.
viral|adj|-|вирусный|spreading very quickly on the internet; caused by a virus|The video went {viral} and got a million views.
to bring out|v|-|выявлять, раскрывать|to make a quality easy to see|A crisis can {bring out} the best in people.
captivating|adj|-|очаровательный, захватывающий|so interesting that it holds your attention|The book was so {captivating} that I read it in one night.
to stem from|v|-|происходить от|to be caused by something in the past|Many fears {stem from} childhood.
to bookmark|v|-|делать закладку|to save a web page so you can find it later|I'll {bookmark} this page and read it later.
to count on|v|-|рассчитывать на|to depend on someone, trusting they will help|You can always {count on} me.
to be on the house|v|-|быть за счёт заведения|to be given free by a restaurant or a bar|Put your wallet away! The drinks are {on the house}.
a prop|n|-|реквизит|an object used by actors on stage|The sword is just a {prop} for the play.
an apron|n|-|фартук|a piece of clothing you wear to keep clean while cooking|Put on an {apron} before you start cooking.
a launch|n|-|запуск|an event to introduce a new product; the start of a project|The {launch} of the new phone is in May.
a speciality|n|-|фирменное блюдо; специализация|a food or skill that a place or person is famous for|Khachapuri is the {speciality} of this restaurant.
current affairs|n|-|текущие события|political and social events happening now|He reads the news to keep up with {current affairs}.
bias|n|-|предвзятость|an unfair preference for or against someone|Judges must show no {bias}.
expertise|n|-|компетентность|special skill or knowledge in a subject|We need someone with {expertise} in marketing.
` },
{ id: "w12", extra: true, title: "Phobias: actions and feelings", raw: `
to resolve|v|solve|решать, разрешать|to find an answer to a problem or an argument|They sat down to {resolve} the conflict.
to seek|v|-|искать|to try to find or get something|If the pain doesn't stop, {seek} medical help.
an impetus|n|push|толчок, импульс|a force that makes something happen or happen faster|The new law gave fresh {impetus} to the economy.
to allot|v|-|отводить, выделять|to give a share of time or money for a purpose|The teacher will {allot} ten minutes to each student.
to cultivate|v|improve|развивать, культивировать|to work on developing a skill or a quality|You should {cultivate} the habit of reading every day.
to foster|v|improve|способствовать развитию|to help an idea, feeling or skill to grow over time|Team games {foster} a sense of community.
to frequent|v|-|часто посещать|to visit a place often|Artists used to {frequent} this café.
to launch|v|activ|запускать, начинать|to start a big project or introduce a new product|The company will {launch} a new app next month.
to relish|v|enjoy|получать удовольствие|to enjoy something very much (starts with "r")|I {relish} a challenge.
to savour|v|enjoy|смаковать, наслаждаться|to enjoy food or a moment slowly|Eat slowly and {savour} every bite.
to wear out|v|-|изматывать; изнашивать|to make someone extremely tired|Long flights really {wear} me {out}.
to regain|v|-|вновь обретать|to get something back after losing it|It took him a minute to {regain} his balance.
a notion|n|view|представление, понятие|an idea or a belief about something|She has a strange {notion} of what friendship is.
to reflect on|v|-|размышлять над|to think carefully about something|Take some time to {reflect on} your mistakes.
hectic|adj|-|суматошный|full of busy, hurried activity|I've had a {hectic} day with no time for lunch.
to immerse|v|-|погружать, уходить с головой|to become completely involved in something|I like to {immerse} myself in a good book.
to extend|v|expand|продлевать, расширять|to make something longer or larger|Can we {extend} the deadline by a week?
to enthuse|v|-|восторгаться, вызывать энтузиазм|to talk about something with great excitement|She would {enthuse} about her trip for hours.
to miss out on|v|-|упускать возможность|to lose a chance to enjoy something|Come with us, or you'll {miss out on} all the fun.
grounded|adj|ground|приземлённый, здравомыслящий|sensible, with a realistic view of life|Fame didn't change her: she stayed {grounded}.
preconceived|adj|-|предвзятый|formed before you have real information|Forget your {preconceived} ideas about this country.
an accomplishment|n|-|достижение|something difficult that you succeeded in doing|Climbing Everest is a great {accomplishment}.
hustle and bustle|n|-|шум и суета|busy noisy activity, usually in a city|I left to escape the {hustle and bustle} of the city.
` },
{ id: "w13", extra: true, title: "Emotional first aid", raw: `
to get goosebumps|v|-|покрываться мурашками|to have small bumps on your skin from cold or emotion|I {get goosebumps} every time I hear this song.
to have nerves of steel|v|-|иметь стальные нервы|to stay calm in dangerous situations|You need to {have nerves of steel} to be a pilot.
on edge|adj|anx|на взводе, на пределе|nervous and easily annoyed|Everyone was {on edge} before the results came out.
irrational|adj|-|нерациональный|not based on clear logical thinking|He has an {irrational} fear of butterflies.
scared stiff|adj|-|до смерти напуганный|extremely frightened (two words)|I was {scared stiff} when I saw the snake.
to overtake|v|-|овладевать; обгонять|to suddenly affect someone (of a feeling); to pass another car|Don't let panic {overtake} you.
hindsight|n|-|взгляд в прошлое, задним числом|understanding a situation only after it has happened|In {hindsight}, I should have taken the other job.
ill at ease|adj|anx|не по себе, неловко|uncomfortable and embarrassed in a situation|He felt {ill at ease} among all those strangers.
persistent|adj|-|постоянный, настойчивый|continuing for a long time; not giving up|She has had a {persistent} cough for weeks.
to go to pieces|v|-|терять самообладание|to be so upset that you can't control yourself|He began to {go to pieces} after the divorce.
a phobia|n|-|фобия|an extreme fear of a particular thing|She has a {phobia} of spiders.
at ease|adv|-|непринуждённо, спокойно|relaxed and comfortable|I feel completely {at ease} with my old friends.
anxious|adj|anx|тревожный|worried and nervous about what may happen|I'm always {anxious} before an exam.
to get over|v|-|преодолевать, оправиться от|to recover from an illness or a shock|It took her a year to {get over} the break-up.
miserable|adj|-|несчастный|very unhappy|The cold rainy weather makes me {miserable}.
a relief|n|-|облегчение|the good feeling when something bad ends|It was a {relief} to hear that everyone was safe.
well-being|n|-|благополучие|the state of being healthy and happy|Sleep is important for your {well-being}.
stuck|adj|-|застрявший|unable to move or make progress|We were {stuck} in traffic for two hours.
a stigma|n|-|клеймо позора, стигма|a strong feeling of disapproval in society|There is still a {stigma} around mental illness.
to open up|v|-|раскрываться|to start talking about your feelings|It's hard for him to {open up} about his problems.
to bottle up|v|-|сдерживать (эмоции)|to hide strong feelings instead of showing them|Don't {bottle up} your feelings: talk to someone.
distressing|adj|-|тягостный|making you feel very upset|The news about the accident was {distressing}.
` },
{ id: "w14", extra: true, title: "Food cult", raw: `
to fast|v|-|поститься, голодать|to eat no food for a period of time|Many Muslims {fast} during Ramadan.
to pig out|v|-|объедаться|to eat too much at once (informal)|We {pig out} on pizza every Friday.
a craving|n|-|страстное желание|a very strong desire for something, especially food|I have a {craving} for chocolate.
to restrict|v|reduce|ограничивать|to put a limit on something by rules|The doctor told him to {restrict} his sugar intake.
intermittent|adj|-|прерывистый|stopping and starting again and again|{Intermittent} fasting means eating only at certain hours.
to give in|v|give|поддаваться, уступать|to finally agree or stop resisting|I tried not to eat the cake, but I had to {give in}.
nutritional|adj|-|питательный|connected with the healthy substances in food|Chips have little {nutritional} value.
aesthetics|n|-|эстетика|the study or principles of beauty|The chef cares about the {aesthetics} of every dish.
to cost an arm and a leg|v|-|стоить кучу денег|to be extremely expensive|That restaurant must {cost an arm and a leg}!
to cut out|v|reduce|исключать (из рациона)|to stop eating or doing something completely|My doctor told me to {cut out} sugar.
to fancy|v|crave|хотеть (разг.)|to want something (informal British)|Do you {fancy} a cup of tea?
greedy|adj|-|жадный|wanting more than you need|Don't be {greedy}! Leave some cake for the others.
refreshments|n|-|лёгкие закуски и напитки|light food and drinks served at an event|{Refreshments} will be served during the break.
to substitute|v|-|заменять|to use one thing in place of another|You can {substitute} honey for sugar.
a sweet tooth|n|-|любовь к сладкому|a liking for sugary food|I have a {sweet tooth}, so I never say no to cake.
to make one's mouth water|v|-|вызывать слюнки|to look or smell so good that you want to eat it|The smell of fresh bread {makes my mouth water}.
go-to|adj|-|палочка-выручалочка|chosen first because it always works|Pasta is my {go-to} dish when I have no time.
staple|adj|-|основной (о продуктах)|basic and eaten regularly|Rice is a {staple} food in Asia.
superb|adj|-|великолепный|excellent, of the highest quality|The dinner was {superb}! My compliments to the chef.
to go easy on|v|-|не злоупотреблять|to not use too much of something|{Go easy on} the salt: it's bad for you.
to starve|v|-|умирать от голода|to suffer or die because of having no food|Without help, thousands of people will {starve}.
to swallow|v|-|глотать|to make food go down your throat|My throat hurts, and I can't {swallow}.
I could eat a horse|phr|-|я голоден как волк|said when you are very hungry|When is dinner? {I could eat a horse}!
` },
{ id: "w15", extra: true, title: "Social media and superhumans", raw: `
to detect|v|-|обнаруживать|to notice something that is hard to see|Dogs can {detect} drugs by smell.
a trend|n|-|тенденция|a general direction of change|There is a growing {trend} towards working from home.
advancement|n|growth|продвижение, прогресс|progress in science, a job or society|The {advancement} of technology changes our lives.
a concern|n|-|беспокойство, забота|a worry about something|Safety is our main {concern}.
to come up with|v|-|придумать, предложить|to think of an idea or a plan|We need to {come up with} a better idea.
to reduce|v|reduce|сокращать|to make something smaller in size or amount|We must {reduce} plastic waste.
to soothe|v|-|успокаивать|to make someone calmer or a pain weaker|She sang to {soothe} the crying baby.
lifelike|adj|-|как живой|looking exactly like a real person or thing|The wax figure is so {lifelike} that I said hello to it.
to pet|v|-|гладить (животное)|to touch an animal in a gentle, loving way|Can I {pet} your dog?
robotic|adj|-|роботизированный|like a machine, or connected with such machines|The surgeon used a {robotic} arm.
to respond|v|-|отвечать|to reply or react|Please {respond} to my email by Friday.
accessible|adj|-|доступный, понятный|easy to reach, use or understand|The museum is {accessible} to wheelchair users.
technological|adj|-|технологический|connected with modern machines and science|We live in an age of {technological} progress.
neat|adj|-|аккуратный; искусный|tidy and in good order|Her desk is always {neat} and clean.
a blood vessel|n|-|кровеносный сосуд|a tube that carries a red liquid through your body|A {blood vessel} burst in his eye.
a fraction|n|-|малая доля, крупица|a very small part of something|The copy costs a {fraction} of the original price.
a skin graft|n|-|кожный трансплантат|an operation to replace damaged outer body covering|After the fire he needed a {skin graft}.
tissue|n|-|ткань (биол.)|the material that plants and animals are made of|The injury damaged his muscle {tissue}.
to devise|v|-|придумывать, разрабатывать|to invent a plan, system or method|Scientists managed to {devise} a new test.
to enhance|v|improve|усиливать, улучшать|to make something better in quality or value|Salt can {enhance} the flavour of a dish.
to inhibit|v|stop|сдерживать, подавлять|to slow down or prevent a process|This drug can {inhibit} the growth of bacteria.
to tackle|v|solve|браться за проблему|to make a determined effort to deal with a problem|The government must {tackle} unemployment.
to transcend|v|surpass|выходить за пределы|to go beyond the usual limits|Music can {transcend} language barriers.
to utilise|v|-|использовать|to make practical use of something (formal)|We should {utilise} solar energy more.
a clinical trial|n|-|клиническое исследование|a medical test of a new treatment on people|The new drug is being tested in a {clinical trial}.
to mimic|v|-|имитировать|to copy the way someone or something behaves|Parrots can {mimic} human speech.
to relay|v|-|передавать|to receive information and pass it on|Please {relay} this message to your boss.
to screen|v|-|обследовать, проверять|to test people to find out if they have a disease|Doctors {screen} women over 50 for breast cancer.
reportedly|adv|-|как сообщают|according to what people say or what the news says|The actor has {reportedly} left the country.
subsequently|adv|then|впоследствии|later, after something else (formal)|He was arrested and {subsequently} sent to prison.
` },
{ id: "w16", extra: true, title: "Memory and messages", raw: `
to crave|v|crave|жаждать|to want something very strongly|Children {crave} attention from their parents.
to commit something to memory|v|-|выучить наизусть|to learn something so that you remember it exactly|Read the phone number and {commit} it {to memory}.
mere|adj|-|всего лишь|nothing more than|He was a {mere} child when the war began.
a point|n|-|смысл|the purpose of doing something|What's the {point} of arguing? It won't change anything.
to be worth|v|-|стоить, заслуживать|to have a certain value or be good enough to do|The museum {is worth} visiting.
impairment|n|-|ухудшение, нарушение|a condition when a part of the body or mind works badly|The app helps people with visual {impairment}.
significant|adj|-|значительный|large or important enough to be noticed|There has been a {significant} rise in prices.
anticipation|n|-|ожидание, предвкушение|excitement about something that is going to happen|The children waited for Christmas with {anticipation}.
to deteriorate|v|-|ухудшаться|to become worse|His health began to {deteriorate} last winter.
to trigger|v|excite|вызывать, провоцировать|to make something suddenly begin, such as a reaction|Nuts can {trigger} an allergic reaction.
to turn out|v|-|оказываться|to have a particular result that you did not expect|Don't worry, everything will {turn out} fine.
an interference|n|-|вмешательство|involvement in something where you are not wanted|I don't want any {interference} in my private life.
to touch base|v|-|связаться, пообщаться|to talk to someone briefly to get the latest news|Let's {touch base} next week to discuss the project.
a thumbs-up|n|-|палец вверх, одобрение|a sign of approval made with your hand|The boss gave our plan the {thumbs-up}.
to be in awe of|v|-|благоговеть, восхищаться|to admire someone greatly and feel slightly afraid|Young players {are in awe of} the champion.
to get across|v|-|донести (мысль)|to succeed in making people understand something|She used pictures to {get} her message {across}.
rife|adj|-|распространённый (о плохом)|very common (used about bad things)|Corruption is {rife} in that country.
an application|n|-|приложение; заявление|a computer program; a formal request for a job|I sent in my {application} for the job yesterday.
to be on the move|v|-|быть в движении|to be travelling or very active|I'm a sales manager, so I{'m} always {on the move}.
to come in handy|v|-|пригодиться|to be useful at some time|Take a torch. It might {come in handy}.
a character|n|-|символ; персонаж|a letter, number or sign used in writing|Your password must have at least one special {character}.
time-consuming|adj|-|отнимающий много времени|taking many hours to do|Cleaning the whole house is very {time-consuming}.
to type|v|-|печатать|to write using a keyboard|I can {type} without looking at the keyboard.
a connotation|n|-|скрытый смысл, коннотация|an idea that a word suggests besides its main meaning|The word "cheap" has a negative {connotation}.
an inclination|n|-|склонность|a feeling that makes you want to do something|She shows a natural {inclination} towards music.
to evolve|v|-|развиваться, эволюционировать|to develop gradually over a long time|Languages {evolve} over centuries.
to fade|v|-|постепенно исчезать|to slowly disappear or lose colour|Memories {fade} with time.
to overdo|v|-|переусердствовать|to do something too much|Exercise is good, but don't {overdo} it.
` },
{ id: "w17a", extra: true, title: "Conversation and relationships, part 1", raw: `
a facade|n|-|фасад, видимость|a false appearance that hides the truth|Behind her cheerful {facade} she was very lonely.
to get acquainted|v|-|знакомиться|to meet someone and start to know them|The party is a chance to {get acquainted} with your colleagues.
prospective|adj|-|потенциальный, будущий|likely to become something soon|We met a {prospective} buyer for the house.
like-minded|adj|-|разделяющий взгляды|having similar opinions and interests|I joined the club to meet {like-minded} people.
scattered|adj|-|разбросанный|spread over a wide area|His toys were {scattered} all over the floor.
to expand|v|expand|расширять(ся)|to become or make something bigger|The company plans to {expand} into Asia.
receptive|adj|-|восприимчивый|willing to listen to new ideas|The boss is always {receptive} to new ideas.
a technique|n|means|приём, техника|a special way of doing something that needs skill|She taught me a breathing {technique} to calm down.
to empathise|v|-|сопереживать|to understand how someone else feels|I can {empathise} with you: I've been through the same.
focused|adj|-|сфокусированный|giving all your attention to one thing|Turn off your phone to stay {focused}.
nonverbal|adj|-|невербальный|without using words|Gestures are a form of {nonverbal} communication.
verbal|adj|-|устный, словесный|using words, especially spoken ones|We had only a {verbal} agreement, nothing in writing.
to be all ears|v|-|внимательно слушать|to be very keen to listen|Tell me everything! I'm {all ears}.
to beat around the bush|v|-|ходить вокруг да около|to avoid talking about the main thing|Don't {beat around the bush}! Just tell me what happened.
to burst someone's bubble|v|-|разрушить чьи-то иллюзии|to tell someone an unpleasant truth that ends their dream|I hate to {burst your bubble}, but the concert is cancelled.
to get a word in edgewise|v|-|вставить слово|to manage to say something when others talk a lot|She talks so much that I can't {get a word in edgewise}.
` },
{ id: "w17b", extra: true, title: "Conversation and relationships, part 2", raw: `
to get to the point|v|-|перейти к сути|to start talking about the most important thing|I have five minutes, so please {get to the point}.
to get your wires crossed|v|-|неправильно понять друг друга|to misunderstand each other|I thought we were meeting at 6. We must have {got our wires crossed}.
like talking to a brick wall|phr|-|как об стенку горох|said when someone does not listen or react to you|He never listens. It's {like talking to a brick wall}.
to keep someone posted|v|-|держать в курсе|to regularly give someone the latest news|I don't know yet, but I'll {keep you posted}.
an agenda|n|-|повестка|a list of things to discuss at a meeting|What's the first item on the {agenda}?
to manoeuvre|v|-|маневрировать|to move skilfully and carefully|It's hard to {manoeuvre} a big car in narrow streets.
to spill over|v|-|выходить за пределы|to spread and begin to affect other areas|Problems at work can {spill over} into your home life.
to exclude|v|-|исключать|to not let someone or something be part of a group|It's unkind to {exclude} a child from the game.
to maintain|v|-|поддерживать|to keep something at the same level|It's important to {maintain} good relations with neighbours.
destructive|adj|-|разрушительный|causing a lot of damage|Jealousy is a {destructive} emotion.
to establish|v|-|устанавливать, основывать|to start a company, relationship or system that will last|They want to {establish} a new school in the village.
to enable|v|-|давать возможность|to make it possible for someone to do something|Smartphones {enable} us to work from anywhere.
an interlocutor|n|-|собеседник|a person who takes part in a conversation (formal)|Look at your {interlocutor} while speaking.
inexplicable|adj|-|необъяснимый|impossible to explain|For some {inexplicable} reason, the door was open.
a circle|n|-|круг (людей)|a group of people with shared interests|She has a wide {circle} of friends.
` },
{ id: "w18a", extra: true, title: "Money, sport and success, part 1", raw: `
to compete|v|-|соревноваться|to try to be more successful than others|Small shops can't {compete} with supermarkets.
to nail down|v|-|точно определить|to decide the exact details of something|We need to {nail down} the date of the meeting.
to rank|v|-|занимать место в рейтинге|to have a position on a list in order of quality|Our players {rank} among the best in the world.
to surpass|v|surpass|превосходить|to do better than someone or than expected|The results will {surpass} all our expectations.
at odds|adj|-|в разногласиях|disagreeing with someone|The two brothers are always {at odds} over money.
bound|adj|sure|непременный; обязательно случится|almost impossible to avoid (be … to)|With so little practice, he is {bound} to lose.
certain|adj|sure|несомненный|known to be true without any doubt|I'm {certain} that I locked the door.
sure|adj|sure|уверенный, непременный|having no doubt (four letters)|Are you {sure} this is the right address?
due|adj|-|ожидаемый (в срок)|expected at a particular time|The baby is {due} in June.
likely|adj|sure|вероятный|probably going to happen|It is {likely} to rain, so take an umbrella.
unlikely|adj|-|маловероятный|probably not going to happen|It's {unlikely} that he will come: he's ill.
values|n|-|ценности|beliefs about what is right and important in life|Honesty and respect are our family {values}.
to boost|v|improve|повышать|to increase something, such as sales or confidence|Good reviews can {boost} sales.
to grasp|v|-|понять, ухватить|to understand something difficult|It took me a while to {grasp} the main idea.
to pay with a credit card|v|-|оплачивать картой|to buy something using a piece of plastic from your bank|Can I {pay with a credit card}, or do you only take cash?
to pay in cash|v|-|расплачиваться наличными|to buy something using coins and notes|The machine is broken, so you'll have to {pay in cash}.
to purchase|v|-|приобретать|to buy something (formal)|You can {purchase} tickets online.
a purchase|n|-|покупка|something that you have bought|Keep the receipt as proof of {purchase}.
a scammer|n|-|мошенник|a person who tricks others to get their money|A {scammer} called me and asked for my card number.
annual|adj|-|ежегодный|happening once every year|The company holds its {annual} party in December.
` },
{ id: "w18b", extra: true, title: "Money, sport and success, part 2", raw: `
cumbersome|adj|-|громоздкий|large, heavy and difficult to carry or use|The old computer was {cumbersome} and slow.
inevitable|adj|sure|неизбежный|certain to happen and impossible to stop|Change is {inevitable}: you can't stop it.
patchy|adj|-|неоднородный, отрывочный|good in some places but bad or missing in others|The mobile signal is {patchy} in the mountains.
vulnerable|adj|-|уязвимый|easy to hurt or attack|Old people are {vulnerable} to the virus.
GDP|n|-|ВВП|the total value of goods and services a country produces|The country's {GDP} grew by 4% last year.
an incentive|n|push|стимул|something offered to encourage people to do something|A bonus is a good {incentive} to work harder.
internet coverage|n|-|покрытие интернета|how much of an area can get online|There is no {internet coverage} in this village.
to bind|v|-|связывать, скреплять|to tie or hold things together|Use a rope to {bind} the sticks together.
an athlete|n|-|спортсмен|a person who is good at sports and competes in them|The {athlete} won three gold medals.
esports|n|-|киберспорт|competitive video gaming|He plays Dota 2 and dreams of a career in {esports}.
to balloon|v|-|раздуваться, резко расти|to suddenly become much bigger|The cost of the project could {balloon} to a billion dollars.
an obstacle|n|-|препятствие|something that makes it difficult to move forward|Lack of money was the main {obstacle}.
perseverance|n|-|настойчивость|continuing to try in spite of difficulties|Learning a language takes patience and {perseverance}.
a tournament|n|-|турнир|a competition with a series of games|Sixteen teams will play in the {tournament}.
to kick-start|v|activ|давать толчок, запустить|to help a process begin more quickly|The government wants to {kick-start} the economy.
to reframe|v|-|переосмысливать|to think about something in a new way|Try to {reframe} failure as a lesson.
accuracy|n|-|точность|the quality of being exact and without mistakes|Check your essay for {accuracy} before you hand it in.
to modify|v|distort|модифицировать|to change something slightly to improve it|We had to {modify} the design to make it safer.
to retain|v|-|удерживать (в памяти)|to keep something, such as information in your mind|Taking notes helps you {retain} information.
` },
];
