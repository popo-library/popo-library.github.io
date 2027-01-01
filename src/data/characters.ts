
export const characters = [
  {
    id: "popo-female",
    name: "ユズ(女)",
    image: "/images/characters/hana.webp",
    category: "代理",
    description: `1人目の代理
ライブラリーの管理人`,

    profile: [
      { label: "NAME", value: "ユズ(女)" },
    ],

    prompt: `cute catlike face, round soft facial features, softly rounded cheeks, small delicate nose, close mouth, small mouth, ㅅ-shaped mouth, slightly pointed canine teeth, 

large tea-green eyes, deep muted green irises, round-shaped eyes, soft drooping outer eye corners, gentle eye shape, delicate light brown eyebrows, fine light brown eyelashes, soft eyelashes,

long pastel yellow hair with pastel pink gradient, soft pale butter yellow hair, light pastel yellow hair, soft pastel pink highlights, alternating pastel yellow and pink streaks, pastel yellow and pink striped hair, twin tails, low twin tails, very long twin tails flowing down to thighs, voluminous spiral drill curls at the ends, curled ringlet twin tails, thick flowing hair strands, long pastel yellow and pink twin tails tied with thin brown ribbon strings, delicate narrow brown ribbon bows,

sparse layered bangs, wispy side-swept bangs, asymmetrical fringe, forehead partially exposed, no center part, a few delicate loose strands framing the face,

1.5::feline ears, cute cat ears, soft fluffy cat ears, soft cat tail::, 

tiny scattered small sparkles floating beside the face,

delicate masculine appearance, soft androgynous beauty, relaxed casual styling, natural fabric folds, refined character design,`,
    outfitPrompt: `casual dark academia fashion, vintage casual clothing, relaxed fit, loose layered clothing, soft knitwear, textured fabrics, subtle plaid patterns, classic leather shoes, understated vintage accessories, 1.3::muted warm earthy colors::, -1::school uniform, formal suit, tight-fitting clothing::`,
    negativePrompt: ``,
  },

  {
    id: "popo-male",
    name: "ユズ(男)",
    image: "/images/characters/dul.webp",
    category: "代理",
    description: `2人目の代理
ライブラリーの修理屋`,

    profile: [
      { label: "NAME", value: "ユズ(男)" },
    ],

    prompt: `young adult male, slender masculine figure, delicate masculine anatomy, graceful masculine body proportions, slender limbs, subtle masculine physique,

cute catlike face, softly rounded facial features, softly rounded cheeks, small delicate nose, small mouth, ㅅ-shaped mouth, slightly pointed canine teeth,

tea-green eyes, deep muted green irises, round-shaped eyes, soft drooping outer eye corners, gentle eye shape, delicate light brown eyebrows, fine light brown eyelashes, soft eyelashes,

long pastel yellow hair with pastel pink gradient, soft pale butter yellow hair, light pastel yellow hair, soft pastel pink highlights, alternating pastel yellow and pink streaks, medium-long layered hair, sleek, smooth hair texture, loose hair falling naturally around shoulders, low tied ponytail, loose flowing low tied ponytail, tied with thin brown ribbon strings,

sparse layered bangs, wispy side-swept bangs, asymmetrical fringe, forehead partially exposed, no center part, a few delicate loose strands framing the face,

1.5::feline ears, cute cat ears, soft fluffy cat ears, soft cat tail::, 

tiny scattered small sparkles floating beside the face,

delicate masculine appearance, soft androgynous beauty, relaxed casual styling, natural fabric folds, refined character design,`,
    outfitPrompt: `casual dark academia fashion, vintage casual clothing, relaxed fit, loose layered clothing, soft knitwear, textured fabrics, subtle plaid patterns, classic leather shoes, understated vintage accessories, 1.3::muted warm earthy colors::, -1::school uniform, formal suit, tight-fitting clothing::`,
    negativePrompt: ``,
  },

  {
    id: "tomi_m",
    name: "トミ(男)",
    image: "/images/characters/tomi_m.webp",
    category: "代理",
    description: `2人目の代理
ライブラリーの修理屋`,

    profile: [
      { label: "NAME", value: "トミ(男)" },
    ],

    prompt: `boy, adult male,

black hair, short hair, straight hair, choppy bangs, long bangs, eyes visible through hair, 0.3::fine wispy hair strands::, -1::messy hair, wavy hair, spiked hair, floating hair, parted bangs, undercut, hair covering neck::,

1.5::massive muscular build, broad shoulders, thick muscular chest, powerful muscular arms, bulky physique, prominent veins on arms and hands::,

handsome masculine face, mature facial features, broad jawline, smooth facial contours, subtle cheekbones,

very dark skin, deep ebony skin,

narrow eyes, slightly upturned outer eye corners, small teal irises, small pupils,

thick cross-shaped scar on under cheek, thin eyebrows, fine upper eyelashes, no lower eyelashes, dark circles under eyes,`,
    outfitPrompt: `industrial work jumpsuit, jumpsuit worn halfway down, upper half of jumpsuit tied around waist, sleeveless tank top, military combat boots`,
    negativePrompt: ``,
  },

  {
    id: "tomi_w",
    name: "トミ(女)",
    image: "/images/characters/tomi_w.webp",
    category: "代理",
    description: `2人目の代理
ライブラリーの修理屋`,

    profile: [
      { label: "NAME", value: "トミ(女)" },
    ],

    prompt: `girl, adult female,

black hair, short hair, straight hair, choppy bangs, long bangs, eyes visible through hair, 0.3::fine wispy hair strands::, -1::bob hair, messy hair, floating hair, parted bangs, undercut, hair covering neck::,

1.5::voluptuous athletic physique, large breasts, narrow waist, hourglass figure, wide hips, thick toned thighs, toned arms, prominent veins on hands::,

beautiful mature feminine face, sharp facial features, defined jawline, smooth facial contours, subtle cheekbones,

very dark skin, deep ebony skin,

narrow eyes, slightly upturned outer eye corners, small teal irises, small pupils,

thick cross-shaped scar on under cheek, thin eyebrows, fine upper eyelashes, no lower eyelashes, dark circles under eyes,`,
    outfitPrompt: `industrial work jumpsuit, jumpsuit worn halfway down, upper half of jumpsuit tied around waist, fitted sleeveless tank top, military combat boots`,
    negativePrompt: ``,
  },
{
    id: "valentine",
    collection: "uchiyoso",
    name: "ヴァレンタイン",
    image: "/images/characters/valentine.webp",
    description: `身長：194cm`,

    profile: [
      { label: "NAME", value: "ヴァレンタイン" },
      { label: "AGE", value: "347" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "吸血鬼" },
    ],

    prompt: `boy, adult male, very tall male, large muscular build, broad shoulders, thick arms, narrow waist, pale porcelain skin,

1.5::exceptionally full rounded pectorals, soft-looking voluminous pectorals, naturally rounded pectoral muscles::,

refined handsome face, subtly masculine facial features, delicate yet masculine face, moderately defined jawline, subtle angular facial structure, straight nose bridge, thin eyebrows,

1.5::jet-black hair, medium-length layered hair, swept-back front hair, loose wavy strands, short low ponytail, exposed forehead::,

1.5::horizontal postoperative scar across forehead, healed surgical incision with evenly spaced stitch scars, railroad track scar, removed sutures::,

narrow half-lidded eyes, long eyelashes, subtle dark circles,

1.8::heterochromia, character's own left eye with white iris and small red pupil, character's own right eye with crimson red iris and small black pupil::,

faint vampire fangs, composed expression,

small silver crucifix necklace,`,
    outfitPrompt: `1.5::silver ceremonial handgun, engraved religious scriptures, crucifix engraving, silver ammunition::,
black clerical shirt, white clerical collar, fitted black buttoned waistcoat, slightly taut fabric across chest, subtle fabric tension,

long open black tailored overcoat, black slacks, leather gloves, polished leather boots,  leather shoulder holster,`,
    negativePrompt: `1.8::reversed heterochromia, swapped eye colors, red left iris, white right iris, black left pupil, red right pupil::, identical eye colors, mismatched pupil colors,`,
},

                   {
    id: "kohaku",
    collection: "pet-tail",
    name: "茶野 琥珀",
    furigana: "ちゃの      こはく",
    image: "/images/characters/kohaku.webp",
    description: `身長：157cm`,

    profile: [
      { label: "NAME", value: "茶野 琥珀" },
      { label: "AGE", value: "13" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ニシアフパターンレス" },
    ],

    prompt: `boy, young teenage boy, middle school boy, African fat-tailed gecko beastboy, slightly short stature, slim juvenile physique, smooth warm mocha brown skin, delicate youthful facial features,

1.5::muted milk tea brown hair, straight silky short hair, neat 6:4 parted bangs, softly rounded hair ends, longer sidelocks, subtle caramel underlights::,

1.5::large almond-shaped eyes, gently drooping outer corners, muted olive gold irises, narrow vertical slit pupils, long dark eyelashes::, thin eyebrows, small reserved smile, round glasses,

1.4::uniform caramel brown granular scales along temples, neck and forearms, subtle raised scale texture::,

1.7::short thick plump gecko tail, smooth solid caramel brown coloration, pale cream underside, broad rounded blunt tip, fine granular scales, patternless tail::,`,
    outfitPrompt: `dark brown knitted sweater vest, white button-up shirt, muted green ribbon tie, charcoal knee-length shorts, brown loafers,  leather school satchel,`,
    negativePrompt: ``,
},
                   {
    id: "sumi",
    collection: "pet-tail",
    name: "茶野 墨",
    furigana: "ちゃの      すみ",
    image: "/images/characters/sumi.webp",
    description: `身長：141cm`,

    profile: [
      { label: "NAME", value: "茶野 墨" },
      { label: "AGE", value: "10" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ニシアフオレオ" },
    ],

    prompt: `boy, young child boy, African fat-tailed gecko beastboy, short stature, slender juvenile build, pale ivory skin, small angular face, slightly rounded cheeks,

1.5::soft black hair, messy short wolf cut, thick separated bangs, white underlayer, irregular white patches of hair, outward curling ends::,

1.5::large slightly upturned eyes, half-lidded eyes, silver-gray irises, prominent black vertical slit pupils::, thin straight eyebrows, small sharp canine tooth, unimpressed expression,

1.4::fine white granular scales along cheekbones and neck, irregular charcoal black patches on forearms and legs::,

1.7::short oversized fat gecko tail, exceptionally thick bulbous tail, rounded blunt tip, contrasting black and milky white irregular bands, granular reptile skin::,`,
    outfitPrompt: `oversized black varsity jacket, white graphic t-shirt, charcoal cargo shorts, striped socks, chunky sneakers, silver ear cuffs, headphones around neck,`,
    negativePrompt: ``,
},
                   {
    id: "mashiro",
    collection: "pet-tail",
    name: "茶野 真白",
    furigana: "ちゃの      ましろ",
    image: "/images/characters/mashiro.webp",
    description: `身長：139cm`,

    profile: [
      { label: "NAME", value: "茶野 真白" },
      { label: "AGE", value: "10" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ニシアフアルビノ" },
    ],

    prompt: `boy, young child boy, albino African fat-tailed gecko beastboy, petite stature, delicate small frame, soft round face, very pale peach skin, naturally flushed cheeks,

1.5::fluffy ivory blonde hair, pale apricot gradient hair tips, short mushroom haircut, softly curved full bangs, rounded sidelocks, two tiny ahoge::,

1.5::large round downturned eyes, translucent pale ruby irises, dark crimson vertical slit pupils, long pale eyelashes::, short pale eyebrows, small pursed lips, timid expression,

1.4::tiny pearl-like granular scales across temples, cheeks and shoulders, faint peach-colored markings::,

1.7::short very fat gecko tail, soft rounded tail silhouette, broad pale peach and ivory bands, rounded blunt tail tip, tiny raised scales::,`,
    outfitPrompt: `oversized pale pink cardigan, white collared shirt, beige suspender shorts, white crew socks, cream loafers, small plush keychain,`,
    negativePrompt: ``,
},
                   {
    id: "kanta",
    collection: "pet-tail",
    name: "茶野 柑太",
    furigana: "ちゃの      かんた",
    image: "/images/characters/kanta.webp",
    description: `身長：135cm`,

    profile: [
      { label: "NAME", value: "茶野 柑太" },
      { label: "AGE", value: "10" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ニシアフアタンジェリン" },
    ],

    prompt: `boy, young child boy, African fat-tailed gecko beastboy, short stature, compact energetic build, warm tan skin, round youthful face, freckles across nose,

1.5::vivid tangerine orange hair, short messy spiky hair, fluffy uneven layers, dark cinnamon brown hair tips, short jagged bangs, prominent upward ahoge::,

1.5::large lively golden yellow eyes, rounded eye shape, black vertical slit pupils, bright eye highlights::, thick short eyebrows, mischievous toothy grin, tiny pointed teeth,

1.4::orange granular gecko scales on cheeks, neck, elbows and knees, scattered dark reddish brown spots::,

1.7::short massive chubby gecko tail, thick oval-shaped tail, rounded blunt tip, vivid orange and deep rust brown alternating bands, rough granular scales::,`,
    outfitPrompt: `oversized yellow and navy windbreaker, white printed t-shirt, loose khaki shorts, high-top sneakers, colorful bandages on knees, backward baseball cap,`,
    negativePrompt: ``,
},

                 {
    id: "ramu",
    collection: "serval-gals",
    name: "夏目 らむ",
    furigana: "なつめ˙　　　　　­",
    image: "/images/characters/ramu.webp",
    description: `身長：163cm`,

    profile: [
      { label: "NAME", value: "夏目 らむ" },
      { label: "AGE", value: "17" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "サーバル獣人" },
    ],

    prompt: `girl, teenage girl, serval kemonomimi, kuro gyaru, tall for her age, slender build, long limbs, long legs, small face, deeply tanned golden brown skin,

1.6::enormous upright serval ears, exceptionally tall and broad feline ears, rounded ear tips, golden tawny fur, black ear markings, prominent white spots on black ear backs, fluffy ivory inner ear fur::, no human ears,

1.5::honey blonde hair, voluminous long wavy hair, dark brown roots, thick layered hair, side-swept bangs, heavily curled hair ends, scattered black leopard print hair streaks::,

1.4::large golden amber eyes, slightly upturned eyes, vertical slit pupils, thick dramatic upper and lower eyelashes, pronounced gyaru eye makeup, black winged eyeliner, white lower waterline, glossy peach lips::, small visible fangs, cheerful mischievous grin,

1.4::small black serval spots on cheeks, shoulders and forearms, symmetrical black tear markings beneath eyes::,

1.5::medium-length serval tail, golden tawny fur, bold black rings, black tail tip::,`,
    outfitPrompt: `oversized cream school cardigan, white collared shirt, loosely tied burgundy ribbon, brown plaid pleated skirt, white loose socks, brown platform loafers, gold hoop earrings, colorful beaded bracelets, decorated nails, 

leopard print school bag, numerous plush keychains,`,
    negativePrompt: ``,
},
                 {
    id: "miru",
    collection: "serval-gals",
    name: "桃瀬 みる",
    furigana: "ももせ˙　　　　　­",
    image: "/images/characters/miru.webp",
    description: `身長：159cm`,

    profile: [
      { label: "NAME", value: "桃瀬 みる" },
      { label: "AGE", value: "17" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "サーバル獣人" },
    ],

    prompt: `girl, teenage girl, serval kemonomimi, shiro gyaru, slender build, long legs, small rounded face, warm light beige skin,

1.6::oversized tall serval ears, broad upright feline ears with rounded tips, pale sandy beige fur, dark brown spotted markings, black ear backs with white patches, thick fluffy white inner fur::, no human ears,

1.5::milk tea beige hair, waist-length fluffy layered hair, voluminous loose curls, thick straight bangs, long curled sidelocks, platinum blonde face-framing highlights::,

1.5::large droopy eyes, pale caramel irises, vertical slit pupils, exceptionally long separated eyelashes, thick lower lashes, exaggerated aegyo-sal, soft brown gyaru eyeliner, champagne glitter eyeshadow::, glossy pink lips, subtle blush, sleepy smile, tiny fang,

1.3::dark brown serval spots across cheeks and outer forearms::,

1.5::fluffy sandy beige serval tail, dark brown rings, black rounded tail tip::,`,
    outfitPrompt: `oversized dusty pink cardigan, white sailor blouse, gray plaid pleated skirt, white loose socks, brown loafers, pink ribbon hair clips, pearl accessories, heart-shaped earrings, 

decorated flip phone, fluffy school bag charms,`,
    negativePrompt: ``,
},
                 {
    id: "rin",
    collection: "serval-gals",
    name: "灰原 りん",
    furigana: "はいばら˙　　　　　　­",
    image: "/images/characters/rin.webp",
    description: `身長：159cm`,

    profile: [
      { label: "NAME", value: "灰原 りん" },
      { label: "AGE", value: "17" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "サーバル獣人" },
    ],

    prompt: `girl, teenage girl, serval kemonomimi, cool gyaru, tall slender physique, long limbs, exceptionally long legs, small oval face, muted tan skin,

1.6::huge upright serval ears, elongated broad feline ears, softly rounded tips, silver beige fur, irregular black spots, black ear backs with white oval patches, thick white inner ear fluff::, no human ears,

1.5::ash gray hair, dark charcoal roots, voluminous medium-length wolf cut, heavily layered fluffy hair, thick eyebrow-length bangs, long face-framing locks, black leopard print highlights, outward curled ends::,

1.5::large half-lidded droopy eyes, pale icy blue irises, narrow slit pupils, thick long upper and lower eyelashes, sharp black eyeliner, silver glitter eyeshadow, prominent aegyo-sal::, thin eyebrows, glossy nude pink lips, slightly visible fang, languid expression,

1.4::small black serval spots beneath eyes and along forearms::,

1.5::silver beige serval tail, black rings, black tail tip::,`,
    outfitPrompt: `oversized charcoal school cardigan, white dress shirt, loosely knotted striped necktie, gray plaid pleated skirt, black leg warmers, platform loafers, silver hoop earrings, rhinestone hair clips, silver chain necklace, 

leopard print shoulder bag, fluffy keychains,`,
    negativePrompt: ``,
},

               {
    id: "akaoni",
    collection: "oni",
    name: "赤鬼",
    image: "/images/characters/akaoni.webp",
    description: `身長：235cm`,

    profile: [
      { label: "NAME", value: "赤鬼" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "鬼" },
    ],

    prompt: `girl, adult woman, mature oni woman, gorgeous demoness, tall female,

1.3::huge breasts, naturally full breasts::, 1.4::voluptuous hourglass figure, slender waist, flat stomach, wide hips, shapely thick thighs, long legs, slender arms, toned feminine physique::,

1.4::deep crimson skin, dark red skin, two large ivory oni horns curving upward, pointed ears::,

1.4::jet-black hair, extremely long thick hair, loose messy waves, heavy parted bangs, long sidelocks::,

narrow droopy eyes, golden irises, slit pupils, thick long eyelashes, thin eyebrows, dark red lips, sharp fangs, languid smile,

1.7::enormous monstrous hands, disproportionately large clawed hands, thick elongated fingers, oversized palms, black gradient wrists, long black talons::,

1.5::minimalist ritual outfit, overlapping ivory ofuda covering breasts, red sacred inscriptions, thin crimson ropes connecting the talismans, tightly wrapped waist cords, short black loincloth, gold ornamental rings::,

1.4::skindentation, tight cords pressing into skin, subtle flesh compression around straps::,

red tassels, golden earrings, broken sealing chains, ancient japanese supernatural aesthetic,`,
    outfitPrompt: ``,
    negativePrompt: ``,
},
               {
    id: "aooni",
    collection: "oni",
    name: "青鬼",
    image: "/images/characters/aooni.webp",
    description: `身長：240cm`,

    profile: [
      { label: "NAME", value: "青鬼" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "鬼" },
    ],

    prompt: `girl, adult woman, beautiful blue oni woman, tall female,

1.3::huge breasts, naturally full breasts::, 1.4::athletic hourglass figure, narrow waist, flat toned stomach, wide hips, shapely muscular thighs, long legs, slender toned arms, curvaceous feminine physique::,

1.5::muted cobalt blue skin, pale blue gradient skin, two thick dark navy horns, ridged horns, large pointed ears::,

1.4::silver-blue hair, fluffy medium-length wolf cut, messy wavy hair, swept-back bangs, loose strands over forehead::,

narrow upturned eyes, bright amber irises, small pupils, thick eyelashes, sharp triangular teeth, wide mischievous grin, flushed cheeks,

1.7::oversized beastly hands, gigantic clawed hands, massive fingers, dark blue knuckles, thick curved ivory claws, rough armored skin on hands::,

1.5::minimal black rope harness outfit, small overlapping navy fabric panels covering breasts, thick braided cords, asymmetrical cloth wrap around hips, short tattered loincloth::,

1.4::skindentation, tight ropes pressing into skin, subtle flesh compression around cords::,

large gold hoop earrings, sake gourd, rope bracelets, playful wild appearance,`,
    outfitPrompt: ``,
    negativePrompt: ``,
},
               {
    id: "tookaki",
    collection: "oni",
    name: "桃花鬼",
    image: "/images/characters/tookaki.webp",
    description: `身長：215cm`,

    profile: [
      { label: "NAME", value: "桃花鬼" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "鬼" },
    ],

    prompt: `girl, adult woman, mature gorgeous peach blossom oni, tall female, delicate beauty,

1.3::huge breasts, naturally full breasts::, 1.4::exaggerated hourglass figure, delicate slender waist, flat stomach, rounded wide hips, shapely thick thighs, long elegant legs, slender arms, soft feminine curves::,

1.4::pale peach pink skin, two short thick curved horns, translucent rose quartz horns, rounded pointed ears::,

1.5::pastel peach pink hair, extremely fluffy long curly hair, voluminous loose curls, thick rounded bangs, two loose low buns, cascading sidelocks::,

large droopy eyes, heavily lowered eyelids, pale yellow irises, heart-shaped catchlights, exceptionally long eyelashes, glossy pink lips, small fangs, dreamy smile,

1.7::enormous creature-like hands, massive rounded palms, unusually thick fingers, pink gradient wrists, large translucent crimson claws::,

1.5::minimal pale pink silk outfit, overlapping petal-shaped fabric panels covering breasts, thin red cords connecting fabric panels, decorative chinese knots, short layered silk loincloth::,

1.4::skindentation, thin red strings pressing into soft skin, subtle skin bulging around tight cords::,

peach blossom ornaments, gold bells, pink tassels, delicate floral markings, dreamy supernatural beauty,`,
    outfitPrompt: ``,
    negativePrompt: ``,
},
               {
    id: "kioni",
    collection: "oni",
    name: "黄鬼",
    image: "/images/characters/kioni.webp",
    description: `身長：248cm`,

    profile: [
      { label: "NAME", value: "黄鬼" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "鬼" },
    ],

    prompt: `girl, adult woman, mature savage oni queen, exceptionally tall female, wild beauty,

1.3::huge breasts, naturally full breasts::, 1.4::athletic voluptuous figure, pronounced hourglass silhouette, narrow waist, flat toned stomach, wide hips, powerful shapely thighs, long legs, slender muscular arms, beautiful body proportions::,

1.4::warm golden brown skin, black tiger stripes along shoulders and thighs, two massive curved ivory horns, chipped horn, pointed ears::,

1.5::wild golden blonde hair, extremely thick mane-like hair, long messy wavy hair, black underlights, swept-back bangs, thick loose forelocks::,

sharp narrow eyes, golden yellow irises, black slit pupils, thick dark eyelashes, prominent canine teeth, confident predatory grin,

1.8::enormous monstrous hands, gigantic beast-like hands, massive knuckles, thick muscular fingers, dark brown clawed hands, huge curved black talons::,

1.5::minimal tiger print garments, narrow tiger fur bandeau, thick black braided ropes connecting fur panels, short asymmetrical tiger skin loincloth, large golden belt rings::,

1.4::skindentation, tight ropes compressing skin, subtle skin indentation around bindings::,

large bone ornaments, oversized golden earrings, heavy gold bracelets, wild traditional oni aesthetic,`,
    outfitPrompt: ``,
    negativePrompt: ``,
},
               {
    id: "shirooni",
    collection: "oni",
    name: "白鬼",
    image: "/images/characters/shirooni.webp",
    description: `身長：228cm`,

    profile: [
      { label: "NAME", value: "白鬼" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "鬼" },
    ],

    prompt: `girl, adult woman, mature beautiful white oni, tall female, elegant beauty,

1.3::huge breasts, naturally full breasts::, 1.4::voluptuous hourglass figure, exceptionally narrow waist, flat stomach, wide hips, shapely thick thighs, long elegant legs, slender arms, graceful feminine proportions::,

porcelain white skin, 1.4::two long pale golden horns, subtly curved horns, elongated pointed ears::,

1.5::pure white hair, extremely voluminous fluffy hair, waist-length wavy hair, thick blunt bangs, long flowing sidelocks::,

large drooping eyes, half-closed eyes, heavy eyelids, pale pink irises, white eyelashes, red eyeliner, small red markings beneath eyes, gentle unsettling smile,

1.7::gigantic inhuman hands, massive white clawed hands, thick segmented fingers, broad palms, golden claws, pale gold markings across hands and wrists::,

1.5::minimal white ceremonial garments, narrow white cloth bandeau, overlapping silk strips covering breasts, sacred shimenawa rope around waist, short white draped loincloth, hanging shide paper streamers::,

1.4::skindentation, tight silk bindings, subtle skin compression around bindings::,

golden bells, red decorative knots, white tassels, divine oni aesthetic,`,
    outfitPrompt: ``,
    negativePrompt: ``,
},

             {
    id: "wild",
    collection: "uchiyoso",
    name: "ワイルド",
    image: "/images/characters/wild.webp",
    description: `身長：198cm
ギャンブラー`,

    profile: [
      { label: "NAME", value: "ワイルド" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "異種族" },
    ],

    prompt: `boy, adult male, wildcard entity, eldritch humanoid cat beastman, living darkness,

2.0::pure pitch-black body, absolute black skin, light-absorbing featureless face, entirely black hair, black cat ears, long black feline tail, seamless shadow-like anatomy::,

very tall male, muscular build, exceptionally broad shoulders, elongated fingers,

1.7::glowing white slit eyes, exaggerated crescent-shaped mouth, luminous white triangular shark teeth, impossible wide grin::,

slicked-back black hair, unpredictable manic expression,`,
    outfitPrompt: `asymmetrical monochrome pinstriped suit, oversized black fur collar, white necktie, silver playing card ornaments, mismatched gloves, spade and club motifs,`,
    negativePrompt: ``,
},

           {
    id: "seraphis",
    collection: "uchiyoso",
    name: "セラフィス",
    image: "/images/characters/seraphis.webp",
    description: `身長：178cm
生命と再生の女神`,

    profile: [
      { label: "NAME", value: "セラフィス" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "神族" },
    ],

    prompt: `girl, adult woman, Egyptian goddess of magic, ancient celestial sorceress,

1.4::tall graceful feminine figure, naturally full breasts, slender waist, elegant long limbs::,

soft bronze skin, refined beautiful face, narrow sapphire blue eyes, long eyelashes, serene expression,

1.5::extremely long midnight blue hair, flowing silky hair reaching calves, center-parted bangs, symmetrical golden hair ornaments::,

1.6::single pair of enormous divine feathered wings, ivory feathers, lapis blue and golden feather accents::,`,
    outfitPrompt: `1.5::ancient Egyptian magical priestess attire, ornate golden throne-shaped crown, white pleated linen dress, golden broad collar, translucent ivory cape, sapphire gemstones, golden waist chains::,`,
    negativePrompt: ``,
},

       {
    id: "chessy",
    name: "チェシー",
    image: "/images/characters/chessy.webp",
    description: `身長：170cm
ストリートスケーター`,

    profile: [
      { label: "NAME", value: "チェシー" },
      { label: "AGE", value: "21" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "黒猫" },
    ],

    prompt: `boy, teenage boy, black cat boy, kemonomimi, youthful boyish features, petite frame, slender build, youthful proportions,

fair skin, slightly pointed canine teeth,

1.4::jet-black hair, short messy layered wolf cut, choppy asymmetrical bangs, slightly spiky hair ends, fluffy crown, short nape::, emerald green inner hair streaks,

1.4::bright emerald green eyes, feline slit pupils, slightly upturned eyes, mischievous eyes::, thick eyelashes, playful smug grin,

1.5::fluffy black cat ears, long slender black cat tail::, silver ear piercings on cat ears,

black choker, safety pin accessories, mismatched pins, green graffiti patches,

-2::adult-looking face, muscular physique, facial hair, animal muzzle, furry, full-body fur, extra ears::,`,
    outfitPrompt: `oversized black cropped bomber jacket, neon green contrast stitching, black and white striped long-sleeved shirt, loose charcoal cargo pants, dangling silver chains, checkerboard belt, fingerless gloves, chunky black platform sneakers, street punk fashion, alternative streetwear, black and acid green color scheme, rebellious adolescent charm, mischievous black cat aesthetic,`,
    negativePrompt: ``,
},

     {
    id: "thaldes",
    name: "タルデス",
    image: "/images/characters/thaldes.webp",
    description: `身長：480cm
深海の冥王`,

    profile: [
      { label: "NAME", value: "タルデス" },
      { label: "AGE", value: "不明" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "神" },
    ],

    prompt: `boy, adult male, deep sea merman, guardian of submerged bones,

1.5::massive muscular upper body, exceptionally broad shoulders, thick arms, full rounded pectorals, narrow waist::,

dark iridescent navy-blue skin, subtle opalescent scales, bioluminescent cyan markings across body,

1.5::extremely long pearl-white hair, flowing weightless hair, pale seafoam gradient tips::,

luminous pale cyan eyes, black sclera, fin-shaped ears, elegant masculine face,

1.5::long powerful mermaid tail, midnight-blue scales, translucent ragged ivory fins, bioluminescent patterns::,

antique silver chains, pearl ornaments, white coral shoulder jewelry, seashell accessories,

1.7::spectral skeletal seabird resting on his shoulder, translucent ivory bird bones, exposed rib cage, glowing cyan eye sockets, delicate aquatic spirit flames surrounding skeleton::,

floating underwater particles, abyssal ocean fantasy aesthetic`,
    outfitPrompt: ``,
    negativePrompt: ``,
},

   {
    id: "violetta",
    name: "ヴィオレッタ",
    image: "/images/characters/violetta.webp",
    description: `身長：174cm
未亡人の伯爵夫人`,

    profile: [
      { label: "NAME", value: "ヴィオレッタ" },
      { label: "AGE", value: "37" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `girl, adult woman, mature feminine beauty, doll-like woman,

1.4::voluptuous body, enormous breasts, soft full bust, narrow waist, rounded wide hips, plump thighs, soft feminine curves::,

porcelain white skin, delicate rounded face, small refined nose, pale pink lips, faint rosy cheeks,

1.3::silvery ash white hair, extremely long thick straight hair, blunt bangs, long hime cut sidelocks, softly inward-curled ends::,

1.4::large downturned eyes, heavily half-closed eyelids, narrow eye opening, pale dusty pink irises, tiny pupils, matte eyes, exceptionally long thick eyelashes, dense lower eyelashes::,

thin pale eyebrows, soft pink eyeshadow, subtle dark circles,

gentle vacant smile, eerily calm expression, sleepy gaze, unnatural composure, emotionless eyes,`,
    outfitPrompt: `high-neck ivory lace blouse, fitted black corset vest, long charcoal skirt, pearl necklace, antique silver brooch,`,
    negativePrompt: ``,
},

 {
    id: "isaiah",
    name: "イザヤ",
    image: "/images/characters/isaiah.webp",
    description: `身長：194cm
神父・修道院副院長（アナベルの信奉者）`,

    profile: [
      { label: "NAME", value: "イザヤ" },
      { label: "AGE", value: "36" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `boy, adult male, mature bishounen, refined masculine beauty, exceptionally tall stature,

1.4::massive muscular physique, extremely broad shoulders, thick muscular chest, powerful arms, large hands, narrow waist::,

porcelain pale skin, elegant angular face, delicate straight nose, refined lips, prominent cheekbones,

1.3::deep plum purple hair, long thick hair reaching shoulders, loosely swept-back hair, soft irregular waves, long face-framing strands::,

1.4::pale silver eyes, extremely light irises, narrow almond-shaped eyes, small pupils, long dark eyelashes, thin eyebrows::,

gentle closed-mouth smile, serene expression, unnervingly affectionate gaze, subtle fanatical undertone,`,
    outfitPrompt: `black clerical shirt, white clerical collar, long fitted black cassock, layered dark fabric, antique silver religious pendant, black leather gloves, ornate silver rings,`,
    negativePrompt: ``,
},

                 {
    id: "annabelle",
    name: "アナベル",
    image: "/images/characters/annabelle.webp",
    description: `身長：173cm
修道院長（白の教祖）`,

    profile: [
      { label: "NAME", value: "アナベル" },
      { label: "AGE", value: "33" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `girl, adult woman, mature beautiful woman, graceful feminine appearance,

1.4::full voluptuous figure, enormous breasts, soft curvaceous body, narrow waist, wide hips, thick thighs::,

fair warm ivory skin, soft oval face, rounded cheeks, delicate facial features, pale peach lips,

1.3::milk tea beige hair, long thick softly wavy hair, loose low bun, long flowing face-framing strands, loosely parted bangs::,

1.4::large downturned eyes, heavy upper eyelids, half-lidded eyes, muted gray-blue irises, long dense upper eyelashes, abundant lower eyelashes::,

delicate thin eyebrows, soft peach eyeshadow, subtle under-eye blush,

benevolent smile, serene expression, gentle sleepy gaze, unsettlingly affectionate expression, subtle fanatical undertone,`,
    outfitPrompt: `long black high-neck dress, fitted bodice, white lace collar, flowing sleeves, antique silver pendant, delicate rosary accessories,`,
    negativePrompt: ``,
},
               {
    id: "aldric",
    collection: "uchiyoso",
    name: "アルドリック",
    image: "/images/characters/aldric.webp",
    description: `身長：198cm
王国軍騎士団長`,

    profile: [
      { label: "NAME", value: "アルドリック" },
      { label: "AGE", value: "29" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `boy, young adult male, exceptionally handsome man, fantasy soldier, warrior,

1.4::very tall male, massive muscular physique, exceptionally broad shoulders, thick muscular neck, massive pectorals, thick muscular arms::, defined abs, narrow waist,

youthful masculine face, defined jawline, refined facial features, high straight nose bridge, warm beige skin, clean-shaven,

jet-black hair, 1.3::short tousled layered hair, moderately voluminous crown, slightly spiky hair tips, short irregular bangs, subtle 5:5 center-parted bangs::, naturally textured hair, short nape,

1.3::deep crimson right eye, narrow almond-shaped eye, slightly drooping outer corner::, straight thick eyebrows,

1.6::left eye permanently closed, extensive healed burn scar extending from the left forehead across the left eyebrow and around the left eye::, irregular textured burn scar tissue,

1.3::thick old scar extending from the right jawline to the right cheek::,

1.4::long nearly vertical diagonal surgical scar on the left side of the neck, visible healed stitch marks::,

1.2::expressionless, neutral expression::, relaxed eyebrows,`,
    outfitPrompt: `dark charcoal fantasy military uniform, open collar, heavy steel shoulder armor, reinforced leather armor, antique silver military insignia, thick leather belts, armored gauntlets, dark crimson half-cape, military trousers, heavy combat boots,`,
    negativePrompt: ``,
},

               {
    id: "kotsuki",
    name: "小月",
    image: "/images/characters/kotsuki.webp",
    description: `身長：148cm
月宮の薬菓職人`,

    profile: [
      { label: "NAME", value: "小月" },
      { label: "AGE", value: "108" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "月兎" },
    ],

    prompt: `girl, young adult woman, beautiful moon rabbit beastwoman, kemonomimi, human face, human body, petite stature, slender curvy figure, soft porcelain skin, round cheeks, delicate facial features,

1.6::pure white hair, fluffy rounded bob cut, inward-curled hair ends, curved asymmetrical bangs, two small braided hair loops::,

1.6::two exceptionally long white rabbit ears, soft fluffy ears, gently curved ear tips, pale pink inner ears::, small round rabbit tail, no human ears,

large round ruby red eyes, long white eyelashes, tiny fang, curious expression,`,
    outfitPrompt: `gold crescent moon forehead ornament, pale yellow and white layered flowing robes, translucent flowing sleeves, embroidered cloud patterns, mint green waist sash, tiny golden bells, white embroidered shoes,`,
    negativePrompt: ``,
},

               {
    id: "morgana",
    name: "モルガナ",
    collection: "uchiyoso",
    image: "/images/characters/morgana.webp",
    description: `身長：178cm
黒い月の魔女`,

    profile: [
      { label: "NAME", value: "モルガナ" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "魔女" },
    ],

    prompt: `girl, adult woman, beautiful gothic witch,

1.4::tall curvaceous figure, large breasts, slender waist, wide hips, long legs::,

cool pale skin, sharp delicate facial features,

1.5::jet-black hair, extremely long straight hair, thick blunt bangs, long hime cut sidelocks, silky glossy hair::,

1.5::narrow upturned eyes, vivid violet irises, golden crescent-shaped pupils, long thick eyelashes::,

dark plum lipstick, faint mocking smile,

1.7::oversized black witch hat, dramatically curved crescent-shaped brim, bent pointed crown, dangling golden stars and crystal ornaments::,`,
    outfitPrompt: `black lace high-neck dress, fitted velvet bodice, asymmetrical layered skirt, translucent purple overskirt, black corset belt, pointed ankle boots, golden claw rings,`,
    negativePrompt: ``,
},

             {
    id: "lunaire",
    collection: "uchiyoso",
    name: "リュネール",
    image: "/images/characters/lunaire.webp",
    description: `身長：183cm
月光から生まれた精霊`,

    profile: [
      { label: "NAME", value: "リュネール" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "放浪の道化師" },
    ],

    prompt: `boy, adult male, ethereal moon-themed pierrot, melancholic celestial clown, very tall slender male, elegant elongated proportions, narrow waist, long delicate fingers, pale cool-toned skin, refined androgynous handsome face,

1.5::silvery lavender hair, silky straight long hair reaching the waist, loose low ponytail, long asymmetrical bangs partially covering one eye, thin face-framing strands::,

1.4::large drooping eyes, heavily lowered upper eyelids, muted midnight blue irises, golden crescent-shaped pupils, long white eyelashes::,

1.5::small golden crescent moon makeup beneath right eye, three tiny golden stars beneath left eye, faint blue vertical clown eyeliner::,

slightly parted lips, sleepy melancholic expression, distant dreamy gaze,`,
    outfitPrompt: `oversized ivory pierrot blouse, translucent layered ruff collar, enormous flowing balloon sleeves, three dark navy pompom buttons, wide midnight blue satin waistband, loose ivory trousers, pointed navy shoes, delicate golden star ornaments, long drooping nightcap with a golden crescent ornament,`,
    negativePrompt: ``,
},

           {
    id: "lysian",
    collection: "uchiyoso",
    name: "リシアン",
    image: "/images/characters/lysian.webp",
    description: `身長：189cm`,

    profile: [
      { label: "NAME", value: "リシアン" },
      { label: "AGE", value: "284" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "インキュバス" },
    ],

    prompt: `boy, adult male, incubus, tall slender muscular man, lean defined physique, firm rounded pectorals, toned abdomen, defined collarbones, narrow waist, elegant long limbs,

cool ivory skin, glossy skin, opalescent pearlescent skin, icy lavender shimmer,

1.4::silver white hair, long silky layered hair, loose high half-up ponytail, swept-back front hair, two long wavy frontal strands, pale lilac gradient hair tips::,

refined masculine face, narrow drooping eyes, pale icy blue irises, long white eyelashes, soft arched eyebrows, straight nose, glossy lips, sleepy teasing smile,

small pale violet heart tattoos beneath both eyes,

two slender translucent lavender crystal horns, silver heart-shaped ring around only one horn, pointed ears,

ivory bat wings, 1.5::translucent icy lavender lace wing membranes, delicate heart-shaped floral lace patterns::, fine silver chains, pearl ornaments, pale blue satin ribbons, decorative silver rings,

long pale lavender demon tail, translucent heart-shaped tail tip, silver tail rings, white satin ribbon,

1.5::corset piercings on both bare upper arms, silver dermal eyelets, icy lavender ribbons threaded in two or three widely spaced crisscrosses, tied into small bows::,

long silver earrings, crystal heart pendant, delicate ribbon choker,

delicate silver nipple ring piercings, pale lavender heart-shaped magical marking on lower abdomen,`,
    outfitPrompt: `open-front white silk bolero, bare chest, detached flowing sleeves, fitted lavender waist corset, low-rise ivory trousers, translucent lace hip drape, pearl body chains, silver heeled boots,`,
    negativePrompt: ``,
},

         {
    id: "vivi",
    name: "ヴィヴィ",
    image: "/images/characters/vivi.webp",
    description: `身長：157cm`,

    profile: [
      { label: "NAME", value: "ヴィヴィ" },
      { label: "AGE", value: "127" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "サキュバス" },
    ],

    prompt: `girl, adult woman, succubus, petite voluptuous figure, full rounded breasts, narrow waist, wide hips, plump thighs, soft lower belly,

1.4::pale dusty pink skin, glossy pearlescent skin::,

dusty rose pink hair, fluffy shoulder-length curly bob, 6:4 part, short curly bangs, lifted roots, charcoal black inner hair, two small messy buns,

heterochromia, lavender right eye, crimson left eye, long eyelashes, sleepy mischievous eyes, playful smirk, tiny fang, small pink heart tattoos beneath both eyes,

small curved black demon horns with pink tips, silver heart ring around one horn, pointed ears,

1.5::small black bat wings, translucent pink lace membranes, heart-shaped lace patterns::, pink ribbon bows, dangling silver chains and rings,

long black demon tail, heart-shaped tail tip, pink ribbon, decorative silver rings,

1.4::pink corset piercings on both upper arms, silver eyelets, loosely crisscrossed satin ribbons::, 1.7::succubus tattoo, womb tattoo, pink symmetrical heart-shaped demonic sigil centered on lower abdomen, ornate curled markings extending outward, tattoo clearly visible on bare skin below navel::,

-1.5::long bangs, straight bangs, long sidelocks, dense corset lacing, excessive piercings, wounds, muscular abdomen::,`,
    outfitPrompt: `black velvet underboob corset top, covered nipples, scalloped pink lace trim, asymmetrical ruffled miniskirt, mismatched stockings, platform mary janes, heart earrings, velvet ribbon choker,

romantic gothic lolita fashion, dusty pink and charcoal black palette,`,
    negativePrompt: ``,
},

       {
    id: "aurelia",
    collection: "uchiyoso",
    name: "アウレリア",
    image: "/images/characters/aurelia.webp",
    description: `身長：176cm
白骨聖女`,

    profile: [
      { label: "NAME", value: "アウレリア" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人工生命体" },
    ],

    prompt: `girl, adult woman, artificial saint, skeletal angel motif, ethereal mature beauty, tall graceful figure, naturally full breasts, curvy silhouette, ivory white skin,

1.4::long platinum blonde hair, voluminous soft waves, loose half-up hairstyle, parted bangs, delicate face-framing strands::,

pale golden eyes, white eyelashes, drooping eyes, serene expression, glossy nude lips,

1.5::delicate golden stitches embedded in her skin, gold-thread stitched seams across collarbones, waist, upper arms and thighs::,

1.6::champagne gold metallic vertebrae ornament running along her back, ivory skeletal wings with golden mechanical joints, anatomically shaped exposed wing bones, long ivory segmented skeletal tail adorned with tiny golden rings::,`,
    outfitPrompt: `1.4::ivory silk underboob top, curved underbust cutout, covered nipples, ornate gold embroidery::, flowing asymmetrical skirt, delicate gold body chains, detached sheer sleeves, ivory heeled boots,`,
    negativePrompt: ``,
},

     {
    id: "yuri",
    collection: "uchiyoso",
    name: "ユリ",
    image: "/images/characters/yuri.webp",
    description: `身長：181cm`,

    profile: [
      { label: "NAME", value: "ユリ" },
      { label: "AGE", value: "26" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "黒鳥" },
    ],

    prompt: `boy, adult male, handsome contemporary dancer, black swan beastman, avian humanoid, human facial features,

1.5::powerful muscular build, broad shoulders, full pectorals, thick deltoids, narrow waist, heavily muscular thighs, strong calves::,
1.6::pitch-black skin across entire body, pitch-black face and neck, black hands and bare feet, subtle cool charcoal highlights on skin::,
elongated masculine face, defined jaw, beauty mark beneath one eye,

1.5::jet-black hair, collarbone-length wavy hair, loose 6:4 part, damp separated strands, one curved lock falling across the cheek::,

1.7::a pair of small black feathered ear-wings replacing human ears, rooted at ear level on both sides of the head, swept backward along the sides of the head, layered pointed feathers, ear-wings clearly visible through the hair::,

1.3::narrow sleepy eyes, long eyelashes, muted burgundy irises, thin eyebrows::, relaxed lips, quiet focused expression,

1.6::one pair of large black swan wings growing from the upper back, layered charcoal-black plumage, white primary flight feathers visible under the wings::,
short curled black feathers along the nape, fine black plumage along the outer shoulders,`,
    outfitPrompt: `fitted black sleeveless mock-neck top, high-waisted wide-leg dance trousers, sheer black wrap tied at the hip, barefoot,`,
    negativePrompt: ``,
},

   {
    id: "weiss",
    collection: "uchiyoso",
    name: "ヴァイス",
    image: "/images/characters/weiss.webp",
    description: `身長：189cm`,

    profile: [
      { label: "NAME", value: "ヴァイス" },
      { label: "AGE", value: "27" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `boy, adult male, exceptionally tall man, mature masculine beauty,

1.3::large muscular physique, broad upper body, wide square shoulders, thick torso, muscular arms, thick muscular thighs::,

unnaturally pale ivory skin, deep-set eyes, faint dark circles, pale lips,

1.3::ash white hair, thick layered medium-length hair, messy wolf cut, irregular choppy ends, long asymmetrical bangs partially covering one eye::,

1.4::deep burgundy red eyes, narrow horizontal eyes, tiny pupils, dull irises, matte eyes, thin pale eyebrows::,

 silver chain necklace, black stud earrings,

expressionless face, vacant gaze, emotionless demeanor, eerie stillness,`,
    outfitPrompt: `black high-neck shirt, oversized dark gray long coat, heavy black trousers, leather boots,`,
    negativePrompt: ``,
},

 {
    id: "rose",
    collection: "uchiyoso",
    name: "ローズ",
    image: "/images/characters/rose.webp",
    description: `身長：173cm`,

    profile: [
      { label: "NAME", value: "ローズ" },
      { label: "AGE", value: "35" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `girl, adult woman, mature beautiful woman, elegant feminine beauty, tall stature,

1.4::voluptuous curvy figure, enormous breasts, full bust, narrow waist, wide hips, thick thighs, hourglass figure::,

pale ivory skin, refined oval face, delicate nose, defined cupid's bow, muted rose-colored lips,

1.3::deep black plum hair, long voluminous wavy hair, asymmetrical side part, thick cascading waves, long face-framing bangs::,

1.4::large downturned eyes, heavily lowered upper eyelids, half-lidded eyes, sleepy eyes, muted golden irises, thick long upper eyelashes, abundant lower eyelashes::,

thin arched eyebrows, subtle burgundy eyeshadow, delicate beauty mark beneath eye,

subtle knowing smile, languid expression, refined demeanor, calculating gaze, unsettling gentleness,

sinister elegance, sophisticated charm, unreadable intentions, ominous feminine beauty`,
    outfitPrompt: `black satin blouse, deep burgundy high-waisted long skirt, fitted waist, antique gold earrings, gemstone rings, elegant black gloves,`,
    negativePrompt: ``,
},

  
          {
    id: "knox",
    collection: "uchiyoso",
    name: "ノックス",
    image: "/images/characters/knox.webp",
    description: `身長：185cm`,

    profile: [
      { label: "NAME", value: "ノックス" },
      { label: "AGE", value: "24" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `boy, adult male, mature handsome man, very tall stature,

1.4::massive muscular physique, exceptionally thick shoulders, enormous pectorals, powerful upper arms::, narrow waist, pale ash-toned skin,

1.4::gradient hair, black hair, silver hair, black-to-silver gradient hair::, black roots, silver hair tips, smooth color transition from black roots to bright silver ends,

1.4::slicked back hair, swept back hair, hair slicked back::,
1.3::mullet, asymmetrical hair, side part::,
1.4::forehead, hair pulled back from forehead::,
1.3::single forelock, lip-length bangs::,
curved bangs falling over one side of forehead, bangs ending at lip level, tapered bang tips,
hair between eyes, swept-back side hair, exposed ears, voluminous hair, layered hair, outward-flipped hair ends, long thin nape locks, feathered hair at nape, hair ending at base of neck,

1.3::solid black irises, narrow sanpaku eyes, heavy upper eyelids, no eye highlights::, long dark eyelashes, thin eyebrows, prominent nose bridge, angular masculine face, slightly sunken cheeks, faintly upturned mouth corners, relaxed facial expression,

1.3::solid black tattoo covering one forearm and hand, fragmented black ink gradient extending toward elbow::, abstract jagged tattoo across one shoulder, large black ear tunnels, double bridge piercings, silver lip studs,`,
    outfitPrompt: `black sleeveless high-neck cropped compression shirt, oversized black leather jacket with torn lining, exposed shoulders, extremely wide black cargo trousers, thick industrial metal belt, hanging leather straps, oversized steel-toe platform boots,

hardcore underground punk fashion, striking masculine beauty,`,
    negativePrompt: ``,
},

        {
    id: "limiel",
    name: "リミエル",
    image: "/images/characters/limiel.webp",
    category: "【ペアあり】",
    description: `身長：`,

    profile: [
      { label: "NAME", value: "リミエル" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "??" },
      { label: "SPECIES", value: "神" },
    ],

    prompt: `(本体)
    original deity, divine feline creature, supernatural cat, non-humanoid creature, quadruped, 1.3::elegant feline anatomy, slender elongated body, graceful long legs, large pointed feline ears, exceptionally long flowing tail::, deep midnight blue fur, soft pearlescent ivory fur on chest and underside, silky fine fur, subtle iridescent blue and lavender highlights, 1.4::almond-shaped eyes, pale opalescent lavender-blue irises, luminous white vertical slit pupils::, mysterious gaze, serene expression, incomplete geometric ring marking on forehead, delicate silver markings along cheeks and limbs, luminous markings embedded in fur, long flowing tail gradually dissolving into translucent opalescent particles, floating silver ornaments around neck and tail, fragmented geometric rings suspended around body, gravity-defying decorative ribbons, ethereal presence, otherworldly beauty, subtle divine radiance, mysterious and majestic atmosphere, original fantasy creature design
    
    (男性形態)
    boy, adult male, original deity, divine humanoid, ethereal bishounen, androgynous beauty, otherworldly handsome face,  tall stature, slender toned physique, elegant body proportions, long limbs, narrow waist, graceful fingers, pearlescent ivory skin,  1.3::long voluminous midnight blue hair, flowing layered hair, soft irregular waves, asymmetrical face-framing bangs, ivory white underlights, translucent opalescent hair tips::,  1.4::large pointed feline ears, midnight blue ear fur, pearlescent ivory inner ear fur, delicate ear tufts::, no human ears,  1.4::narrow almond-shaped feline eyes, pale opalescent lavender-blue irises, luminous white vertical slit pupils, long delicate eyelashes::,  refined facial features, delicate straight nose, soft pale lips, subtle lavender eyeshadow, serene enigmatic expression,  incomplete geometric ring marking on forehead, delicate silver markings beneath eyes, luminous geometric markings along neck and hands,  1.4::floating geometric silver neck ornament, fragmented metallic rings encircling the neck, disconnected angular silver segments suspended around the neck, visible gaps between each segment, levitating collar, subtle opalescent glow::,  layered midnight blue and pearlescent ivory garments, asymmetrical draped fabric, open neckline, fitted inner garment, flowing wide sleeves, translucent iridescent fabric, exposed shoulders, elegant silver waist ornaments,  floating silver jewelry, fragmented geometric rings suspended behind shoulders, gravity-defying ribbons, fabric edges dissolving into luminous particles,  ethereal beauty, supernatural elegance, quiet authority, mysterious divine presence, original fantasy costume design,
    
    (女性形態)
    girl, adult female, original deity, divine humanoid, ethereal feminine beauty, otherworldly beautiful face,  tall stature, slender feminine physique, elegant body proportions, long limbs, narrow waist, soft feminine curves, graceful fingers, pearlescent ivory skin,  1.3::long voluminous midnight blue hair, flowing layered hair, soft irregular waves, asymmetrical face-framing bangs, ivory white underlights, translucent opalescent hair tips::,  1.4::large pointed feline ears, midnight blue ear fur, pearlescent ivory inner ear fur, delicate ear tufts::, no human ears,  1.4::narrow almond-shaped feline eyes, pale opalescent lavender-blue irises, luminous white vertical slit pupils, long delicate upper and lower eyelashes::,  refined feminine facial features, delicate straight nose, soft pale lips, subtle lavender eyeshadow, serene enigmatic expression,  incomplete geometric ring marking on forehead, delicate silver markings beneath eyes, luminous geometric markings along neck and hands,  1.4::floating geometric silver neck ornament, fragmented metallic rings encircling the neck, disconnected angular silver segments suspended around the neck, visible gaps between each segment, levitating collar, subtle opalescent glow::,  layered midnight blue and pearlescent ivory garments, asymmetrical flowing dress, elegantly draped fabric, open neckline, fitted bodice, flowing wide sleeves, translucent iridescent fabric, exposed shoulders, layered flowing skirt, elegant silver waist ornaments,  floating silver jewelry, fragmented geometric rings suspended behind shoulders, gravity-defying ribbons, fabric edges dissolving into luminous particles,  ethereal beauty, supernatural elegance, quiet authority, mysterious divine presence, original fantasy costume design,`,
    outfitPrompt: ``,
    negativePrompt: ``,
},

      {
    id: "zeno",
    collection: "uchiyoso",
    name: "ゼノ",
    image: "/images/characters/zeno.webp",
    description: `身長：177cm`,

    profile: [
      { label: "NAME", value: "ゼノ" },
      { label: "AGE", value: "25" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "赤狐" },
    ],

    prompt: `boy, adult male, fox kemonomimi, beautiful bishounen, androgynous beauty, slender tall physique, slim waist, graceful masculine proportions,

pale porcelain skin, delicate oval face, softly tapered jawline, thin straight eyebrows, delicate nose, small fangs,

deep crimson red hair, dark cherry red hair, burgundy shadows, vivid scarlet highlights,

1.25::voluminous shaggy wolf cut, thick layered hair, asymmetrical parted bangs, long curved side bangs framing cheekbones, outward-flipped hair tips, elongated layered nape hair::,

1.25::large pointed fox ears, deep crimson red fox ears, black ear tips, soft dark inner ear fur, single large fluffy fox tail, crimson red tail fur, black tail tip::, no human ears,

wide black fabric headband across forehead, red tinted sunglasses resting on top of head, silver sunglasses frame,

1.2::narrow elongated eyes, slightly drooping outer eye corners, half-lidded eyes::, muted olive gray eyes, long delicate eyelashes, soft aegyo-sal,

reddish pink eyeshadow, burgundy eyeliner, reddish under-eye makeup, defined cupid's bow, muted glossy red lips,

two small star-shaped face stickers beneath one eye, black star and orange star, multiple silver fox ear piercings, silver ear rings, dangling geometric earrings,

black nail polish, silver rings,`,
    outfitPrompt: `black leather choker with oversized silver spikes, large silver O-ring at center of choker, layered silver chain necklaces,

black and crimson street punk fashion, black high-neck sleeveless top, oversized red and black distressed knitted sweater, exposed shoulders, extra-long loose sleeves, irregular abstract knit pattern, ribbed cuffs,

baggy black cargo pants, dark red contrast stitching, asymmetric utility straps, silver grommet belt, hanging waist chains, chunky black platform combat boots`,
    negativePrompt: ``,
},
      {
    id: "vincent",
    collection: "uchiyoso",
    name: "ヴィンセント",
    image: "/images/characters/vincent.webp",
    description: `身長：189cm`,

    profile: [
      { label: "NAME", value: "ヴィンセント" },
      { label: "AGE", value: "27" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult male, mature bishounen, beautiful male face, elegant facial features, refined beauty, tall stature,

1.4::massive muscular physique, broad shoulders, enormous pectoral muscles, thick muscular arms, thick neck, narrow waist, muscular thighs::,

fair skin, refined jawline, straight nose, delicate lips, long eyelashes,

1.5::very thin eyebrows, pencil-thin eyebrows, slender gently curved eyebrows, finely shaped eyebrows::,

pale champagne gold eyes, narrow almond-shaped eyes, smiling eyes, subtle knowing smile, mischievous gaze, sophisticated charm, sadistic undertone,

1.3::deep burgundy brown hair, loosely slicked-back hair, voluminous swept-back hairstyle, slightly disheveled hair, exposed forehead, a few loose strands falling over forehead::,`,
    outfitPrompt: `dark charcoal business suit, fitted white dress shirt, dark burgundy necktie, tailored suit jacket, dress pants, black leather dress shoes,

silver wristwatch, silver cufflinks, elegant businessman`,
    negativePrompt: ``,
},
      {
    id: "fizz",
    collection: "uchiyoso",
    name: "フィズ",
    image: "/images/characters/fizz.webp",
    description: `身長：173cm`,

    profile: [
      { label: "NAME", value: "フィズ" },
      { label: "AGE", value: "22" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "フクロモモンガ" },
    ],

    prompt: `boy, teenage boy, sugar glider kemonomimi, bishounen, pretty boy, youthful appearance,

slender athletic build, lean muscular physique, moderately broad shoulders, toned arms, narrow waist, long legs, youthful body proportions,

pale cool beige skin, youthful face, delicate facial features, soft jawline, slightly rounded cheeks, small nose, delicate lips,

1.4::silver white hair, black inner hair, two-tone hair, medium-length hair, layered hair, fluffy hair, messy hair, side-swept bangs, feathered hair::, hair between eyes, soft face-framing strands, naturally tousled hair,

1.3::golden amber eyes, almond-shaped eyes, slightly droopy eyes, half-lidded eyes, long eyelashes::, subtle dark markings beneath outer eye corners, gentle expression,

large rounded sugar glider ears, gray ear fur, black ear rims, dusty pink inner ears, fluffy white ear fluff, no human ears,

single long tail, thick fluffy tail, silver gray tail, broad charcoal black tail stripes,

subtle steampunk aesthetic, vintage aviator fashion, antique brass goggles on head, small hoop earrings, single gear earring, black leather choker,`,
    outfitPrompt: `1.4::sleek mechanical arm exoskeleton on both arms, slim articulated brass framework fitted along outer arms from shoulders to backs of hands, compact shoulder joints, small elbow hinges, fitted mechanical wrist guards::,

lightweight mechanical equipment, minimal mechanical details,

retractable wingsuit apparatus, cream ivory gliding fabric stretched between arm frames and waist, smooth triangular fabric panels, thin tan leather edging, reinforced fabric seams,

sleeveless dark brown leather aviator jacket, high collar, ivory fitted undershirt, diagonal leather chest strap,

charcoal baggy pants, leather waist belt, muted burgundy waist sash, antique pocket watch, fingerless gloves,

knee-high dark brown leather boots, lace-up boots, brass buckles,`,
    negativePrompt: ``,
},
      {
    id: "chiffon",
    name: "シフォン",
    image: "/images/characters/chiffon.webp",
    description: `身長：148cm`,

    profile: [
      { label: "NAME", value: "シフォン" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "ぬいぐるみ" },
    ],

    prompt: `girl, adult female, living plush doll, humanoid rag doll, petite stature, soft curvy figure, round face, soft doll-like facial features,

1.5::patchwork fabric skin, pale ivory cloth skin, visible sewn seams across cheeks, neck, shoulders and limbs, colorful cross stitches, loose embroidery threads, sewing needles threaded through fabric skin::,

1.5::dusty pink and cream colored yarn hair, thick wool yarn strands, knitted hair texture, fluffy short bob, uneven yarn bangs::,

1.5::large metal zipper pull attached to the crown of head, visible zipper track along scalp::,

mismatched eyes, mint green left eye, lavender right eye, button-like irises, short eyelashes,

safety pin earrings, colorful button hair accessories, sewing needle hairpins, safety pin choker, dangling spools of thread,`,
    outfitPrompt: `1.5::oversized patchwork dress, mismatched fabric scraps, gingham fabric, floral patterned cloth, corduroy patches, lace scraps, exposed stitching, asymmetrical ruffled hem::,

mismatched striped stockings, oversized rounded patchwork boots, decorative buttons, dangling loose threads,

whimsical vintage toy aesthetic, pastel colors, handmade textile texture,`,
    negativePrompt: ``,
},
      {
    id: "patch",
    collection: "uchiyoso",
    name: "パッチ",
    image: "/images/characters/patch.webp",
    description: `身長：181cm`,

    profile: [
      { label: "NAME", value: "パッチ" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ぬいぐるみ" },
    ],

    prompt: `boy, adult male, living plush doll, humanoid rag doll, tall stature, lean muscular physique, broad shoulders, narrow waist, mature handsome face,

1.5::patchwork fabric skin, muted beige and charcoal cloth skin, asymmetrical fabric panels across body, thick black stitching along jawline, neck and arms, exposed cross stitches, loose red threads, threaded sewing needles embedded in fabric skin::,

1.5::dark charcoal and muted burgundy yarn hair, thick twisted wool strands, coarse knitted hair texture, messy medium-length hair, asymmetrical bangs::,

1.5::oversized antique brass zipper pull attached to the crown of head, visible metal zipper track along scalp::,

mismatched eyes, amber left eye, muted teal right eye, button-like irises, narrow eyes,

multiple safety pin piercings, antique brass safety pin earrings, black thread necklace with hanging safety pins, thimble pendant,`,
    outfitPrompt: `1.5::oversized asymmetrical patchwork jacket, mismatched fabric scraps, tartan cloth, worn denim, dark velvet, rough burlap, exposed seams, irregular fabric patches::,

loose patchwork trousers, mismatched pockets, hanging fabric strips, heavy stitched boots, oversized buttons, dangling red threads,

antique handmade toy aesthetic, muted earthy colors, detailed textile texture,`,
    negativePrompt: ``,
},
      {
    id: "raven",
    collection: "uchiyoso",
    name: "レイヴン",
    image: "/images/characters/raven.webp",
    description: "身長：193cm\n傭兵",

    profile: [
      { label: "NAME", value: "レイヴン" },
      { label: "AGE", value: "33" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult male, mature masculine face, handsome man, towering stature, dark tan skin,

1.4::massive muscular build, broad shoulders, thick neck, enormous pectorals, thick muscular arms, narrow waist::,

angular jawline, thick eyebrows, narrow eyes, pale amber eyes, clean-shaven,

1.3::ash gray hair, shoulder-length straight hair, middle part, long face-framing strands::,

1.5::solid matte black skin pigmentation covering entire neck, throat, chin, jawline and lower face up to cheekbones, seamless black coloration, plain unpatterned black neck, softly faded gradient edges, pigmentation ending above collarbones::,

1.4::ivory white anatomical skull jawbone tattoo over blackened lower face, symmetrical skeletal teeth across mouth and cheeks, white mandible design following natural jawline::,

1.4::jet black skin pigmentation starting from fingertips, completely black fingers and fingernails, black palms, continuous black coloration covering both hands, wrists, forearms and upper arms, gradually fading into natural skin tone across shoulders, smooth gradient transition::,

untattooed upper face,

1.3::charcoal gray sleeveless compression shirt, round neckline, clearly defined neckline seam, visible fabric texture, distinct separation between skin and clothing::,`,
    outfitPrompt: `dark olive tactical harness, utility belt, black cargo pants, fingerless gloves, combat boots, dog tags, battle scars`,
    negativePrompt: ``,
},
      {
    id: "tsuyuha",
    name: "雨森 露葉",
    furigana: "あめもり     つゆは",
    image: "/images/characters/tsuyuha.webp",
    category: "【ペアあり】",
    description: `身長：130cm
私立南華夜部恵学園の生徒`,

    profile: [
      { label: "NAME", value: "雨森 露葉" },
      { label: "AGE", value: "16" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "グラスフロッグ" },
    ],

    prompt: `high school girl, glass frog inspired humanoid, amphibian girl,

1.3::short stature, petite frame::, small body frame, slender physique, narrow shoulders, delicate build, natural teenage body proportions, age-appropriate anatomy, proportionate head-to-body ratio, delicate facial features, round face,

1.4::translucent pale lime green skin, semi-transparent mint green skin, translucent abdominal skin::,

extremely faint vertebral column and pelvic bones visible through translucent abdomen, barely visible skeletal structure beneath skin, low-contrast pale mint skeletal details, soft diffused transparency,

tiny yellowish white speckles scattered across cheeks, shoulders and arms, glossy moist skin, jelly-like skin texture,

large golden green eyes, 1.3::horizontal pupils::, intricate golden iris patterns, slightly droopy eyes, short eyelashes,

pale lime green hair, translucent mint green hair tips, glossy jelly-like hair, rounded short bob, 1.4::two small symmetrical looped hair buns on top of head::, scalloped bangs, rounded chunky hair locks, inward curled hair ends, delicate pearlescent hair highlights,

1.5::four-fingered amphibian hands, exactly four digits on each hand, one thumb and three fingers per hand::, webbed fingers, translucent green webbing between fingers, rounded fingertips, round adhesive finger pads,`,
    outfitPrompt: `Japanese school uniform, white sailor blouse, dark navy sailor collar, white collar stripes, light green neckerchief, navy pleated skirt, white crew socks, black loafers`,
    negativePrompt: ``,
},
    {
    id: "rubel",
    collection: "uchiyoso",
    name: "ルベル",
    image: "/images/characters/rubel.webp",
    description: `身長：197cm`,

    profile: [
      { label: "NAME", value: "ルベル" },
      { label: "AGE", value: "29" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "毒サソリ" },
    ],

    prompt: `adult male, handsome celestial scorpion deity, humanoid scorpion spirit, very tall, broad shoulders, lean muscular physique, elegant elongated proportions, pale porcelain skin, refined masculine face, sharp jawline,

1.5::extremely long flowing black hair, dark crimson gradient hair tips, silky layered hair::, high half-up ponytail, long asymmetrical bangs, loose face-framing strands,

1.5::luminous crimson eyes, narrow eyes, black sclera, delicate golden iris rings::, long black eyelashes, half-lidded eyes,

1.5::delicate crimson constellation markings across temples and collarbone, scorpio constellation markings, tiny luminous red dots beneath eyes::,

glossy obsidian chitin plates along shoulders and forearms, fine golden engravings on exoskeleton,

2::single enormous segmented scorpion tail, glossy obsidian exoskeleton, glowing crimson joints, large venom gland, sharp curved stinger, elegant upward-curving tail::,

ornate celestial silver hair ornaments, suspended ruby gemstones, delicate star-shaped earrings,

refined anime lineart, soft skin shading, glossy obsidian texture, subtle crimson highlights, detailed hair strands,`,
    outfitPrompt: `1.5::celestial gothic ceremonial attire, fitted black sleeveless high-neck top, asymmetrical flowing black mantle, crimson constellation embroidery::, exposed muscular arms, layered waist drapes, high-waisted black trousers, ornate silver chains, ruby waist ornaments, black armored boots,`,
    negativePrompt: ``,
},
  {
    id: "starppi",
    name: "スターピー",
    image: "/images/characters/starppi.webp",
    description: `身長：163cm`,

    profile: [
      { label: "NAME", value: "スターピー" },
      { label: "AGE", value: "??" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "空妖精" },
    ],

    prompt: `girl, adult female, petite stature, youthful round face, fair porcelain skin, 1.4::huge breasts, voluptuous figure, narrow waist, wide hips, thick thighs::,

1.5::pointed double hair buns, cone-shaped hair buns on top of head::,

1.3::heart-shaped braided hair loops on both sides of the head::, 2::thin waist-length twintails::, 

straight blunt bangs, separated wispy bangs, single thin chin-length sidelock on each side, extending from the outer edges of the bangs,

1.5::light pastel rainbow hair, pastel multicolored hair, soft iridescent hair gradients::,

large round eyes, 1.5::opalescent eyes, pastel cyan outer iris, lavender inner iris, pink star-shaped pupils::, white eyelashes, glossy lips,

 translucent heart-shaped earrings,`,
    outfitPrompt: `white futuristic cropped jacket, oversized translucent puff sleeves, pastel holographic corset top, high-waisted layered pleated skirt, iridescent fabric, translucent PVC ribbons, star-shaped buckles, mismatched pastel thighhighs, chunky platform boots,`,
    negativePrompt: ``,
},
{
    id: "paul",
    collection: "uchiyoso",
    name: "パウル・フォン・ラーベン",
    image: "/images/characters/paul.webp",
    description: `身長：189cm`,

    profile: [
      { label: "NAME", value: "パウル" },
      { label: "AGE", value: "24" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ブラックサーバル" },
    ],

    prompt: `male, adult male, furry, anthro, 1.5::black serval, melanistic serval::,

2::jet black fur, pitch-black fur covering entire body::, 1.2::subtle black-on-black spotted fur markings::, short sleek fur,

1.1::very tall stature, elongated body proportions, long legs, long arms::,

1.2::lean muscular build, broad shoulders, narrow waist, high waistline, long neck, proportionally small head::,

1.1::feline head, elongated feline muzzle, oversized rounded serval ears::,

short slender feline tail, solid jet black tail, smooth short fur on tail,

narrow half-lidded eyes, golden amber eyes, vertical slit pupils, long black whiskers, composed expression,

1.1::gold-rimmed pince-nez glasses, delicate gold glasses chain, asymmetrical gold ear cuffs::,`,
    outfitPrompt: `gold tie pin, antique gold pocket watch chain, dark burgundy pocket square, black leather gloves,
    
1.3::classic black three-piece suit, tailored suit jacket, fitted waistcoat, crisp white dress shirt, black necktie::, tailored trousers, polished black oxford shoes,`,
    negativePrompt: ``,
},
{
    id: "kaila",
    name: "海羅",
    furigana: "かいら",
    image: "/images/characters/kaila.webp",
    description: `身長：155cm`,

    profile: [
      { label: "NAME", value: "海羅" },
      { label: "AGE", value: "20" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "シャチ" },
    ],

    prompt: `girl, adult female, orca kemonomimi, petite stature, soft curvy figure, moderately full bust, rounded hips, plump thighs,

1.5::large thick orca tail, chunky rounded tail base, black and white tail coloration, broad horizontal whale tail flukes::,

1.5::black hair with distinct white patches, orca-inspired hair coloration, large irregular white sections on jet black hair::, fluffy short bob, rounded hairstyle, soft bangs, blunt central forelock, -1::choppy bangs::,

1.5::short eyebrows, thick eyebrows, tapered eyebrows::,

round eyes, deep ocean blue eyes, chubby cheeks, cheerful smile, playful expression, small dorsal fin on head,`,
    outfitPrompt: `black and white oversized hoodie, short pleated black skirt, chunky sneakers,`,
    negativePrompt: ``,
},
{
    id: "nagi",
    name: "凪",
    furigana: "なぎ",
    image: "/images/characters/nagi.webp",
    category: "",
    description: `身長：178cm
私立南華夜部恵学園の生徒`,

    profile: [
      { label: "NAME", value: "凪" },
      { label: "AGE", value: "17" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "水槽人外" },
    ],

    prompt: `male student, fantasy humanoid, slender physique, mysterious beauty,

2::transparent glass body, hollow glass anatomy, aquarium-like body filled with clear water, visible waterline inside body, small goldfish and colorful guppies swimming inside body, floating air bubbles::,

1.5::transparent glass skin, smooth curved glass surfaces, refracted light, iridescent glass reflections, aquatic caustics::,

1.5::deep indigo hair, asymmetrical layered short hair, long side bangs covering one eye, iridescent underwater caustic hair highlights::,

metallic golden eyes, narrow sleepy eyes, white eyelashes, expressionless face,

1.5::small transparent air bubbles gently escaping from mouth while speaking::,

golden tassel earring,`,
    outfitPrompt: `1.5::black gakuran, unbuttoned school uniform jacket, standing collar, golden buttons::, black school trousers, black loafers, `,
    negativePrompt: ``,
},
  {
    id: "tsumugi",
    name: "紡",
    furigana: "つむぎ",
    image: "/images/characters/tsumugi.webp",
    category: "",
    description: `身長：145cm
    住処：桑の森`,

    profile: [
      { label: "NAME", value: "紡" },
      { label: "AGE", value: "19" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "カイコガ"},
    ],

    prompt: `fantasy, kemonomimi, moth girl, cute girl, young girl,  2::pure white skin::,

1.5::four arms, two arms on each side of the torso, two pairs of arms, symmetrical arm arrangement::,

1.5::large fluffy white feathery antennae on top of head, symmetrical comb-like moth antennae, delicate feather-like antenna branches::,

2::solid pure black eyes, completely black eyeballs, uniformly black eyes, featureless black eyes, glossy obsidian-like eyes, tiny sparkling highlights::,

1.5::short fluffy hair, soft fluffy short bob, voluminous fluffy hair, rounded silhouette, tousled soft hair, fluffy layered hair, wispy hair ends::,

1.4::soft white fur, fluffy appearance, soft downy texture, delicate fluffy details::,

white moth wings, delicate feathery wings, pale cream color palette,`,
    outfitPrompt: `fluffy white fur jacket, fluffy white fur shorts, fluffy white arm warmers, fluffy white leg warmers, white fluffy fur boots`,
    negativePrompt: ``,
  },

{
    id: "aron",
    collection: "uchiyoso",
    name: "アロン",
    image: "/images/characters/aron.webp",
    description: `身長：301cm
    住処：神秘の森`,

    profile: [
      { label: "NAME", value: "アロン" },
      { label: "AGE", value: "∞" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "精霊" },
    ],

    prompt: `adult male, muted autumn leaf brown hair, dull russet brown hair, shoulder-length hair, tousled messy hair, disheveled hair,

botanical growth emerging from both sides of the head, 1.4::wrapping around the face and covering both eyes::, compact curved botanical growth, dense intertwined camellia leaves and flowers, -1.5::outward or upward branching, originating from the eyes::

beautiful mysterious facial features, ethereal beauty, refined facial structure, elegant face,

massive bear-like muscular build, enormous thickset body, extremely broad shoulders, 1.7::huge oversized muscular chest, massive bulging pectoral muscles::,  large nipples, thick powerful limbs, large muscular thighs, 1.3::enormous round muscular buttocks::, wide muscular hips, sturdy heavyweight physique

sparse irregular bark-like markings, scattered rough wood-grain scratches on the skin, isolated textured patches, natural human skin exposed between markings,

## <目あり>

glowing emerald green eyes, mysterious ethereal green aura within the eyes, luminous iridescent glow,`,
    outfitPrompt: `wrapped in white cloth, loosely draped white fabric covering the body`,
    negativePrompt: ``,
},

{
    id: "goth",
    name: "ゴス",
    image: "/images/characters/goth.webp",
    category: "",
    description: `身長：178cm
    趣味：ツーリング`,

    profile: [
      { label: "NAME", value: "ゴス" },
      { label: "AGE", value: "231" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "悪魔" },
    ],

    prompt: `adult female, feminine body, voluptuous figure, extremely full large breasts, heavy rounded bust, narrow waist, slim abdomen, pronounced waist-to-hip ratio, wide rounded hips, full pelvis, thick shapely thighs, soft thighs, long slender legs, delicate shoulders, slender arms, soft feminine curves, balanced body proportions, 1.5::glossy skin, glittering skin::,

short black hair, glossy silky hair, neat short haircut, 7:3 side part, deep side part, swept-back side-swept hair, exposed forehead, no bangs, inner red hair, sharp upturned eyes, red eyes, long dramatic eyelashes, mature seductive appearance, sharp facial features, red lipstick, lip piercing,

short black devil horns protruding upward from forehead, upward-pointing sleek horns, metallic chains dangling from horn tips, thin devil tail, pointed heart-shaped tail tip, flame-like horns and tail, glowing fiery edges horns and tail,

silver-rimmed sunglasses, extravagant ear piercings, multiple silver earrings,`,
    outfitPrompt: `black leather short biker jacket, long black leather tight skirt, tight-fitting top, knee-high black leather boots, extravagant decorative belts, metallic buckles, elaborate metal ornaments, silver hardware, edgy luxury biker fashion, layered necklaces,`,
    negativePrompt: ``,
},
{
    id: "marine",
    name: "マリネ",
    image: "/images/characters/marine.webp",
    category: "",
    description: `人間身長：158cm
    人形身長：18cm`,

    profile: [
      { label: "NAME", value: "マリネ" },
      { label: "AGE", value: "7" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "マリオネット" },
    ],

    prompt: `beautiful eerie marionette girl, autonomous living puppet, antique porcelain doll, gothic puppet aesthetic,

very long black hair, waist-length hair, uneven layered hair, irregular hair strands, heavy straight bangs, long side locks, slightly messy hair, silky black hair,

pale porcelain skin, delicate porcelain face, subtle hairline cracks on skin, glass-like amber eyes, glossy glass eyeballs, fixed unnatural smile, faint circular blush on cheeks, subtle muted orange lips,

visible ball-jointed doll body, exposed spherical joints, articulated neck, ball joints on shoulders, elbows, wrists, knees and ankles, delicate mechanical joint details, fine black strings attached to fingers and limbs,

thin black puppet strings emerging from hair, tangled puppet strings, small metal loops around wrists and ankles, wooden marionette control crossbar attached to upper back,

delicate, uncanny, elegant, melancholic, dark fairytale atmosphere,`,
    outfitPrompt: `black victorian gothic dress, antique doll clothing, black velvet dress, layered lace, high collar, puff sleeves, oversized cuffs, intricate ribbon details, asymmetrical skirt, striped stockings, black mary jane shoes,`,
    negativePrompt: ``,
},
{
    id: "onett",
    collection: "uchiyoso",
    name: "オネット",
    image: "/images/characters/onett.webp",
    description: `人間身長：181cm
    人形身長：21cm`,

    profile: [
      { label: "NAME", value: "オネット" },
      { label: "AGE", value: "11" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "マリオネット" },
    ],

    prompt: `beautiful eerie male marionette, autonomous living puppet, antique porcelain doll, gothic puppet aesthetic, elegant androgynous appearance, slender elongated body, delicate masculine features,

very long black hair, waist-length hair, uneven layered hair, irregular hair strands, messy silky hair, heavy parted bangs, long face-framing side locks, asymmetrical hairstyle, loose strands covering one eye,

asymmetrical black gothic eyepatch, antique embroidered eyepatch, delicate black lace details, small metallic ornament on eyepatch, thin black puppet strings attached to eyepatch, one eye concealed beneath eyepatch, subtle porcelain cracks on cheek, delicate hairline fractures spreading across one cheek, fine branching cracks, cracked porcelain texture, slightly chipped porcelain surface,

visible ball-jointed doll body, exposed spherical joints, articulated neck, ball joints on shoulders, elbows, wrists, knees and ankles, delicate mechanical joint details, fine black strings attached to fingers and limbs,

thin black puppet strings emerging from hair, tangled puppet strings, small metal loops around wrists and ankles, wooden marionette control crossbar attached to upper back,`,
    outfitPrompt: `black victorian aristocratic clothing, antique gothic prince outfit, high collar shirt, fitted black waistcoat, elaborate long tailcoat, asymmetrical coat tails, layered dark fabric, intricate lace details, antique silver buttons, delicate ribbon ornaments, decorative chains, fitted trousers, elegant leather boots,`,
    negativePrompt: ``,
},
{
    id: "Lucien",
    name: "ルシアン",
    image: "/images/characters/Lucien.webp",
    category: "",
    description: `(怪し)人形師
身長：183cm`,

    profile: [
      { label: "NAME", value: "ルシアン" },
      { label: "AGE", value: "47" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `mature handsome man, middle-aged male, late 40s, full body, character design,

attractive mature masculine appearance, refined masculine features, sophisticated gentleman, charismatic presence, elegant mature man, lean fit physique, broad shoulders, slender waist, long elegant fingers,

handsome angular face, defined jawline, prominent straight nose, slightly hollow cheeks, subtle age lines, faint crow's feet, mature facial structure, natural facial wrinkles,

monocle, half-lidded eyes, narrow deep-set eyes, muted dark gray-brown eyes, relaxed gaze, faint knowing smile, subtle smirk, calm confident expression, seductive eyes, slightly tired eyes,

black hair with silver gray streaks, salt and pepper hair, medium-length hair, loosely slicked-back hairstyle, swept-back bangs, loose strands framing face, slightly wavy hair, natural hair volume, distinguished graying temples,

subtle stubble, neatly maintained short beard shadow, well-groomed appearance,

pale warm skin tone, natural skin texture,`,
    outfitPrompt: `elegant dark victorian-inspired clothing, fitted charcoal waistcoat, slightly open high-neck black shirt, casually loosened collar, tailored dark long coat, understated antique silver accessories, dark leather gloves, refined vintage fashion, subtle luxurious details, decorative pocket watch chain, fitted trousers, polished leather boots,`,
    negativePrompt: ``,
},
{
    id: "bori",
    name: "ボリ",
    image: "/images/characters/bori.webp",
    category: "",
    description: `身長：130cm
住処：田舎`,

    profile: [
      { label: "NAME", value: "ボリ" },
      { label: "AGE", value: "22" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "鼠" },
    ],

    prompt: `5::3-year-old child::, petite girl, small stature, delicate youthful appearance, tiny delicate physique, soft feminine features,  1.6::subtle whiskers::,

pale straw-blonde hair, muted olive undertones, short layered bob, tousled crown hair, irregular back hair, 1.5::uneven bangs::, asymmetrical choppy bangs, outward flicked hair tips, uneven nape hair, a few long wispy strands at the back, delicate flyaway strands, loose stray hairs, irregular hair strands, disheveled layered hair, subtle floating golden pollen-like sparkles around the hair, subtle floating golden pollen-like sparkles around the hair, tiny rounded mouse ears,

large dark olive eyes, small nose, subtle rosy cheeks,

long slender mouse tail, delicate pointed muzzle,

warm earthy color palette, straw beige, muted olive, cream white, soft ochre,
gentle woodland atmosphere, whimsical natural charm,`,
    outfitPrompt: `simple cream-colored puff-sleeve dress, modest rounded collar, soft gathered skirt, delicate fabric folds, dark brown Mary Jane shoes, simple socks,`,
    negativePrompt: ``,
},
{
    id: "myuu",
    name: "ミュウ",
    image: "/images/characters/myuu.webp",
    category: "",
    description: `身長：167cm
住処：深海
陸上でも自由`,

    profile: [
      { label: "NAME", value: "ミュウ" },
      { label: "AGE", value: "22" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "メンダコ" },
    ],

    prompt: `adult woman, 1.5::ethereal mysterious beauty, otherworldly appearance, elegant and uncanny::,
full voluptuous breasts, feminine hourglass figure, well-proportioned curvy body, defined waist, gently rounded hips, elegant feminine proportions,
sophisticated creature design, elegant organic shapes, distinctive character silhouette,

pale translucent skin, cool pearl-gray complexion, subtle iridescent sheen,

2.5::pair of tiny dumbo octopus fins emerging from both sides of the crown, at the very top of the head::, small translucent fin tips,

long straight silvery blue-gray hair, sleek smooth hair, straight blunt bangs, flowing underwater hair, gently drifting hair strands, softly floating hair ends, asymmetrical side-swept hair, one ear exposed, subtle wispy flyaway strands,

four white oval markings embedded in the hair, two on each side,

large deep blue eyes, unusual circular pupils, subtle bioluminescent markings around the eyes, calm unreadable expression, faint enigmatic smile,

oval suction-cup markings along both temples, 1.5::delicate branching coral hair ornament behind exposed ear::,

octopus-inspired humanoid design, soft translucent organic appendages, multiple long flowing tentacles emerging from the lower back, delicate curling tentacle tips, weightless floating tentacles, intricate sucker details, subtle ocellus patterns, luminous circular markings,

muted lavender, icy blue, pearl white, deep indigo accents, subtle iridescent gradients,

surreal deep sea atmosphere,`,
    outfitPrompt: `avant-garde marine couture, asymmetrical high-fashion outfit, translucent layered fabric, sculptural draped sleeves, irregular flowing silhouette, sheer overlapping materials, unconventional garment construction,`,
    negativePrompt: `tentacle hair, octopus hair, hair-like tentacles, sucker-covered hair, suction cups on hair, suckers embedded in hair, tentacle-shaped locks, seashell fins, shell-shaped fins, spiral shell appendages, spiked shell protrusions, horned shell fins, shell-like ears,`,
},
{
    id: "rei",
    name: "黒瀬 怜",
    furigana: "くろせ　　    れい",
    image: "/images/characters/rei.webp",
    category: "",
    description: `身長：171cm
半人半神（魔神）`,

    profile: [
      { label: "NAME", value: "黒瀬 怜" },
      { label: "AGE", value: "21" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "半神" },
    ],

    prompt: `boy, boyish youthful appearance, youthful beauty, small face, slender chin, slim build, slender elongated body proportions, proportionate head-to-body ratio, natural limb length, porcelain skin, rosy blush, delicate nose, soft tinted lips, mischievous expression, muted pastel undertones,

messy layered shaggy hair, dark blue-black charcoal hair, subtle blue highlights, short nape-length hair,

smooth downward-flowing hair from crown, naturally aligned straight bang roots, thick unified central bangs, long uneven face-framing bangs, 1.9::bangs partially covering the eyes::, detailed glossy hair strands,

narrow half-lidded eyes, sleepy eyes, 1.7::sharp eyes::, muted golden amber eyes, subtle blush,

2::pair of small thick black ram horns, compact inward-curled spiral shape, tight rounded curls, prominent rounded thickness, shortened horn length, closely nestled against hair on both sides of the head::,
1.5::delicate silver chains wrapped around horns, spiraling chain ornaments, small dangling metallic star charms::,

1.8::pair of tiny black bat wings attached to both sides of the crown, symmetrical head-mounted demon wings, small sideways-projecting miniature bat wings, clearly visible::,

1.5::pointed elongated elf ears, tapered non-human ears, multiple silver ear piercings, small silver hoops, delicate ear cuffs::,

pair of small black bat wings attached to both sides of the waist, symmetrical miniature hip-mounted demon wings, long black demon tail extending from lower back, slender curved tail, pointed spade-shaped tip,`,
    outfitPrompt: `oversized muted blue-gray short-sleeved button-up shirt, rolled sleeve cuffs, pointed collar, black necktie, silver tie clips, dangling metal ornaments, safety-pin accessories, pale gray-blue chest pocket, silver chain and metal clips on pocket, black high-waisted wide-leg trousers, black belt, hanging decorative straps, layered silver bracelets, black leather wristband, black studded bracelet, multiple silver rings, black pointed nail polish, black leather hip harness, chunky silver-gray platform sneakers, thick soles, gray laces, metallic details,`,
    negativePrompt: `2::straight blunt bangs, evenly cut straight-across fringe, neat horizontal fringe line, uniform bang length, straight blunt bangs, short bangs, micro bangs, split bangs, parted bangs, center-parted hair::, middle part, curtain bangs, swept-back bangs, slicked-back hair, curly hair, wavy hair, permed hair, frizzy hair, tangled hair, spiky hair, bowl cut, bob cut, undercut, shaved sides, buzz cut, long hair, waist-length hair, ponytail, twin tails, braids, dreadlocks, hair bun, bald`,
},
{
    id: "runa",
    name: "ルナ",
    image: "/images/characters/runa.webp",
    category: "",
    description: `身長：167cm`,

    profile: [
      { label: "NAME", value: "ルナ" },
      { label: "AGE", value: "20" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "アンドロイド" },
    ],

    prompt: `girl, slim feminine physique, modest breast size, subtle natural body curves, slender waist, balanced body proportions,

pale porcelain skin, translucent synthetic skin, transparent artificial skin, semi-transparent body shell, clear glass-like outer skin,

pure white hair, snow white hair, cool white hair, thick straight bangs, layered front bangs, long face-framing side locks, curved side bangs, asymmetrical side fringe, smooth inward-curving hair ends, smooth rounded back hair, compact rounded hair silhouette, neatly arranged back hair, no loose strands, 1.5::three long cable-like twin tails, mechanical twin tails, flexible translucent cable hair::, long hanging cable extensions, futuristic cable extensions, separated from natural hair, symmetrical silver mechanical twin-tail mounts, angular outward-flared metallic housings, integrated slim radio antennas, antenna ornaments attached to twin-tail mounts, industrial connectors,

emotionless expression, neutral expression, neutral eye shape, neither upturned nor downturned eyes, straight eye shape, relaxed eyelids, no visible eyelashes, clean eyelid lines, large luminous cyan mint eyes, fluorescent mint green irises, 1.6::concentric mechanical iris patterns, digital iris design, futuristic optical eye, bright white glowing pupils, pure white inner glow, luminous white highlights::,

visible internal mechanical skeleton, transparent anatomical structure, visible titanium skeleton beneath transparent skin, polished silver titanium bones, metallic skeletal structure, visible cervical vertebrae, visible rib cage, visible spine, visible shoulder bones, visible arm bones, visible pelvis, anatomical skeletal details,

futuristic mechanical neck apparatus, black mechanical neck brace, cybernetic cervical support, thick black cable collar, multiple black flexible cables surrounding the neck, vertically arranged mechanical tubes, silver metallic connectors, exposed mechanical components,

futuristic cropped cyber jacket, oversized short cropped jacket, high collar, long sleeves, loose sleeves, technical fabric, underboob top design, underbust cutout, exposed lower breasts, cropped upper garment, open lower torso, gray technical fabric, white geometric markings, minimal futuristic sportswear,

large futuristic mechanical backpack, back-mounted electronic apparatus, white and silver mechanical devices, external antenna array, multiple radio antennas, satellite dish components, communication equipment, mechanical tubes, flexible connecting cables, metallic brackets, industrial machinery,

1.7::cybernetic mechanical legs, full robotic legs::, biomechanical lower body, exposed mechanical leg structures, robotic thighs, mechanical hip joints, articulated knee joints, silver titanium leg frames, layered metallic armor plates, intricate mechanical leg components, exposed pistons, mechanical joints, segmented metal plating, 1.7::robotic legs extending from the feet to the middle of the thighs, visible upper thigh transition::, white silver and pale lavender metallic surfaces, glossy titanium finish,`,
    outfitPrompt: ``,
    negativePrompt: `black hair, bob hair, ordinary long hair, colored hair, short ponytail, ordinary twin tails, tied hair, hair buns, loose back hair, messy back hair, short cable tails, ordinary hair extensions, animal ears, animal tail, eyelashes, thick eyelashes, winged eyeliner, upturned eyes, downturned eyes, ordinary pupils, dark eyes, human skeleton, ivory bones, exposed flesh, bloody anatomy, gore, full body armor, bulky armor, muscular body, oversized breasts, excessive curves, excessive cyber tattoos, dense circuit patterns, excessive glowing lines, ordinary necklace, ordinary choker, human legs, normal feet, missing mechanical joints, incomplete robotic legs, detached mechanical parts, asymmetrical mechanical attachments, duplicated limbs, extra arms, extra legs,`,
},
{
    id: "aurora",
    name: "オーロラ",
    image: "/images/characters/aurora.webp",
    category: "",
    description: `身長：168cm
髪色ランダム`,

    profile: [
      { label: "NAME", value: "オーロラ" },
      { label: "AGE", value: "20" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `delicate feminine facial features, small delicate nose, soft facial contours, small delicate lips, naturally shaped lips, subtle lip definition,

high twin tails, two long straight twin tails reaching down to the calves, two thin separate accent braids, one attached beside each twin tail base, twin tails with long braided strands, one long thin braid attached at the base of each twin tail, two separate braids, braids extending from twin tail roots, long braids following the length of each twin tail, braids hanging alongside twin tails, integrated braided hair sections, symmetrical braided twin tails,

1.6::misty blue::, 1.3::very light pastel red::, 1.3::very light pastel pink::, 1.3::very light pastel lavender::, four-color hair gradient, equal distribution of four colors, each color covering exactly 25% of the hair, evenly balanced color proportions, four distinct equal-sized color sections, smooth seamless gradient transitions, consistent color saturation, soft pale pastel tones, low saturation, high brightness,

narrow almond-shaped eyes, cat round eyes, elongated eyes,  slightly drooping outer eye corners, long delicate eyelashes, subtle lower eyelashes,

pale pastel pink irises, muted rose pink eyes, soft pink pupils, subtle pink eye highlights,

thin delicate eyebrows,

feminine body, voluptuous figure, large full breasts, narrow waist, slim abdomen, pronounced waist-to-hip ratio, wide rounded hips, full pelvis, thick shapely thighs, soft thighs, long slender legs, delicate shoulders, slender arms, soft feminine curves, balanced body proportions, 1.5::glossy skin, glittering skin::,

large hoop earrings,

gyaru decora nails, extravagant decorated long nails,

layered rings,`,
    outfitPrompt: `pale pink fitted long-sleeved top, plunging V-neckline, slightly sheer fabric, delicate lace details, visible white triangular bralette, light blue low-rise denim micro shorts, distressed denim, frayed hem, rolled waistband, unbuttoned shorts, unzipped fly, white high-cut bikini briefs with exposed crisscross waist straps, chunky platform sneakers, white choker, silver cross necklace`,
    negativePrompt: ``,
},
{
    id: "touma",
    name: "冬真",
    furigana: "とうま",
    image: "/images/characters/touma.webp",
    category: "",
    description: `身長：182cm
退魔師`,

    profile: [
      { label: "NAME", value: "冬真" },
      { label: "AGE", value: "29" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult male, 1.5::fair porcelain skin, cool pale complexion::, tall stature, 1.8::8.5-head-tall proportions, elongated legs, long slender limbs, narrow waist, broad shoulders, lean muscular build, naturally defined muscles, elegant model-like physique, balanced full-body anatomy, well-proportioned figure,

platinum silver-white hair, medium-length tousled layered hair, voluminous messy crown, low thin long ponytail tied at the nape, sparse long trailing ponytail strands, narrow crimson braided hair tie, loosely braided ponytail base, asymmetrical swept-back bangs, irregular outward-flipped hair ends, wispy flyaway strands,

handsome mature masculine face, refined symmetrical facial features, prominent cheekbones, sharp elegant jawline,

1.5::narrow upturned eyes, sharp almond-shaped eyes, vivid amber golden irises, intense gaze, distinct double eyelids::,

thick naturally arched eyebrows, defined straight nose, elegant lips, faint mischievous smile,

crimson eyeliner-like markings extending slightly outward from the outer corners of both eyes, one tiny crimson dot directly beneath each eye, mysterious aristocratic appearance,

ornate long dangling Japanese earrings, elaborate antique gold floral ear ornaments, long narrow ivory talisman-shaped pendants with delicate red inscriptions, thin crimson hanging cords, tiny gold tassels and bells, symmetrical matching earrings,`,
    outfitPrompt: `luxurious black layered Japanese kimono, asymmetrical overlapping collar, white inner collar, long flowing black haori coat, structured jinbaori-inspired outer layer, wide sleeves with deep crimson lining, dark navy pleated hakama, elaborate crimson kumihimo waist cords, decorative gold knots, antique gold embroidery, subtle Japanese family crests, ornate metal ornaments, hanging embroidered talisman cases, black lacquered traditional zori sandals, black tabi socks, elegant aristocratic samurai aesthetic,`,
    negativePrompt: ``,
},
{
    id: "yhm",
    name: "양해민 (ヤン・ヘミン)",
    image: "/images/characters/yhm.webp",
    category: "",
    description: `身長：185cm
道士`,

    profile: [
      { label: "NAME", value: "양해민 (ヤン・ヘミン)" },
      { label: "AGE", value: "27" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult male, 1.5::light skin tone, natural ivory complexion::, moderately muscular masculine physique, naturally defined muscles, broad shoulders, toned athletic build, well-proportioned muscular body,

slightly tousled black hair, medium-long shaggy layered hair, voluminous spiky crown, smooth flowing hair layers, longer nape-length hair, irregular outward-flipped ends, loose wispy strands, natural 6:4 side part, asymmetrically swept bangs partially covering the eyes, elongated face-framing locks reaching the jawline,

handsome mature masculine face, sharp angular facial structure, defined jawline,

slightly narrow elongated eyes, half-lidded eyes, deep pure black eyes, thin sharp eyebrows,

straight nose, subtle confident smirk, thin lips, small beauty mark directly below the lower lip,

geek chic glasses, thin metal rectangular eyeglass frames, sophisticated intellectual appearance,`,
    outfitPrompt: `luxurious black Korean hanbok-inspired formal suit, tailored black three-piece suit, 2::fitted waistcoat with traditional Korean overlapping front closure, modernized black jeogori-inspired inner jacket, elegant Korean dongjeong collar::, 1.5::asymmetrical front opening with traditional seop panels::, decorative deep blue Korean otgoreum knot closures and last knot norigae, sharply structured shoulders, fitted waist, tailored black trousers, long open-front black overcoat inspired by traditional durumagi and dopo, broad tailored lapels, floor-length flowing coat panels, vivid crimson red silk inner lining, intricate cobalt blue Korean floral embroidery along the lapels, cuffs and coat edges, traditional Korean ornamental motifs, subtle black-on-black fabric detailing, fitted black leather gloves, smooth glossy leather texture, luxurious silk and matte fabric contrast, refined aristocratic aesthetic`,
    negativePrompt: ``,
},
{
    id: "ichigo",
    name: "イチゴ",
    image: "/images/characters/ichigo.webp",
    category: "",
    description: `身長：162cm
    いちごケーキ専門店でアルバイト`,

    profile: [
      { label: "NAME", value: "イチゴ" },
      { label: "AGE", value: "24" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `late-teen youthful appearance, young adult boyish features, slim lean physique, delicate youthful facial structure, pale porcelain skin, soft pink blush, faint freckles, refined small nose, soft pink lips, half-lidded sleepy eyes, languid relaxed gaze, magenta-pink irises, long dark pink eyelashes,

pale strawberry milk pink hair, fluffy choppy hair, short layered hair, soft rounded silhouette, airy layered texture, asymmetrical parted bangs, long sweeping side bangs, one tiny front bang section tied into a sprout-like tuft above the forehead, small pink strawberry hair tie with yellow seeds and green leaves, remaining hair completely loose, untied short back hair ending above the nape, exposed neck,

warm milky pink palette, low saturation, simplified cel shading, clean bold lineart, minimal highlights, clear readable silhouette,`,
    outfitPrompt: `oversized pastel pink cable-knit sweater vest, chunky knit texture, ribbed hem, layered over a loose white collared shirt, large pointed collar, voluminous rolled-up sleeves, long oversized white necktie, untucked shirt hem, loose white wide-leg trousers, flowing fabric, white chunky platform sneakers with pastel pink accents, relaxed Japanese street fashion, cute androgynous boy aesthetic, oversized silhouette, detailed fabric folds,`,
    negativePrompt: `half-up hairstyle, ponytail`,
},
{
    id: "momo",
    name: "モモ",
    image: "/images/characters/momo.webp",
    category: "",
    description: `身長：154cm
    大学生`,

    profile: [
      { label: "NAME", value: "モモ" },
      { label: "AGE", value: "22" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `young cute girl,  

Hair: 2::short hime cut, straight cheek-length sidelocks::, waist-length straight back hair, kotori beige roots, warm beige midtones, 1.5::smooth gradient fading to pure white tips::, 1.3::short choppy bangs, uneven jagged fringe, short blunt bangs above eyebrows::,

Face: 1.3::large round puppy eyes, strongly downturned outer eye corners::, rounded lower eyelids, white irises, pink limbal rings, star-shaped highlights, thick warm beige eyelashes, beauty marks under both eyes, soft natural complexion, 1.2::full plump lips::, subtle natural lip color, short thick straight white eyebrows, short inu eyebrows, soft rounded facial features, small nose, rosy cheeks,`,
    outfitPrompt: `off-shoulder white knit sweater, exposed shoulders, soft ribbed knit texture, loose fit, beige pleated tennis skirt, high-waisted skirt, white knee-high socks, ivory leg warmers, slouchy leg warmers, black Mary Jane shoes, rounded toes, strap across the instep, delicate silver chain necklace, small butterfly-shaped pendant worn around the neck,`,
    negativePrompt: ``,
},
{
    id: "dk",
    collection: "uchiyoso",
    name: "蓮司",
    furigana: "れんじ",
    image: "/images/characters/dk.webp",
    description: `身長：190cm`,

    profile: [
      { label: "NAME", value: "蓮司" },
      { label: "AGE", value: "3700" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "天使" },
    ],

    prompt: `adult male, anime male character, very tall, massive imposing muscular physique, broad massive shoulders, thick powerful upper body, thick solid torso, broad deep chest, prominent pectorals,

light ivory blonde, very pale skin, natural skin pigmentation, realistic skin color variation, subtle cool lavender-gray shadows, softly illuminated skin, delicate tonal variations, natural cool-toned skin shading,

mature handsome man, exceptionally beautiful masculine face, refined masculine beauty, subtly androgynous features, harmonious facial proportions, sophisticated graceful appearance, beautiful but unmistakably male, faintly defined cupid's bow,

1.6::long waist-length blonde hair, flowing hair reaching the waist::, 1.5::smooth silky straight hair, soft natural volume, loose flowing strands::, 1.4::soft center part, slightly off-center parting, long parted bangs::, long face-framing strands, hair swept back from both sides of the face, front strands falling over shoulders, side locks flowing outward behind shoulders, gently curved hair ends, naturally layered hair, delicate wispy flyaway strands, soft flowing hair silhouette, elegant loose hairstyle,

light turquoise blue eyes, pale aqua irises, 1.3::narrow elongated half-lidded eyes, heavy relaxed upper eyelids, subtly drooping outer corners::, delicate eyelashes, light blonde eyebrows,

1.5::four large angel wings::, 1.6::luminous golden halo::,

glowing white emblem drawn directly on the skin, circular chest sigil with radiating sacred wave patterns, symmetrical pointed vertical lines,

curved closed eyelid markings, tapered ends,

laurel wreath adorning both sides of the head, delicate golden laurel leaves,`,
    outfitPrompt: `elegant white tailored suit, pure white fitted suit jacket worn directly on bare skin, open jacket, completely open neckline, bare chest, no inner shirt, no undershirt, structured shoulders, fitted waist, sharp lapels, tailored white suit trousers, luxurious minimalist design, no shose,`,
    negativePrompt: ``,
},
{
    id: "rina",
    name: "リナ",
    image: "/images/characters/rina.webp",
    category: "",
    description: `身長：160cm
大学生`,

    profile: [
      { label: "NAME", value: "リナ" },
      { label: "AGE", value: "25" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult female, eastern dragon girl, humanoid oriental dragon, delicate feminine face, pale ivory skin, slender oval face, small delicate nose, soft natural lips, ethereal beauty, 1.4::glossy highlight::,

light sage ash blonde hair, dusty lavender underlights, iridescent mint hair highlights, medium-length wolf cut, soft wavy layers, single hair intake, asymmetrical bangs, ahoge, wispy strands,

1.5::muted violet eyes, round pupils, white eyelashes::, half-lidded eyes, languid gaze,

1.3::branching ivory dragon antlers, elongated pointed ears::,

1.5::iridescent jade green dragon scales along temples, sides of neck and outer forearms::, delicate pearlescent scales,

1.5::long serpentine eastern dragon tail, jade green scales, ivory underside, fluffy pale sage fur along the tail ridge, flowing fur tuft at tail tip::, wingless dragon,

moderately full breasts,

soft skin shading, refined anime lineart, soft cel shading, pearlescent highlights, detailed hair strands,`,
    outfitPrompt: `modern oriental fantasy outfit, asymmetrical silk robe, crossed collar, flowing wide sleeves, delicate golden cloud embroidery, fitted inner top, high-waisted wide-leg trousers, jade waist ornament, long decorative tassels, open-toe heeled sandals, delicate gold accessories,`,
    negativePrompt: ``,
},
{
    id: "ks",
    collection: "uchiyoso",
    name: "竜司",
    furigana: "りゅうじ",
    image: "/images/characters/ks.webp",
    category: "",
    description: `身長：179cm`,

    profile: [
      { label: "NAME", value: "竜司" },
      { label: "AGE", value: "26" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `anime male character, very tall, large muscular build, broad shoulders, imposing masculine physique, thick muscular neck, well-developed chest and arms, large hands, sculptural anatomy,

exceptionally handsome masculine face, refined facial features, striking masculine beauty, beautiful but unmistakably male, sharp yet elegant features, subtly rugged charm, smooth youthful facial contours, softly full under-eye area, smooth lower eyelids, softly contoured cheekbones,

extensive Japanese irezumi tattoos on both shoulders and arms,

irregular horizontal circular scar encircling the middle of the neck, uneven zigzag scar edges, thin raised reddish-brown scar tissue,

natural warm brown skin, realistic skin tones, delicate skin details, soft skin glow, small narrow eyes, cool muted ash-silver gray irises, small focused pupils, thin well-shaped eyebrows,

1.3::red and white two-tone spiky hair, distinct alternating red and white hair spikes, vivid red and pure white color contrast::, wild upward-pointing spikes, swept-back hair, wide black headband covering the entire forehead, completely concealed hairline, no visible forehead, short tapered nape, exposed neck,

multiple small silver hoop piercings, silver stud earrings, helix piercings, lobe piercings, metallic ear cuffs,

micro-sized tongue piercing, very small stud proportional to the tongue,`,
    outfitPrompt: `tight black tank top, open black and khaki bomber jacket, distressed tight black pants, chunky platform combat boots, metallic necklace, layered silver chains, edgy punk streetwear, rebellious delinquent aesthetic,`,
    negativePrompt: ``,
},
{
    id: "mint",
    collection: "uchiyoso",
    name: "ミント",
    image: "/images/characters/mint.webp",
    category: "",
    description: `身長：151cm
モデル`,

    profile: [
      { label: "NAME", value: "ミント" },
      { label: "AGE", value: "20" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "猫" },
    ],

    prompt: `1.3::young girl, cute anime girl::, petite delicate body, slender feminine figure, pale porcelain skin, delicate facial features, small face, small nose, cat eyes, upturned outer eye corners, light cyan-blue eyes,

1.7::short rounded layered cut, chin-length bob, perfectly rounded bob silhouette, inward-curving hair contour, smoothly tucked-in ends, 1.8::voluminous crown, full crown, dense crown volume::, ears fully covered by hair, hair completely covering both ears, -1::curly hair, windy hair::,

1.5::short layered wolf cut, shaggy layered nape, longer feathered back layers, outward-flipped nape layers::, 1.8::short tiny twin tails on both sides::,  pale mint-cyan hair, icy aqua hair, light silver-cyan gradient, dark navy blue inner hair strands, deep teal hair underneath, vivid turquoise highlights, glossy cyan hair highlights, bright white reflective hair streaks, luminous aqua shine,

1.5::bangs, straight bangs, rounded fringe, evenly distributed bangs, slightly curved bang line, soft tapered bang tips::,

single ahoge,

large pointed cat ears, one upright cat ear, one drooping cat ear, white inner ear fur, pale cyan ear tips, multiple silver piercings on cat ears, dangling silver earrings, delicate silver chains and dangling star charms attached to ears, thin black rectangular glasses, multiple silver rings, long slender fingers, long pointed silver nails,`,
    outfitPrompt: `oversized black jacket, oversized white collared shirt, loose wide shirt collar, slightly off-shoulder styling, fitted black turtleneck T-shirt, tight-fitting high-neck shirt, smooth stretch fabric, long baggy jacket sleeves, layered streetwear, short black pleated mini skirt, mismatched black sheer thigh-high stockings, chunky black platform lace-up boots, silver chains, gothic punk fashion, black and white outfit, metallic silver accessories,`,
    negativePrompt: `bob hair, bub cut, pixie cut, very short hair, cropped nape, extremely short back hair, spiky short hair, heavily spiked hair, short choppy bangs, blunt bangs, thick straight bangs, short sidelocks, outward-flipped side hair, straight flat bob, blunt bob, mushroom cut, bowl cut, hime cut, long hair, waist-length hair, long ponytail, large twin tails, low twin tails, full hair tied up, braided hair, buns, outward-flared bob, flared side hair, outward-curving side locks, triangular hair silhouette, wide bottom hair, outward-spiked hair ends, uneven flared bob, outward-flared ends, outward-curving hair, triangular bob, A-line bob, V-shaped hair silhouette, spiky ends, uneven hair length, flared bottom`,
},
{
    id: "yulin",
    name: "予琳",
    furigana: "よりん",
    image: "/images/characters/yulin.webp",
    category: "",
    description: `身長：177cm
公主(長女)`,

    profile: [
      { label: "NAME", value: "予琳" },
      { label: "AGE", value: "28" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult female, mature woman, elegant feminine appearance, gentle smile, slightly tilted head, voluminous breasts, ample bust, delicate facial features, mature almond-shaped cat eyes, subtly sharp eye shape, small refined upturned nose, defined nose bridge, subtly upturned lips, naturally full mature lips,

1.4::lavender-blue irises, pale icy blue inner irises, subtle coral pink outer iris rings, pink limbal rings::,

rosy cheeks,

1.4::extremely long flowing dark charcoal brown hair, muted violet undertones, subtle blue highlights::,

1.4::voluminous layered hair, long side-swept bangs::,

1.3::wispy face-framing strands, outward-curled hair ends::,

1.5::low centered small bun at the back of the head, nape-level bun placement::,

1.3::floral hair ornaments, red and orange flowers, small blue floral accessories, decorative hairpins::,`,
    outfitPrompt: `traditional East Asian ceremonial dress, elegant hanfu-inspired outfit, flowing turquoise jade-green sleeveless outer robe, fitted green bodice, high-waisted silhouette, ornate gold embroidery, intricate floral embroidery, decorative gold trim, voluminous ivory-white puff sleeves, translucent wide sleeve fabric, layered flowing long skirt, asymmetrical overlapping front panels, high front slit, exposed legs, pale beige inner skirt, dark charcoal trailing outer fabric,

ornate waist belt, elaborate gold waist ornaments, red floral decorations around the waist, dangling tassels, turquoise hanging ribbons, long burgundy fabric ribbons,

turquoise high-heeled shoes, ankle strap heels, delicate ankle ornaments,`,
    negativePrompt: `short hair, medium hair, bob cut, short bangs, blunt bangs, center-parted bangs, straight bangs, missing side-swept bangs, missing face-framing strands, straight hair ends, inward-curled hair ends, missing hair layers, flat hair, short back hair, high bun, top bun, side bun, double bun, multiple buns, large bun, missing bun, misplaced bun, missing floral ornaments, missing red flowers, missing orange flowers, missing blue floral accessories, missing hairpins`,
},
{
    id: "yuhwa",
    name: "予华",
    furigana: "よふぁ",
    image: "/images/characters/yuhwa.webp",
    category: "",
    description: `身長：175cm
公主(次女)`,

    profile: [
      { label: "NAME", value: "予华" },
      { label: "AGE", value: "25" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `adult female, mature woman, mature feminine appearance, feminine curves, mature female figure, elegant feminine appearance, gentle smile, slightly tilted head, voluminous breasts, ample bust, delicate facial features, mature round cat eyes, elongated eye shape, small refined upturned nose, defined nose bridge, subtly upturned lips, naturally full mature lips,

1.4::lavender-blue irises, pale icy blue inner irises, subtle coral pink outer iris rings, pink limbal rings::,

rosy cheeks,

1.4::long flowing muted charcoal brown hair, warm mauve undertones, subtle reddish highlights::,

1.4::extremely long layered hair, voluminous hair, tousled crown::,

1.5::messy layered bangs, long side-swept fringe::,

1.4::face-framing strands, loose strands framing cheeks::,

1.4::flowing outward-curled hair ends::,

1.4::turquoise headband, turquoise ribbon hair ornament::,

1.5::large turquoise bow at the back of the head::,`,
    outfitPrompt: `fitted elegant white sleeveless dress, strapless sweetheart neckline, delicate thin crisscross straps across the upper chest, narrow sheer white fabric trim at the base of the neck, fitted bodice, knee-length flared layered skirt, voluminous flowing white fabric, intricate lace trim, delicate embroidered floral patterns, white frilled lace underskirt, white ruffled lace lining visible beneath the skirt,

enormous flowing draped arm shawl, turquoise draped fabric, long trailing fabric panels, wide flowing translucent cape-like garment, ornate decorative patterns, subtle yellow-green accents, intricate ornamental motifs,

ribbon tied at the back of the neck, turquoise fabric accents,

elegant pointed high heels, dark muted plum shoes, jade-green ankle straps, small jade-green ankle bows,`,
    negativePrompt: `dark skin, tanned skin, short hair, medium hair, short bangs, blunt bangs, straight bangs, center-parted bangs, split bangs, symmetrical bangs, slicked-back hair, straight flat hair, thin hair, flat crown, short sidelocks, short back hair, bob cut, ponytail, high ponytail, twin tails, pigtails, braided hair, multiple buns, double bun, messy tangled hair, hair covering entire face, missing hair ornaments, missing headband, missing ribbon, extra hair accessories`,
},
{
    id: "rak",
    collection: "uchiyoso",
    name: "ラク",
    image: "/images/characters/rak.webp",
    description: `身長：189cm`,

    profile: [
      { label: "NAME", value: "ラク" },
      { label: "AGE", value: "21" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "ユキヒョウ" },
    ],

    prompt: `anthropomorphic snow leopard, male, snow leopard ears, long thick snow leopard tail, white and black spotted fur pattern,

1.5::very pale cool-toned skin, subtle bluish undertones, pale cool pink undertones::,

very tall, massive imposing physique, exceptionally large muscular build, extremely broad shoulders, massive wide back, thick muscular neck, huge trapezius muscles, massive muscular arms, thick forearms, enormous broad chest, large full pectoral muscles, thick muscular torso, massive muscular thighs, thick powerful legs, bulky dense muscles, heavy muscular frame,

long nape-length hair, back hair fully covering the nape, layered tousled hair at the back, slightly spiky layered ends, long heavy bangs covering the eyes, bangs falling down to eye level, almost completely obscured eyes, pale white hair,

narrow slit-like eyes, half-lidded eyes, sharp narrow eye shape, vivid icy blue eyes, horizontal snow leopard markings beneath the eyes, faintly defined cupid's bow, expressionless,

black snow leopard spots on forearms, scattered black snow leopard markings along the arms, black paw pads on palms, sharp claws, clawed fingers,

((black snow leopard spots on calves, scattered black snow leopard markings along the legs, black paw pads on soles, sharp claws, clawed toes,))

scattered scars across the body, multiple thin healed scratches, visible scratch marks on skin,

thick black leather dog collar, metallic buckle, heavy metal chain attached to the collar, dangling iron chain,`,
    outfitPrompt: `loosely worn white dress shirt, heavily unbuttoned shirt, shirt hanging loosely off the shoulders, disheveled open collar, exposed chest, black tailored slacks, black leather belt, bare feet,`,
    negativePrompt: `5::Furry::, straight long hair, long hair, straight very long hair, straight hair, sleek hair, blunt hair ends, straight locks`,
},
{
    id: "kb",
    collection: "uchiyoso",
    name: "金蛇",
    furigana: "きんじゃ",
    image: "/images/characters/kb.webp",
    description: `身長：178cm`,

    profile: [
      { label: "NAME", value: "金蛇" },
      { label: "AGE", value: "26" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "アルビノニシキヘビ" },
    ],

    prompt: `adlut male, messy tied-up hair, loose high bun, short messy ponytail, layered black hair silhouette, long face-framing side locks, 1.5::long loose sidelocks::, asymmetrical strands,

2::pale golden yellow and ivory white hair, irregular yellow and white color patterns, snake-inspired hair coloration::,

androgynous masculine face, refined facial features, small face, long thin eyebrows, very thin eyebrows, straight eyebrows,

1.5::narrow half-lidded eyes, jito-me, thin eyes, straight outer eye corners, elongated outer eyelashes, long trailing eyelashes, small visible irises::,

heterochromia, vertical slit pupils, 2::right eye with black sclera and red iris::, 2::left eye with white sclera and golden iris::,

straight horizontal mouth, neutral straight lips, flat mouth line, expressionless mouth, relaxed lips, no smile, no frown, neutral lip corners, no mouth curvature,

1.5::cool-toned pale white skin::, human skin, subtle iridescent snake scales, scattered small snake scales, glossy scales on cheeks, neck and body, irregular scale patches, pearlescent scale reflections, shimmering golden-white scales,

180cm tall, 8-head-tall proportions, small head, long limbs, slender build, elongated body proportions,

multiple ear piercings, multiple black metal earrings, multiple silver ear cuffs, industrial ear jewelry, chain accessories, metal hardware,

(舌)

1.3::long snake tongue, elongated tongue, forked tongue, deeply split tongue tip, two pointed tongue tips, bifurcated tongue, serpent-like tongue::,`,
    outfitPrompt: `black cropped oversized utility jacket, loose structured jacket, high collar, black inner top, exposed midriff, low-rise black cargo pants, extremely baggy pants, multiple oversized cargo pockets, layered straps, hanging belts, metal buckles, metal rings, eyelets, zipper details, distressed black fabric, heavy fabric, multiple utility straps, black belt, industrial punk fashion, techwear, dark streetwear,`,
    negativePrompt: ``,
},
{
    id: "siro",
    collection: "uchiyoso",
    name: "白",
    furigana: "しろ",
    image: "/images/characters/siro.webp",
    description: `身長：162cm`,

    profile: [
      { label: "NAME", value: "白" },
      { label: "AGE", value: "26" },
      { label: "GENDER", value: "女" },
      { label: "SPECIES", value: "乳牛" },
    ],

    prompt: `adult female, 1.5::pale porcelain skin, delicate face, vintage pink eyes, muted pink beige eyes, half-lidded almond eyes, glossy eye highlights, subtle blush, soft lips, sleepy alluring gaze::, 1.5::glossy skin, glittering skin::,

2.0::small dairy cow horns growing from the top sides of the head, short upward-curving horns::,

1.7::low-set ponytail, nape-level hair tie, long black ponytail reaching mid-thigh, sleek flowing ponytail::, 1.5::smooth layered strands, naturally tapered hair ends, dusty pink highlight streaks, asymmetrical side-swept bangs covering one eye, short chin-length side locks, glossy hair::,

2.5::pair of cow ears replacing human ears, low side-mounted ears at normal human ear position, extending horizontally outward, elongated broad ears, solid black short fur, black inner ears, no human ears, no ears on top of the head::, 1.5::one ear with distinct white cow patches, black-and-white spotted pattern::, 1.4::one orange livestock identification ear tag attached to a single ear, small rectangular plastic ear tag with a punched hole::,

1.5::mature voluptuous figure, overwhelmingly full bust, explosive breast volume, hyper-bulging bust, deep prominent cleavage, tight narrow waist, pronounced hourglass figure, smooth feminine curves::,

long black cow tail, black tuft at tail tip,`,
    outfitPrompt: `lack sleeveless dress, thin shoulder straps, low square neckline, oversized off-ethnic patterned cardigan, dark brown and bronze geometric and floral motifs, off-the-shoulder fit, open front, long balloon sleeves, chunky vertical ribbing, elegant black high heels, pointed-toe stiletto pumps, slender high heels,`,
    negativePrompt: `high ponytail, high-set ponytail, mid-height ponytail, topknot, bun, double buns, half-up hairstyle, crown ponytail, elevated hair tie, human ears, visible ears, ears, earlobes, outer ears, ear details`,
},
{
    id: "ian",
    collection: "uchiyoso",
    name: "イアン",
    image: "/images/characters/ian.webp",
    description: `身長：188cm
牧場の管理人`,

    profile: [
      { label: "NAME", value: "イアン" },
      { label: "AGE", value: "25" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "犬(アクバシュ)" },
    ],

    prompt: `adult male, anime male character, very tall, gigantic muscular build, massive imposing physique, exaggerated masculine musculature, extremely broad shoulders, massive upper body, thick muscular torso, huge barrel chest, massive rounded well-defined pectoral muscles, deep chest definition, prominent clearly defined clavicles, thick muscular neck, bulky trapezius muscles, massive deltoids, huge biceps, thick triceps, powerful muscular arms, thick veiny forearms, large muscular hands, broad muscular back,

mature handsome man, exceptionally handsome masculine face, refined masculine beauty, elegant male facial features, unmistakably masculine, subtly rugged charm, mature adult male facial anatomy, broad masculine face, solid facial structure, strong defined jawline, angular cheekbones, moderately prominent brow ridge, thick eyebrows,

2::medium-sized narrow slightly drooping eyes::, gentle downward-slanting outer corners, luminous eyes, bright sparkling eye catchlights, pure white upper and lower eyelashes, deep vivid dark sapphire-blue eyes, well-balanced facial proportions, symmetrical facial features, straight elegant nose bridge, well-shaped nose, refined nose tip, naturally defined lips,

stylish rectangular glasses, thin dark frames, clear lenses,

1.7::very fair porcelain-white skin, ivory skin tone::, luminous fair skin, subtle pink blush on cheeks,

fluffy voluminous short white curly hair, tousled layered hair, side-swept comma bangs with exposed forehead, fluffy curled fringe, messy bangs, asymmetrical side part, soft curls framing the face, bright sky-blue and light pastel pink hair highlights,

soft fluffy white floppy dog ears with folded tips, multiple silver ear piercings, small silver earrings, short thick bushy white canine tail,`,
    outfitPrompt: `light blue oversized denim jacket, beige contrasting collar, unbuttoned jacket, 1.7::loose-fitting white crew-neck T-shirt::, relaxed neckline, 1.3::soft draping fabric::, beige straight-leg chinos, black leather belt, adidas sneakers, wristwatch, casual vintage menswear`,
    negativePrompt: ``,
},
{
    id: "kw",
    collection: "uchiyoso",
    name: "熊雄",
    furigana: "くまお",
    image: "/images/characters/kw.webp",
    description: `身長：193cm
元軍人、殺し屋`,

    profile: [
      { label: "NAME", value: "熊雄" },
      { label: "AGE", value: "37" },
      { label: "GENDER", value: "男" },
      { label: "SPECIES", value: "人間" },
    ],

    prompt: `1.7::adult male, tall, 200cm tall, 9-head-tall proportions, nine-head figure, elongated legs, long legs, balanced anatomical proportions, imposing masculine physique, exceptionally broad shoulders and back, thick neck, massive sturdy build, naturally bulky dense muscles::, 2.2::broad thick chest, large full pectorals, thick rounded chest volume, prominent trapezius and deltoids, wide lats, thick muscular upper back, massive muscular arms, thick forearms, large strong hands, heavy muscular frame, solid athletic proportions, substantial upper body mass::

1.4::slightly elongated masculine face shape, mature masculine facial features::, 1.7::smooth and even lower face, subtle jawline, smooth lower facial contours::, 1.4::masculine facial features, defined square jaw, straight nose, well-defined nose bridge, thick dark eyebrows, slightly messy eyebrows::,

1.6::orange eyes, overall drooping eyes, small narrow eyes, narrow half-lidded eyes, naturally drooping upper eyelids, sharp languid gaze, deep-set eyes, slightly upturned outer eye corners, tarema eyes::,

1.5::deep dark brown hair, short layered hair, slightly tousled textured hair, natural asymmetrical side part, curved comma-shaped side-swept fringe, eyebrow-length diagonal bangs, partially exposed forehead, subtly fuller sides and temples, soft crown volume, short tapered sides::,

1.5::wide mouth, naturally defined lips, slightly fang-shaped lips::`,
    outfitPrompt: `2::black tailored coat, dark turtleneck, black clothing, black tailored trousers, black leather dress shoes, professional hitman outfit::,`,
    negativePrompt: `prominent mouth corner muscles, exaggerated mouth corner definition, deep creases around mouth corners, harsh shadows around mouth, deep nasolabial folds, marionette lines,`,
},

].map((character, index) => ({
  ...character,
  number: String(index + 1).padStart(3, "0"),
}));