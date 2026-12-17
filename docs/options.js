// Неверные варианты к словам. Строка: слово (точно как в words.js) | вариант=перевод | вариант=перевод | вариант=перевод
// Перевод показывается, если выбрать этот вариант. Его можно не писать, если слово есть в words.js или уже переведено выше.
// Вариант должен явно не подходить ни к определению, ни к переводу. Разрыв внутри выражения обозначается « … ».
// Если в примере слово стоит в другой форме, после || идут три варианта для вопроса по определению.
const OPTIONS = `
adventurous|advantageous=выгодный|cautious=осторожный|ambitious=амбициозный
agreeable|agreed=согласованный|argumentative=любящий спорить|disagreeable=неприятный
conscientious|conscious=в сознании; осознающий|contentious=спорный|careless=небрежный
down-to-earth|far-fetched|arrogant=высокомерный|earthly=земной, не небесный
enthusiastic|indifferent=равнодушный|sceptical=скептически настроенный|exhausted=измотанный
extroverted|introverted|extravagant=экстравагантный, расточительный|external=внешний
introverted|extroverted|introductory=вводный|interrupted=прерванный
neurotic|neutral=нейтральный|neural=нервный (о клетках и сетях)|grounded
stable|unstable|staple|suitable=подходящий
unstable|stable|unsuitable=неподходящий|inevitable
an armchair critic|wet blanket|food critic=ресторанный критик|eyewitness
a busybody|know-it-all|worrywart|go-getter
to categorize|characterize=описывать, характеризовать|criticize=критиковать|generalize=обобщать
typology|topology=топология|terminology=терминология|psychology=психология
a poker face|false smile=фальшивая улыбка|facade|red face=красное от стыда лицо
a spur|spurt=рывок; струя|obstacle|spare=запасная вещь
a go-getter|cheapskate|busybody|night owl
a cheapskate|go-getter|scammer|worrywart
a worrywart|wet blanket|busybody|know-it-all
a trait|treat=угощение|trade=торговля; ремесло|tray=поднос
a know-it-all|busybody|go-getter|cheapskate
a wet blanket|cheapskate|worrywart|night owl
a crunch|punches=удары кулаком|stretches=упражнения на растяжку|push-ups=отжимания||punch=удар кулаком|stretch=упражнение на растяжку|push-up=отжимание
an early bird|night owl|busybody|early adopter=тот, кто первым пробует новинки
to grab|drop=ронять|gain=получать, набирать|rub=тереть
a kick-starter|drawback=недостаток|setback=неудача, откат назад|go-getter
meditation|medication=лекарство|mediation=посредничество|moderation=умеренность
a night owl|early bird|night shift=ночная смена|wet blanket
to reach|teach=учить, преподавать|research=исследовать|retain
tiredness|laziness=лень|sadness=грусть|tidiness=аккуратность
time management|time limit=ограничение по времени|anger management=управление гневом|time zone=часовой пояс
a to-do list|wish list=список желаний|waiting list=лист ожидания|shopping list=список покупок
an ultimate goal|ultimate price=самая высокая цена|initial goal=первоначальная цель|own goal=гол в свои ворота
vision|version=версия|revision=повторение; пересмотр|division=разделение
a workout|outlook=прогноз, взгляд|checkout=касса|breakout=побег; вспышка
to catch up on|cut down on=сокращать потребление|miss out on|look down on=смотреть свысока
to do push-ups|do sit-ups=качать пресс|do pull-ups=подтягиваться|do squats=приседать
to go smoothly|go wrong=пойти не так|go slowly=идти медленно|go viral=стать вирусным
to incorporate|cooperate=сотрудничать|eliminate=устранять|interrupt=прерывать
to pull oneself together|help yourself=угощайся|put yourself down=принижай себя|make yourself at home=чувствуй себя как дома||get together=собираться вместе|go to pieces|let oneself go=перестать следить за собой
to rush out|rush around|sneak out=тайком выскользнуть|hang out=тусоваться
to set an alarm clock|turn off an alarm clock=выключить будильник|sleep through an alarm clock=проспать звонок будильника|buy an alarm clock=купить будильник
to shake off|shake hands|take off=снимать; взлетать|put off=откладывать
to visualize|verbalize=выражать словами|vocalize=произносить вслух|revitalize=возрождать
on the way|in the way=на пути, мешая|by the way|way off=далеко от истины
inner|outer=внешний|upper=верхний|minor=незначительный
a guarantee|guideline=рекомендация|grievance=жалоба|guardian=опекун
to chill out|chicken out=струсить|back out|cut out
to ease off|sets off=отправляется в путь|takes off=взлетает|shows off=хвастается||set off=отправляться в путь|take off|pay off=окупаться
to ease up|speed up=ускоряться|give up|catch up=догонять
to idle away|passed away=скончались|gave away=отдали даром|ran away=убежали||pass away=скончаться|run away=убегать|slave away
to laze around|rush around|look around=осматриваться|shop around=сравнивать цены
to lounge around|rush around|turn around=обернуться|boss around=командовать
to optimize|minimize=сводить к минимуму|memorize=запоминать|compromise=идти на компромисс
to prioritize|criticize|authorize=разрешать, уполномочивать|procrastinate=откладывать дела на потом
to proceed|precede=предшествовать|succeed=преуспевать|process=обрабатывать
to rush around|laze around|lounge around|rush out
to slave away|idled away=праздно провёл время|passed away|slept in=проспал дольше обычного||idle away|pass away|sleep in=спать дольше обычного
to squeeze somebody/something in|let you down=подвести тебя|count you out=не рассчитывать на тебя|fill you in=ввести тебя в курс||let somebody down=подвести кого-то|count somebody out=не рассчитывать на кого-то|fill somebody in=ввести кого-то в курс
to wind down|wind up=взвинчивать; заканчивать|break down=сломаться|turn down=отклонить; убавить
efficient|deficient=недостаточный|sufficient=достаточный|proficient=умелый, хорошо владеющий
entrepreneurial|managerial=управленческий|experimental=экспериментальный|editorial=редакционный
inventive|invented=выдуманный|invasive=агрессивно распространяющийся|inattentive=невнимательный
repetitive|competitive=конкурентный|receptive|reputable=с хорошей репутацией
snowed under|snowed in=застрявший дома из-за снега|under control=под контролем|underpaid=низкооплачиваемый
an advantage|adventure=приключение|disadvantage=недостаток, минус|advance=продвижение; аванс
development|department=отдел|employment=занятость|deployment=развёртывание
earnings|expenses=расходы|savings=сбережения|earrings=серьги
an employee|employer=работодатель|employment|applicant=соискатель
growth rate|birth rate=рождаемость|exchange rate=обменный курс|interest rate=процентная ставка
guilty conscience|clear conscience=чистая совесть|guilty verdict=обвинительный приговор|common sense=здравый смысл
inaction|interaction=взаимодействие|reaction=реакция|inflation=инфляция
an income|outcome=результат|expense|input=вклад, ввод
improvisation|improvement=улучшение|imitation=подражание|preparation=подготовка
a manufacturer|retailer=розничный продавец|manual=инструкция|manager=менеджер
means|needs=потребности|meaning=значение|aims=цели
a plantation|transplantation=пересадка|translation=перевод|population=население
a rate|ratio=соотношение|route=маршрут|rank=ранг, звание
timber|timer=таймер|leather=кожа (материал)|marble=мрамор
to affect|effect=осуществлять; как существительное — «эффект»|infect=заражать|reflect=отражать
to aim|claim=утверждать|blame=винить|name=называть
to aspire|inspire|expire=истекать (о сроке)|conspire=сговариваться
to benefit from|suffer from|stem from|refrain from=воздерживаться от
to conclude|include=включать в себя|exclude|conceal=скрывать
to confuse|refuse=отказываться|convince=убеждать|amuse=забавлять
to differentiate|hesitate=колебаться|negotiate=вести переговоры|deteriorate
to distinguish|extinguish=тушить (огонь)|diminish=уменьшаться|distribute=распределять
to draw|drag=тащить|drown=тонуть; заглушать|withdraw=снимать (деньги); отзывать
loss-making|profitable|time-consuming|money-saving=экономящий деньги
an expense|income|expanse=простор|expansion=расширение
to force|forbid=запрещать|allow=разрешать|enforce=следить за соблюдением (закона)
to give up|give away=отдавать даром; выдавать|give back=возвращать|give out=раздавать
to influence|inform=сообщать|infect|inflate=надувать
to impose on|expose … to=подвергать воздействию|blame … on=сваливать вину на|waste … on=впустую тратить на
to prevent|pretend=притворяться|present=представлять|predict=предсказывать
to suffer from|recover from=выздоравливать после|benefit from|differ from=отличаться от
crushing|crashing=разбивающийся|crunchy=хрустящий|blushing=краснеющий
desirable|reliable=надёжный|considerable=значительный по размеру|undesirable=нежелательный
to fake|fade|cure=вылечить|shake=трясти
fruitful|fruitless=бесплодный|fruity=фруктовый|frightful=ужасный
to idle|idolizing=боготворить|aiding=помогать|sliding=скользить||idolize=боготворить|hurry=торопиться|toil=усердно трудиться
profitable|loss-making|preferable=предпочтительный|portable=портативный
transparent|opaque=непрозрачный|transient=мимолётный|confidential=конфиденциальный
for starters|for good=навсегда|for instance=например|for now=пока что
to bear down on|looking down on=смотрел свысока на|cutting down on=сокращал потребление|backing out of=отказывался от||look down on|cut down on|back out of=отказываться от
to cherish|perish=погибать|banish=изгонять|abolish=отменять, упразднять
to discharge|recharge=подзаряжать|admit=принимать (в больницу); признавать|overcharge=брать лишние деньги
to envision|revise=пересматривать|supervise=руководить, присматривать|envy=завидовать
to head|lead=вести за собой|heat=нагревать|heal=исцелять
to smash|splash=плескать|smear=размазывать|mash=разминать в пюре
devastated|devoted=преданный|dedicated=увлечённый делом|deserted=безлюдный
to limp|climb=карабкаться|leap=прыгать|sprint=бежать на короткую дистанцию
limp|firm=крепкий, твёрдый|damp=влажный|lame=неубедительный; хромой
at fault|at risk=под угрозой|at ease|at odds
actually|currently=в настоящее время|eventually|hardly=едва
after that|before that=до этого|after all=всё-таки, в конце концов|apart from that=кроме этого
all of a sudden|all in all=в целом|all the same=всё равно|all along=всё это время
as soon as|as long as=при условии что|as far as=насколько|as well as=а также
believe me|excuse me=извините|forgive me=простите|remind me=напомните мне
by the way|on the way|in the way|by the time=к тому времени как
despite|although=хотя (дальше подлежащее и сказуемое)|however|because of=из-за
despite the fact that|due to the fact that=в связи с тем что|on condition that=при условии что|despite
even so|even if=даже если|even though=хотя (союз)|so far=пока что, до сих пор
finally|initially|annually=ежегодно|formally=официально
first of all|last of all=в последнюю очередь|most of all=больше всего|after all
however|moreover|therefore|whatever=что бы ни
in the end|at the end=в конце (чего-то: фильма, месяца)|in the beginning=вначале|in the meantime=тем временем
instead|indeed=действительно|besides=кроме того|already=уже
next|previously=ранее|last=в последний раз|nearly=почти
once|unless=если не|until=пока не|whereas=тогда как
on the whole|on the contrary=наоборот|on the spot=на месте, сразу|as a result=в результате
to start off with|to finish with=в завершение|to be fair=справедливости ради|to sum up=подводя итог
suddenly|gradually=постепенно|sadly=к сожалению|steadily=неуклонно
then|than=чем (при сравнении)|there=там|though=хотя
to begin with|to sum up|to be honest|to top it all=в довершение всего
to be honest|to be continued=продолжение следует|to be precise=если быть точным|to begin with
to tell you the truth|to make a long story short=короче говоря|to say the least=мягко говоря|to sum up
unexpectedly|predictably=предсказуемо|undoubtedly=несомненно|unfortunately=к сожалению
what's more|what's worse=что ещё хуже|what if=что если|no more=больше не
yet|also=также|thus=таким образом|ever=когда-либо
crossed arms|crossed fingers=скрещённые на удачу пальцы|open arms=распростёртые объятия|crossed legs=скрещённые ноги
eye contact|eye drops=глазные капли|physical contact=физический контакт|eyesight=зрение
posture|gesture=жест|pasture=пастбище|mixture=смесь
to fidget|freeze=замирать|forget=забывать|budget=планировать расходы
to lean|learn=учиться|lend=давать взаймы|leap
to peer|pour=наливать|peel=чистить (кожуру)|pierce=прокалывать
to shake hands|wave goodbye=махать на прощание|hold hands=держаться за руки|clap hands=хлопать в ладоши
a perspective|prospect=возможность, вид на будущее|respect=уважение|inspection=осмотр, проверка
a through-line|deadline=крайний срок|headline=заголовок|punchline=ударная фраза шутки
a world view|world record=мировой рекорд|sea view=вид на море|world war=мировая война
to back out|back up=поддержать; сделать копию|bring out|carry out=выполнять
to be supposed to|used to=привыкший к; раньше|about to=вот-вот|unable to=неспособный
to bridge|widen=расширять|breach=нарушать|abridge=сокращать (текст)
to mean|moan=жаловаться, стонать|lean|need=нуждаться
to reveal|conceals=скрывает|revises=пересматривает|repeals=отменяет (закон)||conceal|revise|repeal=отменять (закон)
to serve|deserve=заслуживать|observe=наблюдать|reserve=бронировать
to slash|splash|smash|flash=сверкать
to spark|bark=лаять|spoil=портить|spare=уделять; щадить
to stir|steer=управлять (машиной)|star=играть главную роль|store=хранить
to weave|wave=махать|leave=оставлять|waive=отказываться от права
core|sore=больной, воспалённый|minor|raw=сырой
vivid|vague=смутный|livid=в ярости|valid=действительный
an eyewitness|suspect=подозреваемый|victim=жертва|detective=детектив
misinformation|misunderstanding=недоразумение|information=информация|misbehaviour=плохое поведение
a mishmash|mismatch=несоответствие|mishap=неприятность|masterpiece=шедевр
to activate|motivate=мотивировать|deactivate=отключать, деактивировать|captivate=очаровывать
to alter|falter=запинаться|halt=останавливать|alternate=чередовать
to distort|disturb=беспокоить, мешать|retort=резко отвечать|discard=выбрасывать
to insinuate|insulate=утеплять, изолировать|illuminate=освещать|insist=настаивать
to manipulate|stimulate=стимулировать|accumulate=накапливать|motivate
to reactivate|deactivate|reconstruct|retaliate=мстить, отвечать ударом
to reconstruct|instruct=инструктировать|obstruct=препятствовать|reconsider=передумать, пересмотреть решение
to refresh|refuse|reflect|replace=заменять на новое
to water down|break down|wind down|write down=записывать
fictional|functional=функциональный|factual=фактический|fractional=дробный
long-term|short-term=краткосрочный|long-distance=дальний, междугородний|long-winded=многословный
permanent|temporary=временный|persistent|prominent=выдающийся
suggestive|suggested=предложенный|supportive=поддерживающий|digestive=пищеварительный
an order|offer=предложение|border=граница|odour=запах
therefore|moreover|however|nevertheless=тем не менее
eventually|actually|initially|usually=обычно
immediately|eventually|repeatedly=неоднократно|approximately=приблизительно
in addition|in conclusion=в заключение|in contrast=в отличие|in return=взамен
incidentally|accidentally=случайно|coincidentally=по совпадению|identically=одинаково
initially|finally|eventually|additionally=дополнительно
moreover|however|therefore|otherwise=иначе, в противном случае
alternatively|consequently=вследствие этого|additionally|attentively=внимательно
as a matter of fact|as a result|as a rule=как правило|as a last resort=в крайнем случае
broadly speaking|strictly speaking=строго говоря|frankly speaking=откровенно говоря|public speaking=публичные выступления
by and large|by and by=вскоре|by all means=непременно|by no means=никоим образом
to limit|omit=пропускать, опускать|extend|imitate=подражать
passionate|compassionate=сострадательный|indifferent|patient=терпеливый
to link|blink=моргать|sink=тонуть|separate=разделять
to inspire|aspire|expire|discourage=отбивать желание
to deliver a speech|deliver a parcel=доставить посылку|deliver a baby=принять роды|attend a lecture=посетить лекцию
the flip side|flip-flop=шлёпанец|bright side=светлая сторона|safe side=безопасный вариант
to put someone at ease|put … at risk=подвергнуть риску|put … on hold=поставить на паузу|put … to shame=пристыдить||put someone at risk=подвергнуть кого-то риску|put someone on hold=заставить кого-то ждать|put someone to shame=пристыдить кого-то
approachable|unapproachable|approximate=приблизительный|reproachful=укоризненный
unapproachable|approachable|trustworthy|unavoidable=неизбежный
confident|confidential|unconfident|confined=ограниченный, запертый
unconfident|confident|unconscious=без сознания|overconfident=самоуверенный
trustworthy|untrustworthy|praiseworthy=достойный похвалы|gullible=доверчивый
untrustworthy|trustworthy|unworthy=недостойный|gullible
chipper|cheaper=дешевле|gloomy=мрачный|choppy=неспокойный (о море)
to be up to one's ears in|fed up with=сытый по горло|cut off from=отрезанный от|up to date with=в курсе||be fed up with=быть сытым по горло|be cut off from=быть отрезанным от|be up to date with=быть в курсе
far-fetched|far-sighted=дальновидный|far-reaching=с далеко идущими последствиями|down-to-earth
involuntary|voluntary=добровольный|involved=вовлечённый|deliberate=намеренный
deliberative|deliberate|delicate=хрупкий|decorative=декоративный
with ease|with difficulty=с трудом|at ease|with care=осторожно
lucid|fluid=текучий|ludicrous=нелепый|livid
volitional|involuntary|vocational=профессиональный (об обучении)|emotional=эмоциональный
to blur the line|draw the line=провести черту|cross the line=перейти черту|hold the line=не класть трубку; держать оборону
euphoric|euphemistic=смягчающий выражение|historic=исторический|miserable
viral|vital=жизненно важный|rival=соперничающий|virtual=виртуальный
to bring out|bring up=воспитывать; поднимать (тему)|bring down=свергать; снижать|bring in=вводить; приносить (доход)
captivating|captive=пленный|irritating=раздражающий|tedious=нудный
to stem from|suffer from|steer clear of=держаться подальше от|benefit from
to bookmark|benchmark=сравнивать с эталоном|delete=удалять|book=бронировать (билет)
to count on|count down=вести обратный отсчёт|carry on=продолжать|cut in=вклиниваться
to be on the house|on the menu=в меню|in the house=в доме|on the move
a prop|crop=урожай|drop=капля|proof=доказательство
an apron|napkin=салфетка|iron=утюг|armour=доспехи
a launch|lunch=обед|lounge=зал ожидания|leak=утечка
a speciality|specialist=специалист|species=вид (животных, растений)|spice=специя
current affairs|current account=текущий счёт|love affairs=любовные похождения|currency exchange=обмен валюты
bias|basis=основа|bliss=блаженство|base=база
expertise|expert=эксперт|exercise=упражнение|expenses
to resolve|dissolve=растворять(ся)|revolve=вращаться|evolve
to seek|sneak=красться|leak=протекать|sink
an impetus|imprint=отпечаток|impatience=нетерпение|obstacle
to allot|adopt=принимать; усыновлять|alert=предупреждать об опасности|allow
to cultivate|captivate|calculate=вычислять|cooperate
to foster|hinder=мешать, затруднять|fasten=застёгивать|forecast=прогнозировать
to frequent|avoid=избегать|fragment=дробить|renovate=ремонтировать
to launch|cancel=отменять (событие)|latch=запирать на задвижку|laugh=смеяться
to relish|perish|refuse|dread=страшиться
to savour|save=экономить; спасать|sever=отсекать|swallow
to wear out|work … out=вычислить|rule … out=исключить (вариант)|check … out=проверить
to regain|remain=оставаться|retain|rearrange=переставить
a notion|motion=движение|nation=нация|potion=зелье
to reflect on|depend on=зависеть от|insist on=настаивать на|pick on=придираться к
hectic|electric=электрический|peaceful=спокойный|heroic=героический
to immerse|emerge=появляться|immunize=делать прививку|reimburse=возмещать расходы
to extend|attend=посещать|intend=намереваться|pretend
to enthuse|infuse=настаивать (чай)|confuse|complain=жаловаться
to miss out on|catch up on|count on|cash in on=нажиться на
grounded|groundless=беспочвенный|grumpy=ворчливый|arrogant
preconceived|preceding=предшествующий|preserved=сохранённый|prepared=подготовленный
an accomplishment|accommodation=жильё|accompaniment=сопровождение|acknowledgement=признание; подтверждение
hustle and bustle|peace and quiet=тишина и покой|wear and tear=износ|pros and cons=за и против
to get goosebumps|get blisters=натереть мозоли|get sunburnt=обгореть на солнце|get hiccups=начать икать
to have nerves of steel|have butterflies in your stomach=волноваться|have cold feet=струсить|have a short temper=быть вспыльчивым
on edge|on board=на борту|on hold=на паузе|on time=вовремя
irrational|rational=рациональный|irritated=раздражённый|irregular=нерегулярный
scared stiff|bored stiff=умирающий от скуки|frozen stiff=окоченевший|fast asleep=крепко спящий
to overtake|undertake=браться за, предпринимать|overlook=не заметить|overthrow=свергать
hindsight|insight=проницательность|eyesight|foresight=предвидение
ill at ease|at ease|ill-informed=плохо осведомлённый|well off=обеспеченный
persistent|resistant=устойчивый|hesitant=нерешительный|intermittent
to go to pieces|go to waste=пропадать зря|go to extremes=впадать в крайности|go to court=обращаться в суд
a phobia|allergy=аллергия|passion=страсть|hobby=хобби
at ease|ill at ease|at risk|at odds
anxious|curious=любопытный|obvious=очевидный|ambitious
to get over|get across|get away=сбежать|get by=сводить концы с концами
miserable|memorable=памятный|admirable=достойный восхищения|cheerful=весёлый
a relief|belief=убеждение, вера|relic=реликвия|grief=горе
well-being|well-wisher=доброжелатель|human being=человек|misfortune=несчастье
stuck|struck=поражённый|stacked=сложенный стопкой|stunned=ошеломлённый
a stigma|enigma=загадка|stamina=выносливость|dogma=догма
to open up|bottle up|give up|hang up=вешать трубку
to bottle up|open up|build up=накапливать|cheer up=подбодрить
distressing|distracting=отвлекающий|reassuring=обнадёживающий|relaxing=расслабляющий
to fast|feast=пировать|pig out|last=длиться
to pig out|cut out|work out=тренироваться|fast
a craving|carving=резьба|allergy|hatred=ненависть
to restrict|restore=восстанавливать|instruct|boost
intermittent|interactive=интерактивный|constant=непрерывный|intimate=близкий, личный
to give in|give back|give out|hand in=сдавать (работу)
nutritional|traditional=традиционный|national=национальный|emotional
aesthetics|ethics=этика|athletics=лёгкая атлетика|statistics=статистика
to cost an arm and a leg|cost next to nothing=стоить копейки|break a leg=ни пуха ни пера|pull someone's leg=подшучивать над кем-то
to cut out|cut in|pig out|put out=тушить
to fancy|envy|finance=финансировать|refuse
greedy|generous=щедрый|grateful=благодарный|needy=нуждающийся
refreshments|refunds=возвраты денег|reflections=размышления; отражения|refinements=усовершенствования
to substitute|constitute=составлять|institute=учреждать|subtract=вычитать
a sweet tooth|wisdom tooth=зуб мудрости|sweet spot=золотая середина|toothache=зубная боль
to make one's mouth water|makes my blood boil=приводит меня в ярость|makes my skin crawl=вызывает у меня отвращение|makes my head spin=кружит мне голову||make one's blood boil=приводить в ярость|make one's skin crawl=вызывать отвращение|make one's head spin=кружить голову
go-to|so-so=так себе|to-go=навынос|must-see=обязательный к просмотру
staple|stable|stale=чёрствый|exotic=экзотический
superb|superficial=поверхностный|mediocre=посредственный|suburban=пригородный
to go easy on|go overboard with=переборщить с|get rid of=избавиться от|run out of=остаться без
to starve|carve=вырезать (по дереву)|stare=пристально смотреть|strive=стремиться, стараться
to swallow|follow=следовать|chew=жевать|swell=опухать
I could eat a horse|I'm full=я наелся|My lips are sealed=я никому не скажу|It's a piece of cake=это проще простого
to detect|protect=защищать|deflect=отклонять (удар)|collect=собирать
a trend|threat=угроза|trick=уловка|trait
advancement|advertisement=реклама|amendment=поправка (к закону)|adjustment=корректировка
a concern|consent=согласие|content=содержание|concept=понятие
to come up with|put up with=терпеть|keep up with=поспевать за|catch up with=догонять кого-то
to reduce|produce=производить|induce=вызывать (состояние)|introduce=представлять, вводить
to soothe|smooth=разглаживать|sue=подавать в суд|soak=замачивать
lifelike|lifeless=безжизненный|lifelong=длящийся всю жизнь|likeable=приятный, симпатичный
to pet|feed=кормить|bite=кусать|tease=дразнить
robotic|aerobic=аэробный|romantic=романтический|organic=органический
to respond|correspond=соответствовать|depend=зависеть|suspend=приостанавливать
accessible|excessive=чрезмерный|acceptable=приемлемый|inaccessible=недоступный
technological|theological=богословский|ecological=экологический|psychological=психологический
neat|messy=неряшливый|nasty=противный|needy
a blood vessel|blood type=группа крови|blood test=анализ крови|blood pressure=кровяное давление
a fraction|friction=трение|fracture=перелом|function=функция
a skin graft|skin rash=сыпь|skincare=уход за кожей|skin tone=оттенок кожи
tissue|issue=проблема; выпуск|texture=текстура|bone=кость
to devise|device=это существительное: «устройство»|advise=советовать|revise
to enhance|inherit=наследовать|spoil|enforce
to inhibit|inhabit=населять|exhibit=выставлять (на выставке)|inherit
to tackle|tickle=щекотать|tangle=запутывать (нити)|trickle=сочиться
to transcend|descend=спускаться|transform=преобразовывать|transfer=переводить, перемещать
to utilise|fertilise=удобрять|sterilise=стерилизовать|waste=тратить впустую
a clinical trial|court trial=судебный процесс|trial period=испытательный срок|blood test
to mimic|mix=смешивать|mock=высмеивать|mumble=бормотать
to relay|delay=задерживать|rely=полагаться|replay=воспроизводить повторно
to screen|scream=кричать|scrape=скрести|scare=пугать
reportedly|repeatedly|reluctantly=неохотно|regrettably=к сожалению
subsequently|simultaneously=одновременно|previously|frequently=часто
to crave|carve|crawl=ползать|reject=отвергать
to commit something to memory|put … to use=найти применение|bring … to light=предать огласке|take … to heart=принять близко к сердцу||put something to use=найти чему-то применение|bring something to light=предать что-то огласке|take something to heart=принять что-то близко к сердцу
mere|mature=зрелый|mild=мягкий, слабый|rare=редкий
a point|pint=пинта|plot=сюжет|pound=фунт
to be worth|worthy=достойный|worthless=ничего не стоящий|wealthy=богатый
impairment|improvement|repayment=погашение долга|equipment=оборудование
significant|insignificant=незначительный, неважный|magnificent=великолепный|sufficient
anticipation|participation=участие|appreciation=признательность|hesitation=колебание
to deteriorate|improve=улучшаться|accelerate=ускоряться, разгоняться|determine=определять
to trigger|prevent|cure|tighten=затягивать
to turn out|turn down|turn up=появиться; сделать громче|turn over=перевернуть
an interference|interface=интерфейс|indifference=равнодушие|inference=умозаключение
to touch base|touch wood=постучать по дереву|touch up=подправить|lose touch=потерять связь
a thumbs-up|thumbs-down=палец вниз, неодобрение|thumbnail=миниатюра|warm-up=разминка
to be in awe of|in need of=нуждающийся в|in charge of=ответственный за|ashamed of=стыдящийся чего-то
to get across|get … back=вернуть|put … off=откладывать|give … away
rife|ripe=спелый|rare|rigid=жёсткий
an application|appliance=бытовой прибор|implication=подтекст, последствие|explanation=объяснение
to be on the move|on the mend=идущий на поправку|on the phone=говорящий по телефону|on the fence=колеблющийся в выборе
to come in handy|come in first=прийти первым|come to nothing=закончиться ничем|come undone=развязаться
a character|charter=устав|characteristic=характерная черта|chapter=глава
time-consuming|time-saving=экономящий время|long-lasting=долговечный|mouth-watering=аппетитный
to type|tap=постукивать; нажимать|wipe=вытирать|tape=заклеивать лентой
a connotation|connection=связь|quotation=цитата|contribution=вклад
an inclination|inclusion=включение|imagination=воображение|incarnation=воплощение
to evolve|revolve|involve=вовлекать|dissolve
to fade|fake|feed|flood=затоплять
to overdo|overhear=подслушать|overtake|overlook
a facade|factor=фактор|parade=парад|phase=фаза
to get acquainted|get divorced=развестись|get accustomed=привыкнуть (к чему-то)|get lost=заблудиться
prospective|perspective=точка зрения (существительное)|prosperous=процветающий|previous=предыдущий
like-minded|absent-minded=рассеянный|narrow-minded=с узким кругозором|open-minded=открытый новому
scattered|shattered=разбитый вдребезги|gathered=собранный вместе|scared=испуганный
to expand|expend=тратить (силы, средства)|shrink=сжиматься|explain=объяснять
receptive|deceptive=обманчивый|repetitive|resistant
a technique|technician=техник (человек)|technology=технология|mechanic=механик
to empathise|emphasise=подчёркивать|apologise=извиняться|economise=экономить
focused|distracted=отвлечённый|fixed=закреплённый|forced=вынужденный
nonverbal|verbal|nominal=номинальный|written=письменный
verbal|nonverbal|herbal=травяной|written
to be all ears|all thumbs=неуклюжий|all set=полностью готовый|all alone=совсем один
to beat around the bush|beat the clock=успеть раньше срока|get to the point|hit the road=отправиться в путь
to burst someone's bubble|pull your leg=подшучивать над тобой|boost your ego=потешить твоё самолюбие|earn your trust=заслужить твоё доверие||pull someone's leg|boost someone's ego=потешить чьё-то самолюбие|earn someone's trust=заслужить чьё-то доверие
to get a word in edgewise|get the wrong end of the stick=понять неправильно|get a grip=взять себя в руки|have the last word=оставить за собой последнее слово
to get to the point|beat around the bush|get to the top=добраться до вершины|get out of hand=выйти из-под контроля
to get your wires crossed|got our act together=взялись за ум|kept our fingers crossed=держали кулачки|got our hopes up=понадеялись||get your act together=взяться за ум|keep your fingers crossed=держать кулачки|get your hopes up=питать надежды
like talking to a brick wall|like watching paint dry=невыносимо скучно|like a fish out of water=не в своей тарелке|like two peas in a pod=как две капли воды
to keep someone posted|keep you waiting=заставлю тебя ждать|keep you company=составлю тебе компанию|let you down||keep someone waiting=заставлять кого-то ждать|keep someone company=составить кому-то компанию|let someone down=подвести кого-либо
an agenda|gender=пол|legend=легенда|agency=агентство
to manoeuvre|manufacture=производить (товары)|measure=измерять|abandon=бросать, покидать
to spill over|hand over=передавать|take over=брать управление на себя|start over=начинать заново
to exclude|include|conclude|execute=выполнять; казнить
to maintain|obtain=добывать, получать|contain=содержать в себе|entertain=развлекать
destructive|constructive=конструктивный|instructive=поучительный|distinctive=отличительный
to establish|abolish|embellish=приукрашивать|demolish=сносить (здание)
to enable|disable=отключать; лишать возможности|forbid|enlarge=увеличивать
an interlocutor|interpreter=устный переводчик|intruder=незваный гость|investigator=следователь
inexplicable|inexperienced=неопытный|inexpensive=недорогой|applicable=применимый
a circle|circus=цирк|cycle=цикл|square=квадрат; площадь
to compete|complete=завершать|cooperate|compute=вычислять на компьютере
to nail down|turn down|let down=подвести|water down
to rank|rent=арендовать|thank=благодарить|risk=рисковать
to surpass|suppress=подавлять|surprise=удивлять|surrender=сдаваться в плен
at odds|at ease|at hand=под рукой|at fault
bound|about=вот-вот (сделает)|unlikely|unable=неспособный сделать
certain|uncertain=не уверенный|unlikely|ashamed=стыдящийся
sure|sore|unsure=не уверен|pure=чистый
due|overdue=просроченный|delayed=задержанный|undue=чрезмерный
likely|unlikely|lively=оживлённый|lovely=прекрасный
unlikely|likely|certain|inevitable
values|valves=клапаны|volumes=объёмы; тома|venues=места проведения
to boost|boast=хвастаться|burst=лопаться|reduce
to grasp|gasp=ахнуть|grant=предоставлять|ignore=игнорировать
to pay with a credit card|pay in cash|apply for a credit card=подать заявку на кредитную карту|pay by cheque=заплатить чеком
to pay in cash|pay with a credit card|pay in instalments=платить в рассрочку|pay in advance=платить заранее
to purchase|pursue=преследовать|persuade=уговаривать|sell=продавать
a purchase|purpose=цель|pursuit=погоня|permission=разрешение
a scammer|scanner=сканер|customer=покупатель|sponsor=спонсор
annual|manual|monthly=ежемесячный|casual=повседневный
cumbersome|handsome=красивый|awesome=потрясающий|compact=компактный
inevitable|enviable=завидный|invisible=невидимый|avoidable=тот, которого можно избежать
patchy|catchy=запоминающийся|steady=устойчивый, ровный|itchy=зудящий
vulnerable|valuable=ценный|venerable=почтенный|invincible=непобедимый
GDP|VAT=НДС|CEO=генеральный директор|HR=отдел кадров
an incentive|initiative=инициатива|invention=изобретение|incident=происшествие
internet coverage|internet banking=интернет-банкинг|insurance coverage=страховое покрытие|internet addiction=интернет-зависимость
to bind|blind=ослеплять|bend=сгибать|bite
an athlete|coach=тренер|spectator=зритель|referee=судья
esports|exports=экспорт|sportswear=спортивная одежда|athletics
to balloon|shrink|bloom=цвести|balance=уравновешивать
an obstacle|spectacle=зрелище|advantage|particle=частица
perseverance|preference=предпочтение|persuasion=уговоры|preservation=сохранение
a tournament|ornament=украшение|torment=мучение|treatment=лечение
to kick-start|kick out=выгнать|slow down=замедлять|shut down=закрывать (предприятие)
to reframe|refuse|rename=переименовать|regain
accuracy|accountancy=бухгалтерское дело|literacy=грамотность, умение читать|urgency=срочность
to modify|notify=уведомлять|qualify=получать квалификацию|magnify=увеличивать (под лупой)
to retain|regain|restrain=удерживать силой|detain=задерживать (под стражей)
`;
