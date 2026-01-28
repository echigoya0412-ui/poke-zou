export interface RichRecipe {
    id: string;
    title: string;
    description: string;
    time: string;
    calories: string;
    cost: string;
    videoThumb: string;
    keywords: string[]; // Added for category search
    ingredients: { name: string; amount: string }[];
    steps: {
        text: string;
        image?: string;
    }[];
    tips: string;
}

export const richRecipes: RichRecipe[] = [
    {
        id: "pork-cabbage",
        title: "豚バラとキャベツのガリバタ醤油炒め",
        description: "ご飯が止まらない！ニンニクとバターの香りが食欲をそそる、定番にして最強の炒め物です。キャベツの甘みと豚バラの脂が絶妙にマッチします。",
        time: "15分",
        calories: "450kcal",
        cost: "約300円",
        videoThumb: "/images/hero.png",
        keywords: ["お肉", "野菜", "簡単", "豚肉", "キャベツ"],
        ingredients: [
            { name: "豚バラ薄切り肉", amount: "200g" },
            { name: "キャベツ", amount: "1/4個 (300g)" },
            { name: "ニンニク", amount: "1かけ" },
            { name: "醤油", amount: "大さじ1.5" },
            { name: "みりん", amount: "大さじ1" },
            { name: "バター", amount: "10g" },
            { name: "塩こしょう", amount: "少々" },
            { name: "青ねぎ", amount: "適量" },
        ],
        steps: [
            {
                text: "キャベツはざく切りにします。芯の部分は薄く削ぐと火が通りやすくなります。ニンニクは薄切りにします。",
                image: "/images/steps/cabbage.png"
            },
            {
                text: "フライパンを中火で熱し、豚バラ肉を入れて炒めます。肉の色が変わってきたらキャベツとニンニクを加えてさらに炒めます。",
                image: "/images/steps/frying.png"
            },
            {
                text: "キャベツがしんなりしてきたら、醤油、みりんを加えて全体に絡めます。最後にバターを加え、溶けたら火を止めます。器に盛り付け、お好みで青ねぎを散らして完成です！",
                image: "/images/steps/sauce.png"
            }
        ],
        tips: "キャベツは炒めすぎず、少し食感を残すと美味しいです。バターは最後に加えることで風味が飛びません。"
    },
    {
        id: "spicy-chicken",
        title: "鶏むね肉の柔らかピリ辛チキン",
        description: "パサつきがちな鶏むね肉も、片栗粉をまぶして焼くことで驚くほどしっとり柔らかに！ピリ辛ダレでおつまみにも最適です。",
        time: "10分",
        calories: "320kcal",
        cost: "約150円",
        videoThumb: "/images/chicken.png",
        keywords: ["お肉", "簡単", "節約", "鶏肉", "作り置き"],
        ingredients: [
            { name: "鶏むね肉", amount: "1枚 (250g)" },
            { name: "片栗粉", amount: "大さじ2" },
            { name: "酒", amount: "大さじ1" },
            { name: "コチュジャン", amount: "大さじ1" },
            { name: "醤油", amount: "大さじ1" },
            { name: "砂糖", amount: "小さじ1" },
            { name: "ごま油", amount: "大さじ1" },
        ],
        steps: [
            {
                text: "鶏むね肉は一口大の削ぎ切りにします。酒、塩こしょう（分量外）を揉み込み、片栗粉をまぶします。",
                image: "/images/steps/chicken_cut.png"
            },
            {
                text: "フライパンにごま油を引いて中火で熱し、鶏肉を並べ入れます。両面に焼き色がつくまで焼きます。",
                image: "/images/steps/chicken_pan.png"
            },
            {
                text: "調味料を全て混ぜ合わせ、フライパンに加えて全体に絡めます。とろみがついたら完成です。",
                image: "/images/steps/chicken_sauce.png"
            }
        ],
        tips: "片栗粉は薄くまんべんなくまぶすのがポイントです。"
    },
    {
        id: "hamburg",
        title: "ジューシー煮込みハンバーグ",
        description: "お店のような本格的な味わいをお家で簡単に。デミグラスソースでじっくり煮込むことで、ふっくらジューシーに仕上がります。",
        time: "25分",
        calories: "580kcal",
        cost: "約400円",
        videoThumb: "/images/hamburg.png",
        keywords: ["お肉", "洋食", "卵", "玉ねぎ"],
        ingredients: [
            { name: "合い挽き肉", amount: "250g" },
            { name: "玉ねぎ", amount: "1/2個" },
            { name: "パン粉", amount: "大さじ3" },
            { name: "牛乳", amount: "大さじ2" },
            { name: "卵", amount: "1個" },
            { name: "デミグラスソース缶", amount: "1缶" },
            { name: "赤ワイン", amount: "50ml" },
            { name: "ブロッコリー", amount: "適量" },
        ],
        steps: [
            {
                text: "玉ねぎはみじん切りにし、耐熱容器に入れてレンジで2分加熱し、冷ましておきます。",
                image: "/images/steps/hamburg_mix.png"
            },
            {
                text: "ボウルにひき肉、冷ました玉ねぎ、パン粉、牛乳、卵、塩こしょうを入れ、粘りが出るまでよく捏ねます。",
                image: "/images/steps/hamburg_mix.png"
            },
            {
                text: "小判形に成形し、フライパンで両面に焼き色をつけます。デミグラスソースと赤ワインを加え、蓋をして弱火で10分煮込みます。",
                image: "/images/steps/hamburg_simmer.png"
            }
        ],
        tips: "煮込むときは途中で一度裏返すと、味が均一に染み込みます。"
    },
    {
        id: "salmon-foil",
        title: "鮭のちゃんちゃん焼き風ホイル焼き",
        description: "アルミホイルで包んで焼くだけの超簡単レシピ！味噌バターのコクが鮭と野菜に染み込んで最高に美味しいです。",
        time: "20分",
        calories: "350kcal",
        cost: "約350円",
        videoThumb: "/images/salmon_hero.png",
        keywords: ["魚介", "野菜", "簡単", "鮭"],
        ingredients: [
            { name: "生鮭", amount: "2切れ" },
            { name: "キャベツ", amount: "2枚" },
            { name: "玉ねぎ", amount: "1/4個" },
            { name: "しめじ", amount: "1/2パック" },
            { name: "味噌", amount: "大さじ2" },
            { name: "酒", amount: "大さじ1" },
            { name: "砂糖", amount: "大さじ1" },
            { name: "バター", amount: "10g" },
        ],
        steps: [
            {
                text: "野菜は食べやすい大きさに切ります。味噌、酒、砂糖を混ぜてタレを作っておきます。",
                image: "/images/steps/salmon_step1.png"
            },
            {
                text: "アルミホイルに野菜を敷き、その上に鮭を乗せます。合わせたタレとバターを乗せ、ホイルを閉じます。",
                image: "/images/steps/salmon_step2.png"
            },
            {
                text: "フライパンにホイル包みを並べ、水（分量外、100ml程度）を入れて蓋をし、中火で10分〜15分蒸し焼きにしたら完成です。",
                image: "/images/steps/salmon_step3.png"
            }
        ],
        tips: "フライパンの代わりにトースターで15分ほど焼いても美味しく作れます。"
    },
    {
        id: "fried-rice",
        title: "パラパラ黄金チャーハン",
        description: "お店のようなパラパラチャーハンがお家で作れます！卵とご飯を先に混ぜる裏技で、誰でも失敗知らず。",
        time: "10分",
        calories: "550kcal",
        cost: "約100円",
        videoThumb: "/images/fried_rice_hero.png",
        keywords: ["ご飯・麺", "簡単", "節約", "卵", "レンジで簡単"],
        ingredients: [
            { name: "ご飯", amount: "お茶碗2杯分" },
            { name: "卵", amount: "2個" },
            { name: "長ネギ", amount: "10cm" },
            { name: "ハム", amount: "2枚" },
            { name: "ごま油", amount: "大さじ2" },
            { name: "鶏ガラスープの素", amount: "小さじ1" },
            { name: "醤油", amount: "小さじ1" },
            { name: "塩こしょう", amount: "少々" },
        ],
        steps: [
            {
                text: "長ネギ、ハムはみじん切りにします。ボウルにご飯と卵を割り入れ、よく混ぜ合わせておきます（これがパラパラのコツ！）。",
                image: "/images/steps/fried_rice_step1.png"
            },
            {
                text: "フライパンにごま油を強火で熱し、卵ご飯を一気に入れます。切るようにほぐしながら炒めます。",
                image: "/images/steps/fried_rice_step2.png"
            },
            {
                text: "ご飯がパラパラしてきたら具材と調味料を加え、鍋肌から醤油を回し入れて香ばしく仕上げれば完成です。",
                image: "/images/steps/fried_rice_step3.png"
            }
        ],
        tips: "ご飯は温かいものを使うとほぐれやすくなります。"
    },
    {
        id: "tkg",
        title: "究極の卵かけご飯 (TKG)",
        description: "日本で最もシンプルで、栄養価の高い朝食または軽食です。炊きたてのご飯に新鮮な卵と醤油をかけるだけで、至福の味わいが広がります。",
        time: "3分",
        calories: "350kcal",
        cost: "約50円",
        videoThumb: "/images/tkg_hero.png",
        keywords: ["簡単", "節約", "卵", "ご飯・麺"],
        ingredients: [
            { name: "炊きたてのご飯", amount: "1膳" },
            { name: "新鮮な卵", amount: "1個" },
            { name: "醤油", amount: "適量" },
            { name: "青ネギ", amount: "少々" },
            { name: "かつお節", amount: "少々" },
        ],
        steps: [
            {
                text: "お茶碗に炊きたてのご飯を盛ります。熱々がポイントです。",
                image: "/images/steps/tkg_step1.png"
            },
            {
                text: "別の小鉢で卵を割り、醤油を少し垂らして軽く溶きます（お好みで白身のドロっと感を切るように）。",
                image: "/images/steps/tkg_step2.png"
            },
            {
                text: "ご飯の中央に窪みを作り、卵液を回しかけます。青ネギやかつお節をトッピングして完成！",
                image: "/images/steps/tkg_step3.png"
            }
        ],
        tips: "ごま油を数滴垂らすと風味が増してさらに美味しくなります。"
    },
    {
        id: "miso-soup",
        title: "5分でできる即席わかめ味噌汁",
        description: "お湯と基本的な調味料だけで作れる、最も簡単な味噌汁です。具材は乾燥わかめと豆腐で包丁いらず。",
        time: "5分",
        calories: "45kcal",
        cost: "約30円",
        videoThumb: "/images/miso_soup_hero.png",
        keywords: ["簡単", "節約", "野菜"],
        ingredients: [
            { name: "水", amount: "400ml" },
            { name: "顆粒和風だし", amount: "小さじ1" },
            { name: "乾燥わかめ", amount: "小さじ2" },
            { name: "豆腐", amount: "1/4丁" },
            { name: "味噌", amount: "大さじ1.5" },
        ],
        steps: [
            {
                text: "小鍋に水と和風だしを入れて中火にかけ、煮立たせます。",
                image: "/images/steps/miso_soup_step1.png"
            },
            {
                text: "乾燥わかめと、さいの目に切った豆腐（または手で崩してもOK）を入れ、一煮立ちさせます。",
                image: "/images/steps/miso_soup_step2.png"
            },
            {
                text: "弱火にしてから味噌を溶き入れます。沸騰直前で火を止めるのが風味を残すコツです。",
                image: "/images/steps/miso_soup_step3.png"
            }
        ],
        tips: "味噌を入れたら沸騰させないように注意しましょう。"
    },
    {
        id: "cucumber-pickles",
        title: "きゅうりのポリ袋浅漬け",
        description: "包丁とポリ袋を使って、洗い物を増やさずに作れる簡単な箸休め。塩昆布の旨味だけで味が決まります。",
        time: "10分",
        calories: "25kcal",
        cost: "約50円",
        videoThumb: "/images/pickles_hero.png",
        keywords: ["簡単", "節約", "野菜", "作り置き"],
        ingredients: [
            { name: "きゅうり", amount: "2本" },
            { name: "塩昆布", amount: "ふたつまみ" },
            { name: "塩", amount: "ひとつまみ" },
            { name: "ごま油", amount: "小さじ1" },
            { name: "いりごま", amount: "適量" },
        ],
        steps: [
            {
                text: "きゅうりは麺棒などで軽く叩いてヒビを入れ、味が染み込みやすくします。",
                image: "/images/steps/pickles_step1.png"
            },
            {
                text: "食べやすい大きさの乱切りにします。",
                image: "/images/steps/pickles_step2.png"
            },
            {
                text: "ポリ袋にきゅうり、塩昆布、塩、ごま油を入れ、袋の上からよく揉み込みます。冷蔵庫で10分ほど置くと食べ頃です。",
                image: "/images/steps/pickles_step3.png"
            }
        ],
        tips: "叩くことで繊維が壊れ、短時間で味が馴染みます。"
    },
    {
        id: "veg-stir-fry",
        title: "シンプル野菜炒め",
        description: "短時間でできる定番の野菜料理です。様々な種類の野菜を使って栄養満点に仕上げます。",
        time: "10分",
        calories: "300kcal",
        cost: "約200円",
        videoThumb: "/images/veg_stirfry_hero.png",
        keywords: ["野菜", "簡単", "節約", "お肉", "炒め物", "夕食", "作り置き"],
        ingredients: [
            { name: "豚こま切れ肉", amount: "100g" },
            { name: "キャベツ", amount: "3枚" },
            { name: "人参", amount: "1/3本" },
            { name: "玉ねぎ", amount: "1/2個" },
            { name: "もやし", amount: "1/2袋" },
            { name: "醤油", amount: "大さじ1" },
            { name: "塩こしょう", amount: "少々" },
        ],
        steps: [
            {
                text: "野菜は食べやすい大きさに切ります。人参は火が通りにくいので薄切りにします。",
                image: "/images/steps/veg_stirfry_step1.png"
            },
            {
                text: "フライパンに油を引き、豚肉を炒めます。色が変わったら一度取り出しておくと硬くなりません。",
                image: "/images/steps/veg_stirfry_step2.png"
            },
            {
                text: "同じフライパンで野菜を炒め、火が通ったら肉を戻し入れ、調味料で味を整えて完成です。",
                image: "/images/steps/veg_stirfry_step3.png"
            }
        ],
        tips: "強火で短時間で炒めるとシャキッとした食感が残ります。"
    },
    {
        id: "minestrone",
        title: "野菜たっぷりミネストローネ",
        description: "様々な種類の野菜を煮込んで作る、栄養満点のイタリア風スープです。",
        time: "30分",
        calories: "200kcal",
        cost: "約250円",
        videoThumb: "/images/minestrone_hero.png",
        keywords: ["野菜", "洋食", "スープ", "トマト", "朝食", "作り置き"],
        ingredients: [
            { name: "トマト缶", amount: "1/2缶" },
            { name: "玉ねぎ", amount: "1/2個" },
            { name: "人参", amount: "1/2本" },
            { name: "セロリ", amount: "1/2本" },
            { name: "じゃがいも", amount: "1個" },
            { name: "コンソメ", amount: "1個" },
            { name: "水", amount: "400ml" },
        ],
        steps: [
            {
                text: "野菜は全て1cm角のさいの目に切ります。",
                image: "/images/steps/minestrone_step1.png"
            },
            {
                text: "鍋にオリーブオイルを熱し、玉ねぎが透き通るまで炒め、他の野菜も加えて軽く炒めます。",
                image: "/images/steps/minestrone_step2.png"
            },
            {
                text: "水、トマト缶、コンソメを加え、野菜が柔らかくなるまで20分ほど煮込みます。",
                image: "/images/steps/minestrone_step3.png"
            }
        ],
        tips: "ベーコンを加えるとコクが出てさらに美味しくなります。"
    },
    {
        id: "veg-marinade",
        title: "野菜の和風さっぱりマリネ",
        description: "キュウリ、パプリカ、大根など、生で食べられる野菜をさっぱりとした液に漬け込みます。",
        time: "15分",
        calories: "60kcal",
        cost: "約150円",
        videoThumb: "/images/veg_marinade_hero.png",
        keywords: ["野菜", "簡単", "さっぱり", "作り置き", "副菜", "常備菜"],
        ingredients: [
            { name: "きゅうり", amount: "1本" },
            { name: "パプリカ（黄）", amount: "1/2個" },
            { name: "大根", amount: "5cm" },
            { name: "酢", amount: "大さじ3" },
            { name: "砂糖", amount: "大さじ1" },
            { name: "オリーブオイル", amount: "大さじ1" },
            { name: "塩", amount: "少々" },
        ],
        steps: [
            {
                text: "野菜は拍子木切りや乱切りなど、食感を楽しめる大きさに切ります。",
                image: "/images/steps/veg_marinade_step1.png"
            },
            {
                text: "ボウルに調味料を全て入れ、砂糖が溶けるまでよく混ぜ合わせます。",
                image: "/images/steps/veg_marinade_step2.png"
            },
            {
                text: "切った野菜を漬け込み、冷蔵庫で冷やします。時間が経つほど味が馴染みます。",
                image: "/images/steps/veg_marinade_step3.png"
            }
        ],
        tips: "レモン汁を加えるとより爽やかな風味になります。"
    },
    {
        id: "pork-cabbage-steam",
        title: "豚バラとキャベツのレンジ蒸し",
        description: "キャベツと豚肉を重ねてチンするだけでできる、ヘルシーで簡単なメインおかず。ポン酢でさっぱりと。",
        time: "10分",
        calories: "380kcal",
        cost: "約250円",
        videoThumb: "/images/pork_cabbage_steam_hero.png",
        keywords: ["お肉", "野菜", "簡単", "レンジで簡単", "豚肉", "キャベツ", "夕食"],
        ingredients: [
            { name: "豚バラ薄切り肉", amount: "150g" },
            { name: "キャベツ", amount: "1/4個" },
            { name: "酒", amount: "大さじ1" },
            { name: "塩こしょう", amount: "少々" },
            { name: "ポン酢", amount: "適量" },
            { name: "小ネギ", amount: "適量" },
        ],
        steps: [
            {
                text: "キャベツはざく切り、豚肉は5cm幅に切ります。",
                image: "/images/steps/pork_cabbage_steam_step1.png"
            },
            {
                text: "耐熱容器にキャベツと豚肉を交互に重ね入れ、酒を回しかけ、塩こしょうを振ります。",
                image: "/images/steps/pork_cabbage_steam_step2.png"
            },
            {
                text: "ふんわりとラップをし、600Wのレンジで5〜6分加熱します。火が通ったらポン酢と小ネギをかけて完成。",
                image: "/images/steps/pork_cabbage_steam_step3.png"
            }
        ],
        tips: "もやしを加えても美味しくボリュームアップできます。"
    },
    {
        id: "microwave-steamed-chicken",
        title: "レンジで簡単！鶏むね肉のよだれ鶏風",
        description: "電子レンジでしっとりと仕上げた鶏むね肉に、ピリ辛のタレをかけた食欲そそる一品です。",
        time: "12分",
        calories: "280kcal",
        cost: "約150円",
        videoThumb: "/images/steamed_chicken_hero.png",
        keywords: ["お肉", "簡単", "節約", "レンジで簡単", "鶏肉", "副菜", "作り置き"],
        ingredients: [
            { name: "鶏むね肉", amount: "1枚" },
            { name: "砂糖", amount: "小さじ1/2" },
            { name: "酒", amount: "大さじ1" },
            { name: "長ネギ", amount: "10cm" },
            { name: "醤油", amount: "大さじ2" },
            { name: "酢", amount: "大さじ1" },
            { name: "砂糖", amount: "大さじ1" },
            { name: "ラー油", amount: "小さじ1" },
        ],
        steps: [
            {
                text: "鶏むね肉はフォークで数箇所穴を開け、砂糖と酒を揉み込みます。",
                image: "/images/steps/steamed_chicken_step1.png"
            },
            {
                text: "耐熱皿に入れてラップをし、600Wのレンジで3分加熱、裏返して2分加熱し、そのまま余熱で火を通します。",
                image: "/images/steps/steamed_chicken_step2.png"
            },
            {
                text: "みじん切りにした長ネギと調味料を混ぜてタレを作り、そぎ切りにした鶏肉にかけます。",
                image: "/images/steps/steamed_chicken_step3.png"
            }
        ],
        tips: "余熱で火を通すことで、パサつかずしっとり仕上がります。"
    },
    {
        id: "tofu-onion-sauce",
        title: "絹豆腐のネギ塩あんかけ",
        description: "とろーりとしたネギ塩あんをかけた、体が温まる豆腐レシピです。あと一品欲しい時に。",
        time: "8分",
        calories: "120kcal",
        cost: "約50円",
        videoThumb: "/images/tofu_onion_hero.png",
        keywords: ["簡単", "節約", "副菜", "レンジで簡単", "豆腐", "ヘルシー"],
        ingredients: [
            { name: "絹ごし豆腐", amount: "1丁" },
            { name: "長ネギ", amount: "1/2本" },
            { name: "鶏ガラスープの素", amount: "小さじ1" },
            { name: "水", amount: "100ml" },
            { name: "片栗粉", amount: "小さじ2" },
            { name: "ごま油", amount: "小さじ1" },
            { name: "塩", amount: "少々" },
        ],
        steps: [
            {
                text: "豆腐は水気を切っておきます。長ネギは小口切りにします。",
                image: "/images/steps/tofu_onion_step1.png"
            },
            {
                text: "豆腐を耐熱皿に乗せ、600Wのレンジで2分ほど温めます。",
                image: "/images/steps/tofu_onion_step2.png"
            },
            {
                text: "小鍋（またはレンジ）で水、鶏ガラスープ、長ネギ、塩、水溶き片栗粉を入れてとろみがつくまで加熱し、ごま油を加えて豆腐にかけます。",
                image: "/images/steps/tofu_onion_step3.png"
            }
        ],
        tips: "あんかけに生姜を加えるとさらに体が温まります。"
    },
    {
        id: "pork-white-cabbage-range",
        title: "豚バラと白菜のレンジ蒸し（ポン酢がけ）",
        description: "白菜と豚バラ肉を重ねてレンジで加熱するだけの、ヘルシーで簡単なミルフィーユ蒸しです。",
        time: "15分",
        calories: "350kcal",
        cost: "約200円",
        videoThumb: "/images/pork_white_cabbage_range_hero.png",
        keywords: ["お肉", "野菜", "簡単", "レンジで簡単", "豚肉", "白菜", "夕食"],
        ingredients: [
            { name: "白菜", amount: "1/8個" },
            { name: "豚バラ薄切り肉", amount: "150g" },
            { name: "酒", amount: "大さじ1" },
            { name: "塩", amount: "少々" },
            { name: "ポン酢", amount: "適量" },
            { name: "小ネギ", amount: "適量" },
        ],
        steps: [
            {
                text: "白菜は一口大の削ぎ切りにし、豚肉は4〜5cm長さに切ります。",
                image: "/images/steps/pork_white_cabbage_range_step1.png"
            },
            {
                text: "耐熱ボウルに白菜と豚肉を交互に重ね入れ、酒と塩を振ります。",
                image: "/images/steps/pork_white_cabbage_range_step2.png"
            },
            {
                text: "ふんわりとラップをし、600Wのレンジで8分ほど加熱します。火が通ったらポン酢と小ネギをかけて完成。",
                image: "/images/steps/pork_white_cabbage_range_step3.png"
            }
        ],
        tips: "白菜の芯の部分を下にすると火が通りやすくなります。"
    },
    {
        id: "cheese-mapo-tofu-don",
        title: "とろけるチーズのレンジ麻婆豆腐丼",
        description: "本格的な調理工程なしで、簡単に作れる麻婆豆腐丼です。ひき肉とチーズの相性が抜群！",
        time: "7分",
        calories: "500kcal",
        cost: "約300円",
        videoThumb: "/images/cheese_mapo_tofu_don_hero.png",
        keywords: ["ご飯・麺", "お肉", "簡単", "レンジで簡単", "丼もの", "豆腐", "ランチ"],
        ingredients: [
            { name: "ご飯", amount: "1膳" },
            { name: "豚ひき肉", amount: "80g" },
            { name: "木綿豆腐", amount: "150g" },
            { name: "ピザ用チーズ", amount: "適量" },
            { name: "焼肉のたれ", amount: "大さじ2" },
            { name: "豆板醤", amount: "小さじ1/2" },
            { name: "小ネギ", amount: "適量" },
        ],
        steps: [
            {
                text: "耐熱ボウルにひき肉、焼肉のたれ、豆板醤を入れ、よく混ぜ合わせます。",
                image: "/images/steps/cheese_mapo_tofu_don_step1.png"
            },
            {
                text: "1.5cm角に切った豆腐を加えて軽く混ぜ、ふんわりラップをして600Wのレンジで4分加熱します。",
                image: "/images/steps/cheese_mapo_tofu_don_step2.png"
            },
            {
                text: "一度取り出して混ぜ、チーズを乗せて再度ラップをし、チーズが溶けるまで1分ほど加熱します。ご飯に乗せて完成。",
                image: "/images/steps/cheese_mapo_tofu_don_step3.png"
            }
        ],
        tips: "焼肉のたれを使うことで、誰でも失敗なく味が決まります。"
    },
    {
        id: "infinite-bean-sprouts",
        title: "包丁いらず！レンジで作る無限もやし",
        description: "もやしをごま油と中華だしで和える、非常に手軽な副菜です。あと一品に最適で、箸が止まらない美味しさ。",
        time: "5分",
        calories: "80kcal",
        cost: "約30円",
        videoThumb: "/images/infinite_bean_sprouts_hero.png",
        keywords: ["野菜", "簡単", "節約", "レンジで簡単", "副菜", "もやし", "作り置き"],
        ingredients: [
            { name: "もやし", amount: "1袋" },
            { name: "ごま油", amount: "大さじ1" },
            { name: "鶏ガラスープの素", amount: "小さじ1/2" },
            { name: "醤油", amount: "小さじ1/2" },
            { name: "いりごま", amount: "大さじ1" },
            { name: "塩こしょう", amount: "少々" },
        ],
        steps: [
            {
                text: "もやしはサッと洗って水気を切ります。",
                image: "/images/steps/infinite_bean_sprouts_step1.png"
            },
            {
                text: "耐熱ボウルに入れてふんわりラップをし、600Wのレンジで3分加熱します。",
                image: "/images/steps/infinite_bean_sprouts_step2.png"
            },
            {
                text: "水気を切り、温かいうちにごま油、調味料、いりごまを加えてよく和えれば完成。",
                image: "/images/steps/infinite_bean_sprouts_step3.png"
            }
        ],
        tips: "豆板醤を少し加えてピリ辛にするのもおすすめです。"
    }
];
