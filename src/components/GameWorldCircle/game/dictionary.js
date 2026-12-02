// Словарь для проверки «бонусных» слов в GameWorldCircle.
// Сгенерирован из short-words-data.js проекта (1331 слов)
// + частые короткие слова (397).
// Как расширить: просто допиши слова в COMMON_WORDS через пробел.

export const COMMON_WORDS = (
  'above absolutely access accident accurate across actor add address adorable adult adults advice ' +
  'afternoon again age agent agree agreement air airline alien all almond alone along also although ' +
  'ambitious among and angry animal answer anxiety any apartment apple apply are arm arms art artist ' +
  'asia ask associates ate attaboy attire attractive aunt australia babysit backpack backup bad bag ' +
  'bake bakers bald barbers barrels bat bats beak bear beard beautiful because become bed beer beg ' +
  'begin behind believe belt best bet between bicycle big billion bin birch bird bit bite bitten blew ' +
  'blimp blind blonde blouse blow blown bluff boathouse bob boil book boots boston bought box boy bra ' +
  'bracelet braids brave bread break bright bring britain bro broke broken brought buffet bug build ' +
  'builders buildings bump bun burn bus busy but butter buttons buy call calm can canada candy cap cape ' +
  'capital car castle cat catchy cave celebrate century ceramic chair change chaos chapel charge chase ' +
  'check cheese child children china choose chose chosen church claws clay clean cleaners clever click ' +
  'cloak close clothes clumsy coat code coffee collar colleague cologne come computer confuse cook cool ' +
  'cop cork costumes could coworkers crack creative crew cross crutches cucumber cup curious cut cute ' +
  'cynical dad dance dancers darkness dash day death decide delivery den destiny devoted dice did ' +
  'different digits dimples dinner dirty discount doctor dog don done dot doubt draft drag drank draw ' +
  'dream dress drink drive driver drivers drop drums drunk dug dummy ear early earrings ears earth ' +
  'easygoing eat eaten edible egg eight eighteen eighth eighty elephant eleven eleventh end energetic ' +
  'engineer england english enough erase euro evening ewes exam example experience explain extract eye ' +
  'eyes fabric fabulous face factory faith faithful fall fallen fan fangs farmers fast fat fax fear ' +
  'feather feathers feel feet fell field fifteen fifth fifty fill find fingers finish fire firm first ' +
  'fit five fix flavor flowers fluency flying fog fold follow foolish forget forgive forgot forgotten ' +
  'format forty four fourteen fourth fox freckles free freeze friend friendly friends fry fugitives fun ' +
  'fungus funny fur future galaxy gambling game gap garages gardeners get ghosts girlfriend give ' +
  'glasses gloves gone good gown grandma grandpa grass greedy grow gun had hair haircut hairy half ham ' +
  'hands handsome happen happy hat hate have hazelnut head headphones healthy hear heart heartless ' +
  'heavens heels hello helmet help hen her hey hid hidden hide hip his hit hold holiday home honest ' +
  'honor hood hoodie hookah hooves hop horns horror hospital hot hotel hour hourglass house how hug ' +
  'human hundred hungry hurricane hurt hut ice iconic idea igloo imp improve ink inn insect inside ' +
  'internet ion ire ireland island islands its ivy jab jack jacket jag jam japan jar jaw jay jeans jet ' +
  'jewellery jig jigsaw job jog joker jot joy jug jump jumper jumpers jut keep keg ken key kid kill ' +
  'killers kin kind kiss kit kitchen know lab laces lad lag lap last later law lax lay lazy lea learn ' +
  'leave led leftovers leg leggings legs lei let letters lid lie like lip listen lit live load lob lock ' +
  'log london long look loose lord lose loser lot loud love low loyal lug mad madness magic mail make ' +
  'man manage managed managers map mar mat materials maw max may meemaw meet melbourne memory men met ' +
  'metal mid million mirror miserable mission mix mob mold mom money moon moonshine mop morning mosque ' +
  'moustache mouth move mow mud mug multiply mum muscular music must mustache mysterious nab nag naive ' +
  'name nap neck necklace need nephew net new next nib nice niece night nil nine nineteen nineth ninety ' +
  'nip nobody nod nonchalant nor nose not now nun nut oak oar oat obedient odd odds ode off offer ' +
  'office oft oil okay old one only open opposite opt option orange orb order ore our out outfit ' +
  'outfits outside overall overalls overtake overweight owe owl own pacifier pad paint painters pair ' +
  'pal palace pan panties pants paper paperclip par parents passenger past pasta paste pat patient ' +
  'pause paw paws pay pea peg pen pennywise people pep per percent person pet pew phone phrase picky ' +
  'pie piercing pig pin pine pit place plain plastic play playful please plug plump ply pocket pod ' +
  'point polite ponytail pool pop pot practice present press pretty previous priceless print problem ' +
  'pry psychiatry psychic psycho psychology psychopath psychosis pub puddle pug pumpkins pun pup purse ' +
  'pushy put queen question queue quick quiet radio rag raid rail rain raisin rake ram ran rap rat raw ' +
  'ray read readers really red ref refuse relative reliable remember rename resign rev rewrite rib rice ' +
  'rid rig right rim ring rip rob robbers robe rod roe rot roundabout row rub rubber rude rue rug rum ' +
  'run runners russia rut rye sad sag salt same sandals sang sap sat save saw say scales scan scar ' +
  'scarf scary school scroll sea seat second see seeds seen selfish sell send sentences serious set ' +
  'seven seventeen seventh seventy sew shake shaken sharp she shirt shoes shook shop short shorts ' +
  'should shoulders show shy sick silly sin sing singers sip sir sister sit six sixteen sixth skeletons ' +
  'ski skinny skirt sky skyscraper sleep sleepy slim slippers slow sly small smart smile snap sneakers ' +
  'sob soccer socket socks sod somebody son soon soooooo sop sow soy spa space spaceship speak special ' +
  'spend spiders spit spooky sportsmen spy squirrel staff stake stand start stay steal stew stockings ' +
  'stole stolen stone stop straight strange strength strong stubborn student students study stuff sty ' +
  'style sub substitute subtract sue sugar suit sum sun sung sunglasses sunlight supportive surf swear ' +
  'sweater sweet swim swimmers swimsuit switch tab table tad tag tail take talk tall tan tap tar task ' +
  'tattoo taught tax tea teach teacher teachers teenager teeth telepathy tell temple ten tent tenth ' +
  'test thank that the their they thin thing things think third thirsty thirteen thirteenth thirty ' +
  'though thought thousand three threw thrill through throw thrown thy tic ticket tie tight tights time ' +
  'tin tip tired toe ton tongue tonight too top tot touch tough tow townhouse toy trash travel ' +
  'treehouse tremendous trousers true truth try tub tug tuna tune turn tuxedo twelve twelveth twenty ' +
  'two ugly umbrella uncle under understand underwear unemployed university unkind unlock unlocked ' +
  'unzip update upgrade upsetting urn use usual vacuums vague valueless van vat veil verbs vest vet via ' +
  'vie view villa vincent vodka volume vow wad wag wait waiters walk wallet walnut want war warehouse ' +
  'was waste watch water wax way weak weakness weather web wed wednesday weeeeell week weekend weigh ' +
  'weight well went wet whale what whatever when whenever where wherever which whiskers who whoever ' +
  'whole whose why widow wifi wig wigwam win wings winner wires wit witches with woe wok woman won woo ' +
  'wood words work workers works world worry worst wow write writers written wrong wrote wry www yak ' +
  'yam yap year yes yet yew yin you young your youth zap zero zip zipper zombies zoo zoom ' +
  ''
)

const SET = new Set(COMMON_WORDS.trim().split(/\s+/))

/** Есть ли слово в словаре игры (регистр не важен). */
export function isKnownWord(word) {
  return SET.has(String(word).toLowerCase())
}

/** Расширить словарь словами текущего набора (например, словами миссии). */
export function extendDictionary(words = []) {
  for (const w of words) {
    const s = String(w).toLowerCase().trim()
    if (/^[a-z]{2,}$/.test(s)) SET.add(s)
  }
  return SET
}

export const DICTIONARY_SIZE = SET.size
