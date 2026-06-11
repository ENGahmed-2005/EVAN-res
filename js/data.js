// ============================================================
// js/data.js — Static Menu Data (30 Items, 7 Categories)
// ============================================================

const MENU = {
  categories: [
    { id: 'all',         label: 'الكل',             icon: '🍽️' },
    { id: 'eastern',     label: 'مأكولات شرقية',    icon: '🥙' },
    { id: 'western',     label: 'مأكولات غربية',    icon: '🍔' },
    { id: 'grills',      label: 'مشويات',            icon: '🔥' },
    { id: 'hot_drinks',  label: 'مشروبات ساخنة',    icon: '☕' },
    { id: 'cold_drinks', label: 'مشروبات باردة',    icon: '🧃' },
    { id: 'desserts',    label: 'حلويات',            icon: '🍰' },
  ],
  items: [
    // ── EASTERN ──────────────────────────────────────────────
    { id:'mansaf',   name:'منسف أردني أصيل',    desc:'لحم غنم طري مع الأرز البسمتي والجميد الأصلي، يقدم مع الشراك',       price:58, category:'eastern',     badge:'الأكثر طلباً', img:'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80' },
    { id:'kabsa',    name:'كبسة دجاج سعودية',   desc:'أرز بسمتي مع الدجاج المشوي والبهارات الخليجية الأصيلة',             price:42, category:'eastern',                           img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' },
    { id:'maqlouba', name:'مقلوبة فلسطينية',    desc:'أرز بالباذنجان والقرنبيط واللحم، مع اللبن والسلطة',                 price:48, category:'eastern',     badge:'الأصيل',       img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80' },
    { id:'shawarma', name:'شاورما لحم فاخرة',   desc:'لحم عجل مشوي على السيخ مع الصلصة السرية والخضار الطازجة',           price:28, category:'eastern',                           img:'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80' },
    { id:'falafel',  name:'فلافل نابلسي',        desc:'فلافل مقرمشة بالطعمية الخضراء مع الطحينة والمخللات',                price:18, category:'eastern',                           img:'https://images.unsplash.com/photo-1593001872095-7d5b3868fb1d?w=400&q=80' },
    { id:'hummus',   name:'حمص بالزيت والثوم',  desc:'حمص ناعم مع الزيت الحار وبهارات البيت وخبز التنور',                 price:16, category:'eastern',                           img:'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&q=80' },
    // ── WESTERN ──────────────────────────────────────────────
    { id:'burger',   name:'برغر لحم كلاسيك',    desc:'لحم بقري 200غ مشوي مع جبنة شيدر وخضار طازجة',                      price:32, category:'western',                           img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
    { id:'pizza',    name:'بيتزا مارغريتا',      desc:'عجينة إيطالية مع صلصة الطماطم الطازجة وجبنة موزاريلا',             price:34, category:'western',                           img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80' },
    { id:'pasta',    name:'باستا كريمة الدجاج',  desc:'فيتوتشيني بصدر دجاج وصلصة كريمة بالثوم والبهارات الإيطالية',       price:30, category:'western',                           img:'https://images.unsplash.com/photo-1545234405-2f13aedf4e67?w=400&q=80' },
    { id:'wings',    name:'أجنحة الدجاج الحارة', desc:'أجنحة دجاج مقرمشة بصلصة البافالو الحارة مع صلصة الرانش',           price:26, category:'western',     badge:'جديد',         img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80' },
    // ── GRILLS ───────────────────────────────────────────────
    { id:'mix_grill',name:'مشاوي مشكلة للشخصين', desc:'كباب + شيش طاووق + ريش خروف مشوية مع الأرز والمقبلات',             price:85, category:'grills',      badge:'للشخصين',      img:'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&q=80' },
    { id:'kebab',    name:'كباب لحم حلبي',        desc:'كباب لحم طازج متبل بالبهارات الحلبية الأصيلة مشوي على الفحم',       price:38, category:'grills',                            img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80' },
    { id:'taouk',    name:'شيش طاووق',             desc:'مكعبات صدر دجاج متبلة باللبن والثوم والليمون مشوية',               price:34, category:'grills',                            img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&q=80' },
    { id:'ribs',     name:'ضلوع غنم مشوية',        desc:'ضلوع خروف نيوزيلندي متبلة بعصير الليمون والأعشاب مشوية بالفحم',   price:65, category:'grills',      badge:'مميز',          img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80' },
    // ── HOT DRINKS ───────────────────────────────────────────
    { id:'arabic_coffee', name:'قهوة عربية بالهيل', desc:'قهوة عربية مع الهيل والزعفران في دلة نحاسية أصيلة',               price:8,  category:'hot_drinks',                        img:'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80' },
    { id:'cappuccino',    name:'كابتشينو إيطالي',    desc:'إسبريسو مزدوج مع حليب مبخر ورغوة ناعمة ورشة القرفة',              price:14, category:'hot_drinks',                        img:'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80' },
    { id:'tea_mint',      name:'شاي نعناع وهيل',     desc:'شاي أسود فاخر مع أوراق النعناع الطازجة والهيل والسكر',             price:7,  category:'hot_drinks',                        img:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80' },
    { id:'latte',         name:'لاتيه الكراميل',      desc:'إسبريسو مع حليب مبخر وصلصة الكراميل الذهبية والكريمة المخفوقة',   price:16, category:'hot_drinks',  badge:'مفضل',         img:'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&q=80' },
    { id:'hot_choc',      name:'شوكولاتة ساخنة',     desc:'مزيج الكاكاو الداكن مع الحليب والكريمة المخفوقة ورشة جوزة الطيب', price:13, category:'hot_drinks',                        img:'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80' },
    // ── COLD DRINKS ──────────────────────────────────────────
    { id:'mojito',   name:'موهيتو نعناع وليمون',  desc:'عصير ليمون طازج مع النعناع والمياه الغازية والثلج المجروش',          price:14, category:'cold_drinks',                       img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80' },
    { id:'lemonade', name:'عصير ليمون بالنعناع',  desc:'ليمون طازج معصور لحظياً مع السكر والنعناع والثلج',                   price:10, category:'cold_drinks',                       img:'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=400&q=80' },
    { id:'mango',    name:'عصير مانجو طازج',       desc:'مانجو ألفونسو مجمدة ممزوجة مع الحليب والفانيليا',                    price:13, category:'cold_drinks',                       img:'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80' },
  
    // ── DESSERTS ─────────────────────────────────────────────
    { id:'knafeh',   name:'كنافة نابلسية بالجبنة', desc:'كنافة أصيلة بعجينة الشعيرية وجبنة نابلس مع القطر والفستق الحلبي',  price:18, category:'desserts',    badge:'أصيل',         img:'https://images.unsplash.com/photo-1579888944880-d98341245702?w=400&q=80' },
    { id:'baklava',  name:'بقلاوة بالفستق',         desc:'طبقات من العجينة الرقيقة مع الفستق الحلبي والعسل والقطر',            price:14, category:'desserts',                          img:'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&q=80' },
    { id:'cake',     name:'كيكة الشوكولاتة',        desc:'كيكة داكنة بالشوكولاتة البلجيكية مع كريمة الغانش والتوت',           price:20, category:'desserts',                          img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80' },
    { id:'umali',    name:'أم علي',                  desc:'حلوى مصرية دافئة بالعجين والمكسرات والكريمة والقشطة',               price:16, category:'desserts',                          img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80' },
    { id:'muhallab', name:'مهلبية بالزعفران',        desc:'مهلبية ناعمة بالحليب والزعفران ومياه الورد والفستق المطحون',         price:14, category:'desserts',                          img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80' },
  ]
};
