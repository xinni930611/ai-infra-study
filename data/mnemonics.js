// Memory hints for the vocabulary cards, keyed by the glossary term in data/plans.js:
// pron (syllables, IPA and stress), root (word origin or structure), hook (a way to
// remember it), and optional daily (everyday usage) and link (ties to ML and code).
// Shown from the 💡 button on a card's back; opening one marks the word as hard.
window.STUDY_MNEMONICS = {
  "除法（division）": {
    "pron": "di · vi · sion，/dɪˈvɪʒən/，重音在 VI，sion 读 /ʒən/，近似“迪-VI-任”。",
    "root": "来自拉丁语 dividere“分开”，-sion 是名词后缀；动词 divide，被除数 dividend、除数 divisor 都是一家。",
    "hook": "除法就是把东西 divide（分）开：12 ÷ 3 读 twelve divided by three，把 12 分成 3 份。",
    "daily": "division of labor（分工）；公司的 division 是“事业部”，也是分出来的一块。",
    "link": "Python 的 `/` 叫 true division，`//` 叫 floor division；除以 0 抛 `ZeroDivisionError`；`torch.div` 就是 divide。"
  },
  "被除数（dividend）": {
    "pron": "div · i · dend，/ˈdɪvɪdend/，重音在 DIV，近似“DIV-一-den德”。",
    "root": "来自拉丁语 dividendum“要被分的东西”，-end 是拉丁语动形词结尾，表示“要被……的”。",
    "hook": "-end 记成“被”：dividend 被分，divisor 去分。同样的 -end 还有 addend（被加上的）、subtrahend（被减去的）。",
    "daily": "股息也叫 dividend，是公司拿出来“分”的利润；pay dividends（日后见回报）。",
    "link": "`divmod(13, 3)` 里 13 是 dividend，返回 (4, 1)，即商和余数。"
  },
  "除数（divisor）": {
    "pron": "di · vi · sor，/dɪˈvaɪzər/，重音在 VI 读 vai，近似“迪-VAI-zer”；注意 division 的 vi 读 /vɪ/。",
    "root": "拉丁语 divisor“分的人”，-or 表示做动作的人或物，和 actor、editor 的 -or 一样。",
    "hook": "-or 是主动干活的：divisor 去分，dividend 被分。12 ÷ 3 里的 3 决定分成几份。",
    "daily": "日常很少单用，最常见于 greatest common divisor（最大公约数）。",
    "link": "除数可能为 0 时代码常加 `eps`，比如 `nn.LayerNorm` 除以 √(var + eps)；Python 除以 0 报 division by zero。"
  },
  "商（quotient）": {
    "pron": "quo · tient，/ˈkwoʊʃənt/，重音在 QUO，tient 读 /ʃənt/，近似“KWO-shent”。",
    "root": "来自拉丁语 quotiens“多少次”，词根 quot“多少”；quota（配额）也来自 quot。",
    "hook": "商回答的就是“12 里有多少个 3”，正是 quot“多少”；quota 是“分到多少”。",
    "daily": "IQ 是 intelligence quotient（智商），“商”就是 quotient；EQ 情商同理。",
    "link": "Python 的 `//` 求商，`divmod(13, 3)` 返回 (quotient, remainder) 即 (4, 1)。"
  },
  "余数（remainder）": {
    "pron": "re · main · der，/rɪˈmeɪndər/，重音在 MAIN，近似“瑞-MAIN-der”。",
    "root": "remain“留下、剩下” + -er；remain 来自拉丁语 remanere：re- 向后 + manere 停留。",
    "hook": "分完之后 remain（剩下）的那点就是 remainder：13 个苹果分给 3 人，每人 4 个，剩下 1 个。",
    "daily": "for the remainder of the day（当天剩下的时间）；remains 是“遗迹、遗体”。",
    "link": "Python 的 `%` 取余，叫 modulo；PyTorch 有 `torch.remainder`；`n % batch_size` 就是最后一个 batch 剩几条。"
  },
  "分子（numerator）": {
    "pron": "nu · mer · a · tor，/ˈnuːməreɪtər/，重音在 NU，近似“NU-么-瑞-ter”。",
    "root": "来自拉丁语 numerare“数数”，numer 就是“数”，和 number、numeral 同根；-ator 表示“做动作的”。",
    "hook": "分母给分数起名字（四分之一），分子负责数有几个：three quarters 里的 three。口诀：Numerator = Number，在上面数个数。",
    "daily": "numerous（众多的）、innumerable（数不清的）同根，日常常见。",
    "link": "softmax 的分子是 exp(当前 logit)；代码里常缩写成 `num`，和 `denom` 配对。"
  },
  "分母（denominator）": {
    "pron": "de · nom · i · na · tor，/dɪˈnɑːmɪneɪtər/，重音在 NOM，近似“迪-NAH-米-内-ter”。",
    "root": "nomin 来自拉丁语 nomen“名字”，和 nominate（提名）、noun（名词）同根。",
    "hook": "分母给分数“起名字”：3/4 叫 three quarters，3/5 叫 three fifths；分子 numerator 来自 number，负责数有几个。口诀：Denominator = Down，分母在下面。",
    "daily": "common denominator（共同点）；the lowest common denominator（迎合最低水平的大众口味）。",
    "link": "softmax 的分母是所有 exp(logit) 的和；代码里常缩写成 `denom`。"
  },
  "加法、减法与乘法（addition / subtraction / multiplication）": {
    "pron": "subtraction /səbˈtrækʃən/ 重音在 TRAC；mul · ti · pli · ca · tion，/ˌmʌltɪplɪˈkeɪʃən/，重音在 CA，近似“莫-踢-普里-KAY-shen”。",
    "root": "subtract = sub- 下 + tract 拉，拉走一部分；multiply = multi- 多 + plic 折，折出很多层。",
    "hook": "tract 同 tractor（拖拉机），减法就是拖走；multi 同 multi-head，乘法就是叠很多份。",
    "daily": "a new addition to the team（团队新成员）。",
    "link": "`torch.add`、`torch.sub`、`torch.mul`；矩阵乘法是 `torch.matmul` 或 `@`。"
  },
  "被加数与加数（augend / addend）": {
    "pron": "au · gend，/ˈɔːdʒend/，重音在 AU，近似“AW-jend”；ad · dend，/ˈædend/，重音在 AD，近似“AD-end”。",
    "root": "都是拉丁语动形词：augendum“要被增加的”，来自 augere“增加”；addendum“要被加上的”，来自 addere“加”。",
    "hook": "augend 和 augment（增强）同根，是被加大的那个；addend 是被加上去的那个。-end 都是“被……的”，同 dividend。",
    "daily": "addendum 是合同的“补充条款、附录”，就是 addend 的拉丁原形。",
    "link": "数据增强叫 data augmentation，和 augend 同根 aug“增加”。"
  },
  "被减数与减数（minuend / subtrahend）": {
    "pron": "min · u · end，/ˈmɪnjuend/，重音在 MIN，近似“MIN-优-end”；sub · tra · hend，/ˈsʌbtrəhend/，重音在 SUB，近似“SUB-椎-hend”。",
    "root": "minuend 来自拉丁语 minuendus“要被减小的”，minu 同 minus；subtrahend 来自 subtrahendum“要被拉走的”：sub- 下 + trah 拉。",
    "hook": "minuend 里有 minus，是被变小的那个；subtrahend 和 subtract 长得像，是被拉走的那个。",
    "daily": "两个词日常几乎不用；同根的 diminish（减少）很常见。",
    "link": "`torch.sub(a, b)` 算 a − b：a 是 minuend，b 是 subtrahend。"
  },
  "被乘数与乘数（multiplicand / multiplier）": {
    "pron": "mul · ti · pli · cand，/ˌmʌltɪplɪˈkænd/，重音在 CAND；multiplier /ˈmʌltɪplaɪər/ 重音在 MUL，近似“MUL-踢-普来-er”。",
    "root": "multiplicand 来自拉丁语 multiplicandus“要被乘的”，-and 同 -end 表“被”；multiplier 是 multiply + -er。",
    "hook": "-and/-end 被动，-er/-or 主动：multiplicand 被乘，multiplier 去乘，同 dividend 与 divisor。",
    "daily": "multiplier effect（乘数效应）。",
    "link": "`LambdaLR` 的函数返回一个 multiplicative factor 乘到初始学习率上，就是 lr multiplier。"
  },
  "和、差与积（sum / difference / product）": {
    "pron": "dif · fer · ence，/ˈdɪfərəns/，重音在 DIF，口语常吞成两音节“DIF-rence”；sum、product 很好读。",
    "root": "sum 来自拉丁语 summa“最高处、总数”，同 summit；product 来自 producere“产出”；difference 来自 differre“分开、不同”。",
    "hook": "sum 是加到顶（summit）的总数；product 是乘法“生产”出来的产物；difference 就是两数差多少。",
    "daily": "in sum（总之）；make a difference（产生影响）。",
    "link": "`torch.sum`、`torch.prod`、`torch.diff`；点积 dot product 是逐元素积再求和，即 `torch.dot`。"
  },
  "分数（fraction）": {
    "pron": "frac · tion，/ˈfrækʃən/，重音在 FRAC，近似“FRAK-shen”。",
    "root": "来自拉丁语 frangere“打碎”，过去分词 fractus；同根 fracture（骨折）、fragment（碎片）、fragile（易碎）。",
    "hook": "分数就是把 1 打碎后的几块：3/4 是打成四块拿三块。fraction 和 fragment 都是碎块。",
    "daily": "a fraction of the cost（只要一小部分成本）；in a fraction of a second（一眨眼）。",
    "link": "Python 的 `fractions.Fraction(3, 4)` 做精确分数运算；`torch.frac` 取小数部分。"
  },
  "小数与小数点（decimal / decimal point）": {
    "pron": "dec · i · mal，/ˈdesɪməl/，重音在 DEC，c 读 s，近似“DES-一-谋”。",
    "root": "来自拉丁语 decimus“第十”，dec 是“十”，同 decade（十年）；decimal 本义“十进制的”。",
    "hook": "decimal 就是十进制：小数点后每一位都是前一位的十分之一。记住 decade 十年，就记住 dec 是十。",
    "daily": "保留两位小数说 round to two decimal places；decimal place 就是小数位。",
    "link": "Python 的 `decimal.Decimal` 做精确十进制运算，避开 0.1 + 0.2 不等于 0.3 这类浮点误差。"
  },
  "百分比与百分点（percentage / percentage point）": {
    "pron": "per · cent · age，/pərˈsentɪdʒ/，重音在 CENT，近似“per-SEN-提几”。",
    "root": "percent 来自拉丁语 per centum“每一百”：per 每，cent 百，同 century、cent（美分）；-age 是名词后缀。",
    "hook": "per cent 就是“每一百里有几个”；percentage point 是刻度上的点，80% 到 85% 是挪了 5 个点。",
    "daily": "a small percentage of users（一小部分用户）；per 在 per hour、per person 里也是“每”。",
    "link": "准确率涨 5 percentage points（常缩写 pp）是绝对差，吞吐“提升 5%”是相对值；tokens per second 的 per 也是“每”。"
  },
  "倒数（reciprocal）": {
    "pron": "re · ci · pro · cal，/rɪˈsɪprəkəl/，重音在 SIP，近似“瑞-SIP-若-扣”。",
    "root": "来自拉丁语 reciprocus“来回往复”：re- 往回，pro- 向前。",
    "hook": "倒数就是一来一回：3/4 倒过来是 4/3，再倒一次又回到 3/4，分子分母对调。",
    "daily": "reciprocal tariffs（对等关税）：你收我多少我收你多少，也是“对调”；动词 reciprocate 是“以同样方式回报”。",
    "link": "`torch.reciprocal(x)` 算 1/x；`torch.rsqrt` 的 r 就是 reciprocal，LLaMA 的 RMSNorm 用它算 1/√x。口语里想不起来就说 one over x。"
  },
  "相反数（opposite / additive inverse）": {
    "pron": "op · po · site，/ˈɑːpəzɪt/，重音在 OP，近似“AH-破-zit”；additive /ˈædətɪv/ 重音在 AD。",
    "root": "opposite 来自拉丁语 oppositus“放在对面的”：ob- 对着 + ponere 放；additive inverse 即“加法上的逆元”。",
    "hook": "3 和 −3 隔着 0 面对面（opposite），相加回到 0；倒数 reciprocal 则是 multiplicative inverse，相乘回到 1。",
    "daily": "quite the opposite（恰恰相反）。",
    "link": "`torch.neg(x)` 就是 -x；−3 读 negative three 或 minus three。"
  },
  "整除、因数与倍数（divisible / factor / multiple）": {
    "pron": "di · vis · i · ble，/dɪˈvɪzəbəl/，重音在 VIS，近似“迪-VIZ-额-bo”；multiple /ˈmʌltɪpəl/ 重音在 MUL。",
    "root": "divisible = divide + -ible“能被……的”；factor 来自拉丁语 facere“做”，同 factory；multiple 的 -ple 是“倍”，同 triple。",
    "hook": "factor 是“制造”出 12 的原料：3 × 4 做出 12；multiple 是翻了好几倍，triple 三倍，multiple 多倍。",
    "daily": "a key factor（关键因素）；multiple choice（多选题）。",
    "link": "nanoGPT 把 vocab_size 补到 a multiple of 64，矩阵乘更快；判断整除写 `n % 64 == 0`。"
  },
  "最大公约数与最小公倍数（greatest common divisor / least common multiple，GCD / LCM）": {
    "pron": "词都常见，注意 divisor 读 /dɪˈvaɪzər/，重音在 VI 读 vai；multiple 读 /ˈmʌltɪpəl/，重音在 MUL。",
    "root": "逐字直译：greatest 最大 + common 公共 + divisor 约数；least 最小 + common 公共 + multiple 倍数。约数也叫 factor，所以 GCD 又叫 GCF。",
    "hook": "中英一一对应，按中文顺序拼就行。12 和 18：共同的 divisor 最大是 6，共同的 multiple 最小是 36。",
    "link": "Python 的 `math.gcd`、`math.lcm`（3.9 起）；求 GCD 的辗转相除法叫 Euclidean algorithm，以古希腊数学家 Euclid 命名。"
  },
  "质数与合数（prime number / composite number）": {
    "pron": "com · pos · ite，/kəmˈpɑːzɪt/，重音在 POS，近似“肯-PAH-zit”；prime 读 /praɪm/，近似“普赖姆”。",
    "root": "prime 来自拉丁语 primus“第一”，同 primary；composite 来自 compositus“放在一起的”：com- 一起 + ponere 放，同 compose、component。",
    "hook": "质数是最原始（prime）的砖块，不能再拆；合数是用质数组合（compose）起来的，12 = 2 × 2 × 3。",
    "daily": "prime time（黄金时段）；prime minister（首相，即“第一大臣”）。",
    "link": "数据库的复合主键叫 composite key；RSA 加密依赖大合数难以分解成质数。"
  },
  "奇数与偶数（odd number / even number）": {
    "pron": "两个词都短：odd /ɑːd/，近似“阿德”；even /ˈiːvən/，重音在 E，近似“EE-文”。",
    "root": "even 来自古英语 efen“平的、相等的”；odd 来自古诺尔斯语 oddi“第三个、奇数”，本义三个里落单的那一个。",
    "hook": "偶数能平分两半，左右 even（相等）；奇数总多出 1 个，是 the odd one out。odd 还有“奇怪”义，正对中文“奇”。",
    "daily": "an odd question（奇怪的问题）；break even（不赚不亏）。",
    "link": "判断奇偶用 `n % 2`；原版 Transformer 的正弦位置编码：偶数维用 sin，奇数维用 cos。"
  },
  "整数（integer）": {
    "pron": "in · te · ger，/ˈɪntɪdʒər/，重音在 IN，g 读 /dʒ/，近似“IN-踢-jer”。",
    "root": "拉丁语 integer“完整的、未被触碰的”：in- 不 + tag（tangere 触碰）；同根 entire、integral、integrity。",
    "hook": "整数是没被切碎的完整数，中文“整”正对 integer 的“完整”；integrity（完整、正直）也是完好无损。",
    "daily": "integrity（诚信、正直）；integrate（整合）。",
    "link": "`int` 是 integer 的缩写；量化里 INT8、INT4 指 8 位、4 位整数；`torch.long` 就是 `torch.int64`。"
  },
  "正数与负数（positive number / negative number）": {
    "pron": "pos · i · tive，/ˈpɑːzətɪv/，重音在 POS，近似“PAH-z-tiv”；negative /ˈneɡətɪv/ 重音在 NEG。",
    "root": "positive 来自拉丁语 positivus“设定的、明确的”，pos 是“放”；negative 来自 negare“否认”，同 negate。",
    "hook": "positive 是肯定，negative 是否定：检测 positive 是阳性，negative 是阴性，正负就是“是”与“不是”。",
    "daily": "test positive（检测呈阳性）；stay positive（保持乐观）。",
    "link": "分类指标的 true positive、false negative；`torch.relu` 只让正数通过。"
  },
  "有理数与无理数（rational number / irrational number）": {
    "pron": "ra · tion · al，/ˈræʃənəl/，重音在 RA，近似“RASH-额-诺”；ir · ra · tion · al，/ɪˈræʃənəl/，重音也在 RA。",
    "root": "rational 来自拉丁语 ratio“计算、比例、理性” + -al；ir- 是 in- 在 r 前的变体，表否定，同 irregular。",
    "hook": "核心是 ratio（比）：rational number 就是能写成两整数之比的数。中文“有理”取的是“理性”义，按 ratio 记成“可比数”更好懂。",
    "daily": "a rational decision（理性的决定）。",
    "link": "`fractions.Fraction` 能精确表示有理数；√2、π 是无理数，float 只能近似，`math.pi` 就是近似值。"
  },
  "实数（real number）": {
    "pron": "real /ˈriːəl/，重音在 REE，美式读成一个半音节，近似“REE-欧”；number 很好读。",
    "root": "real 来自晚期拉丁语 realis“实际的”，res 是“事物”；real number 是相对虚数 imaginary number 而言的。",
    "hook": "中文“实”对 real，“虚”对 imaginary：一个真实，一个想象，合起来成复数 complex number。",
    "daily": "get real（现实点）；real estate（房地产）。",
    "link": "论文里 x ∈ ℝᵈ 的 ℝ 就是 real numbers；RoPE 可以用复数实现，`torch.view_as_real` 把复数张量拆回实部和虚部。"
  },
  "平方与立方（square / cube）": {
    "pron": "square /skwer/ 和 cube /kjuːb/ 都是单音节；cube 读起来像字母 Q 加 b，squared 读 /skwerd/。",
    "root": "square 经古法语来自拉丁语 quadra“四方”，同 quarter、quad；cube 来自希腊语 kybos“骰子”。",
    "hook": "x² 是边长 x 的正方形（square）面积，x³ 是骰子一样的立方体（cube）体积，所以读 x squared、x cubed。",
    "daily": "back to square one（从头再来）；ice cube（冰块）；Rubik's Cube（魔方）。",
    "link": "均方误差 mean squared error 即 `nn.MSELoss`；`torch.square(x)` 算 x²，立方写 `x ** 3`。"
  },
  "平方根（square root）": {
    "pron": "两个词都简单：root /ruːt/，近似“如特”，美式也有人读 /rʊt/。",
    "root": "root 本义植物的“根”；拉丁语 radix“根”给了 radical（根式、根号）。square root 即“平方的根”。",
    "hook": "把 9 看成长出来的树，3 是它的根，3 平方又长回 9；cube root 是立方根，nth root 是 n 次方根。",
    "daily": "root cause（根本原因）；grassroots（草根、基层）。",
    "link": "`torch.sqrt` 的 sqrt 就是 square root；注意力除以 `math.sqrt(d_k)`；`torch.rsqrt` 是 reciprocal square root。"
  },
  "幂、底数与指数（power / base / exponent）": {
    "pron": "ex · po · nent，/ɪkˈspoʊnənt/，重音在 PO，近似“一克斯-PO-嫩特”；power、base 很好读。",
    "root": "exponent 来自拉丁语 exponere“放出来、摆出来”：ex- 出 + ponere 放；base 是“底座”，power 是“力量”。",
    "hook": "2³ 里 base 2 坐在底座上，exponent 3 被“放出来”挂在右上角；读 two to the power of three，幂就是 power。",
    "daily": "exponent 还指“倡导者”，a leading exponent of（……的主要倡导者）。",
    "link": "Python 的 `**`、`pow()` 和 `torch.pow`；RoPE 的频率底数 10000 在 HF 配置里叫 `rope_theta`。"
  },
  "四舍五入（rounding）": {
    "pron": "roun · ding，/ˈraʊndɪŋ/，重音在 ROUN，近似“ROWN-丁”。",
    "root": "round 本义“圆的”，经古法语来自拉丁语 rotundus“圆的”，和 rotate 同源；取整就是把零碎的数“磨圆”。",
    "hook": "round number 就是整齐的整数：把 2.6 磨圆成 3。完整说法 round to the nearest integer（四舍五入到最近的整数）。",
    "daily": "a round number（整数、好记的数）；round up / round down（向上 / 向下取整）。",
    "link": "Python 的 `round(2.5)` 得 2：.5 取最近的偶数，叫 banker's rounding（round half to even）；`torch.round` 也这样。"
  },
  "向上取整与向下取整（ceiling / floor）": {
    "pron": "ceil · ing，/ˈsiːlɪŋ/，重音在 CEIL，c 读 s，近似“SEE-ling”；floor /flɔːr/，近似“佛洛尔”。",
    "root": "字面就是房间的天花板（ceiling）和地板（floor），数学借来比喻一个数上方和下方最近的整数。",
    "hook": "数站在房间里：抬头碰天花板 ⌈2.1⌉ = 3，低头踩地板 ⌊2.9⌋ = 2；⌈⌉ 的横线在上，⌊⌋ 的横线在下。",
    "daily": "glass ceiling（玻璃天花板，晋升的隐形障碍）；price ceiling / price floor（价格上限 / 下限）。",
    "link": "`math.ceil`、`math.floor`；`//` 叫 floor division；算 batch 数常写 `math.ceil(n / bs)` 或 `(n + bs - 1) // bs`。"
  },
  "大于、小于与约等于（greater than / less than / approximately equal to）": {
    "pron": "ap · prox · i · mate · ly，/əˈprɑːksɪmətli/，重音在 PROX，近似“额-PRAHK-sih-met-lee”。",
    "root": "approximately 来自拉丁语 approximare“靠近”：ad- 向 + proximus“最近的”，同 proximity（邻近）。",
    "hook": "≈ 就是两个数挨得很近（proximus）；> 和 < 的开口朝向大的那边，像嘴巴去吃大数。",
    "daily": "口语里 approximately 常换成 roughly 或 about。",
    "link": "`torch.allclose(a, b)` 判断近似相等；`torch.gt`、`torch.lt` 是 greater than、less than 的缩写。"
  },
  "比与比例（ratio / proportion）": {
    "pron": "ra · ti · o，/ˈreɪʃioʊ/，重音在 RA，近似“RAY-shee-oh”；pro · por · tion，/prəˈpɔːrʃən/，重音在 POR。",
    "root": "ratio 是拉丁语“计算、推理”，和 rational、reason 同源；proportion 来自 pro portione“按份”，portion 是“一份”。",
    "hook": "ratio 是一个比 3:4；proportion 是按份（portion）分配，两个比相等就成比例。",
    "daily": "out of proportion（不成比例、夸大）；aspect ratio（宽高比）。",
    "link": "压缩率 compression ratio；数据集按 9:1 切分，常说 train/val split ratio。"
  },
  "正比与反比（directly proportional / inversely proportional）": {
    "pron": "pro · por · tion · al，/prəˈpɔːrʃənəl/，重音在 POR；inversely /ɪnˈvɜːrsli/ 重音在 VERSE。",
    "root": "proportional = proportion + -al；inverse 来自拉丁语 inversus“翻转的”，vertere 是“转”，同 reverse。",
    "hook": "directly 同方向：x 翻倍 y 也翻倍；inversely 反过来：x 翻倍 y 减半。y ∝ x 读 y is proportional to x。",
    "daily": "the inverse is also true（反过来也成立）。",
    "link": "KV cache 大小和序列长度 directly proportional；显存固定时，并发请求数和序列长度大致 inversely proportional。"
  },
  "科学计数法（scientific notation）": {
    "pron": "sci · en · tif · ic，/ˌsaɪənˈtɪfɪk/，重音在 TIF；no · ta · tion，/noʊˈteɪʃən/，重音在 TA，近似“no-TAY-shen”。",
    "root": "notation 来自拉丁语 notare“做记号”，同 note、notice；scientific 是 science + -ific。",
    "hook": "notation 就是“记法”，用 note 记下来：科学家嫌 1200000000 太长，记成 1.2 × 10⁹。",
    "daily": "take notes（做笔记）；musical notation（乐谱记谱法）。",
    "link": "代码里写 `1.2e9`、学习率 `3e-4`；`torch.set_printoptions(sci_mode=False)` 关掉科学计数法打印。"
  },
  "数量级（order of magnitude）": {
    "pron": "mag · ni · tude，/ˈmæɡnɪtuːd/，重音在 MAG，近似“MAG-尼-tood”。",
    "root": "magnitude 来自拉丁语 magnus“大”，同 magnify（放大）、magnificent；order 在这里是“等级、阶”。",
    "hook": "magnitude 是“有多大”，order 是“第几级”：每大 10 倍升一级，1000 比 10 高 two orders of magnitude。",
    "daily": "an order of magnitude faster（快一个数量级）；地震“震级”也叫 magnitude。",
    "link": "向量的 magnitude 就是长度，可用 `torch.linalg.norm` 算；估算显存、FLOPs 时先对数量级。"
  },
  "方程与不等式（equation / inequality）": {
    "pron": "e · qua · tion，/ɪˈkweɪʒən/，重音在 QUA，近似“一-KWAY-zhen”；inequality /ˌɪnɪˈkwɑːləti/ 重音在 QUAL。",
    "root": "都来自拉丁语 aequus“相等”：equation 是“使相等”，inequality 是 in- 不 + equal + -ity；equator（赤道）同根。",
    "hook": "equation 里藏着 equal：等号两边一样重；inequality 就是 not equal，用 > 或 < 连接。",
    "daily": "income inequality（收入不平等）。",
    "link": "论文里 Eq. 3 就是 Equation 3；推导 ELBO 用到 Jensen's inequality（詹森不等式）。"
  },
  "未知数与解（unknown / solution）": {
    "pron": "un · known，/ʌnˈnoʊn/，重音在 KNOWN，k 不发音；so · lu · tion，/səˈluːʃən/，重音在 LU。",
    "root": "unknown = un- 不 + known 已知；solution 来自拉丁语 solvere“松开、解开”，同 solve、dissolve（溶解）。",
    "hook": "中英都叫“解”：solve 本义解开绳结，方程解开得到 solution；化学的 solution（溶液）是糖在水里 dissolve，也是“解开”。",
    "daily": "fear of the unknown（对未知的恐惧）；a quick solution（快速的解决办法）。",
    "link": "`torch.linalg.solve(A, b)` 解线性方程组 Ax = b；“求 x”英文说 solve for x。"
  },
  "变量与常数（variable / constant）": {
    "pron": "var · i · a · ble，/ˈveriəbəl/，重音在 VAR，近似“VAIR-ee-额-bo”；constant /ˈkɑːnstənt/ 重音在 CON。",
    "root": "variable = vary“变化” + -able“能……的”；constant 来自拉丁语 constare“站定”，stare 是“站”，同 stable。",
    "hook": "variable 就是 vary + able，“能变的”；constant 是一直站着不动，stand still。",
    "daily": "constant complaints（没完没了的抱怨）；variable weather（多变的天气）。",
    "link": "编程的 variable 和 `const` 就是这两个词；Python 习惯常量全大写，如 `MAX_SEQ_LEN`。"
  },
  "系数（coefficient）": {
    "pron": "co · ef · fi · cient，/ˌkoʊɪˈfɪʃənt/，重音在 FI，近似“扣-一-FISH-ent”。",
    "root": "co- 一起 + efficient“起作用的”，efficient 来自拉丁语 efficere“做成”；即和变量一起起作用的数。",
    "hook": "coefficient = co + efficient：3x² 里 3 和 x² 搭档干活，决定这一项出多大力。",
    "daily": "日常少用，常见于 correlation coefficient（相关系数）、friction coefficient（摩擦系数）。",
    "link": "scikit-learn 线性回归的权重在 `model.coef_`；PyTorch 文档把 Adam 的 betas 称为 coefficients。"
  },
  "多项式（polynomial）": {
    "pron": "pol · y · no · mi · al，/ˌpɑːliˈnoʊmiəl/，重音在 NO，近似“趴-力-NO-米-偶”。",
    "root": "poly- 是希腊语“多”，-nomial 表示“项”：monomial 单项式、binomial 二项式、polynomial 多项式。",
    "hook": "poly 同 polygon（多边形）：polygon 是多条边，polynomial 是多个项；3x² + 2x + 1 就是三项。",
    "link": "`np.polyfit` 做多项式拟合；学习率调度有 `torch.optim.lr_scheduler.PolynomialLR`；二项分布叫 binomial distribution。"
  },
  "一次函数与二次函数（linear function / quadratic function）": {
    "pron": "lin · e · ar，/ˈlɪniər/，重音在 LIN；quad · rat · ic，/kwɑːˈdrætɪk/，重音在 RAT，近似“夸-DRAT-ik”。",
    "root": "linear 来自 line“线”；quadratic 来自拉丁语 quadratus“正方形”，quadr 是“四”，x² 就是正方形面积。",
    "hook": "一次是一条线（line），二次是一块正方形（x 乘 x）。别被 quad 带偏：quadratic 是二次，四次叫 quartic。",
    "link": "`nn.Linear` 计算 y = xWᵀ + b；注意力的 O(n²) 叫 quadratic complexity；抛物线是 parabola。"
  },
  "自变量与因变量（independent variable / dependent variable）": {
    "pron": "in · de · pen · dent，/ˌɪndɪˈpendənt/，重音在 PEN；de · pen · dent，/dɪˈpendənt/，重音也在 PEN。",
    "root": "depend 来自拉丁语 dependere“挂在下面”：de- 下 + pendere 挂，同 pendulum（钟摆）；in- 表否定。",
    "hook": "y 挂在 x 下面，x 一动 y 跟着晃，所以 y 是 dependent；x 不挂在谁身上，是 independent。",
    "daily": "It depends.（看情况。）；Independence Day（美国独立日）。",
    "link": "后端的 dependency injection 也是这个 depend；ML 里自变量是 features，因变量是 label 或 target。"
  },
  "定义域与值域（domain / range）": {
    "pron": "do · main，/doʊˈmeɪn/，重音在 MAIN，近似“都-MAIN”；range /reɪndʒ/，近似“瑞恩几”。",
    "root": "domain 来自拉丁语 dominium“领地”，dominus 是“主人”，同 dominate；range 本义“一排、一片范围”。",
    "hook": "domain 是 x 的领地，x 只能在自己地盘上走；range 是 y 能够到的范围，像射程。sigmoid 的 range 是 (0, 1)。",
    "daily": "out of my domain（不是我的领域）；within range（在范围内）。",
    "link": "网站的 domain name 就是同一个词；Python 的 `range(n)`；domain adaptation 是领域适应。"
  },
  "单调递增与单调递减（monotonically increasing / monotonically decreasing）": {
    "pron": "mo · no · ton · i · cal · ly，/ˌmɑːnəˈtɑːnɪkli/，重音在 TON，近似“妈-呢-TAH-尼-克里”。",
    "root": "mono- 单一 + tone 音调：本义“一个调子到底”；数学上指一个方向到底，-ically 是副词后缀。",
    "hook": "monotone 一直一个调，monotonic 一直一个方向：一路涨或一路跌，不回头；中文“单调”正好对上。",
    "daily": "monotonous（单调乏味的），a monotonous job（枯燥的工作）。",
    "link": "`time.monotonic()` 是只增不减的时钟，测推理延迟比 `time.time()` 稳；exp 单调递增，所以 softmax 后 argmax 不变。"
  },
  "最大值与最小值（maximum / minimum）": {
    "pron": "max · i · mum，/ˈmæksɪməm/，重音在 MAX；min · i · mum，/ˈmɪnɪməm/，重音在 MIN；复数 maxima、minima。",
    "root": "拉丁语最高级：maximus“最大的”、minimus“最小的”；极值 extremum 来自 extremus“最外端的”。",
    "hook": "max 同 maximize，min 同 minimize、mini；extremum 同 extreme（极端），中文“极值”的“极”正对 extreme。",
    "daily": "at a minimum（至少）；minimum wage（最低工资）。",
    "link": "`torch.max`、`torch.argmax`、`torch.clamp(x, min, max)`；训练就是 minimize the loss。"
  },
  "局部最小值与全局最小值（local minimum / global minimum）": {
    "pron": "lo · cal /ˈloʊkəl/、glo · bal /ˈɡloʊbəl/，重音都在第一音节；复数 minima 读 /ˈmɪnɪmə/。",
    "root": "local 来自拉丁语 locus“地方”，同 location；global 来自 globe“球、地球”，即覆盖整个球的。",
    "hook": "local 是“这一片”，global 是“整个地球”：附近山谷的谷底是 local minimum，马里亚纳海沟才是 global minimum。",
    "daily": "local time（当地时间）；global warming（全球变暖）。",
    "link": "Python 的 `global` 关键字和局部变量也是这对词；梯度下降一般只保证走到某个 local minimum。"
  },
  "鞍点（saddle point）": {
    "pron": "sad · dle，/ˈsædəl/，重音在 SAD，美式 dd 发成轻闪音，近似“SAD-欧”。",
    "root": "saddle 是古英语就有的词，意思就是马鞍；saddle point 字面就是“马鞍点”。",
    "hook": "坐在马鞍正中：前后看你在最低点，左右看你在最高点。中英一致，鞍 = saddle。",
    "daily": "saddle up（上马、准备出发）；be saddled with debt（背上债务）。",
    "link": "高维 loss 曲面上鞍点很常见，梯度接近 0，SGD 会走得很慢；momentum 有助于冲过去。"
  },
  "凸函数（convex function）": {
    "pron": "con · vex，/ˈkɑːnveks/，也常读 /kɑːnˈveks/，近似“KAHN-vex”。",
    "root": "来自拉丁语 convexus“拱起的”；反义词 concave（凹）来自 cavus“空的”，同 cave（洞穴）。",
    "hook": "concave 里有 cave，是凹进去的洞。convex function 图像像碗，碗上方区域是凸集；国内有的教材管它叫“凹”，以碗形记准。",
    "daily": "convex lens（凸透镜）；concave mirror（凹面镜）。",
    "link": "convex optimization（凸优化）；交叉熵对 logits 是凸的，但神经网络的 loss 对参数一般 non-convex。"
  },
  "分段函数（piecewise function）": {
    "pron": "piece · wise，/ˈpiːswaɪz/，重音在 PIECE，近似“PEES-waiz”。",
    "root": "piece“一块” + -wise“按……方式”：一块一块地定义；-wise 同 clockwise、element-wise。",
    "hook": "把定义域切成几块（pieces），每块各配一个公式；element-wise 是按元素，piecewise 是按区间。",
    "daily": "piece by piece（一点一点地）；otherwise、likewise 里也是 -wise。",
    "link": "ReLU 是 piecewise linear（分段线性）；`torch.where(cond, a, b)` 按条件分段取值；NumPy 有 `np.piecewise`。"
  },
  "复合函数（composite function）": {
    "pron": "com · pos · ite，/kəmˈpɑːzɪt/，重音在 POS，近似“肯-PAH-zit”。",
    "root": "来自拉丁语 componere“放在一起”：com- 一起 + ponere 放，同 compose、component；复合运算叫 composition。",
    "hook": "f(g(x)) 像拼乐高：把 g 的输出插进 f。读作 f of g of x，f ∘ g 读 f composed with g。",
    "daily": "compose an email（写邮件）；a composite photo（合成照片）。",
    "link": "`nn.Sequential` 就是把层复合起来；链式法则 chain rule 给复合函数求导，autograd 沿这条链反传。"
  },
  "反函数（inverse function）": {
    "pron": "in · verse，/ˈɪnvɜːrs/，也常读 /ɪnˈvɜːrs/，近似“IN-vers”；f⁻¹ 读 f inverse。",
    "root": "来自拉丁语 invertere“翻转”：in- + vertere 转，同 invert、reverse、convert。",
    "hook": "反函数把映射翻转过来，输入输出对调：exp 把 2 变成 e²，log 再把 e² 变回 2。",
    "daily": "an inverse relationship（反向关系）。",
    "link": "`torch.exp` 和 `torch.log` 互为反函数；sigmoid 的反函数是 `torch.logit`；矩阵求逆是 `torch.linalg.inv`。"
  },
  "连续与可导（continuous / differentiable）": {
    "pron": "continuous /kənˈtɪnjuəs/ 重音在 TIN；dif · fer · en · ti · a · ble，/ˌdɪfəˈrenʃiəbəl/，重音在 REN，近似“迪-佛-REN-shee-额-bo”。",
    "root": "continuous = continue + -ous；differentiable = differentiate（求导）+ -able（能……的）。",
    "hook": "continuous 是一笔画下来不断开；differentiable 是 able to differentiate，能求导。ReLU 在 0 点有尖角：连续但不可导。",
    "daily": "continuous improvement（持续改进）。",
    "link": "CI/CD 的 CI 是 continuous integration；autograd 要求运算可导，即 differentiable。"
  },
  "渐近线（asymptote）": {
    "pron": "as · ymp · tote，/ˈæsɪmptoʊt/，重音在 AS，p 很轻，近似“AS-im-tote”。",
    "root": "希腊语 asymptotos“不会落到一起的”：a- 不 + sym- 一起 + ptotos 落下。",
    "hook": "a-（不）+ sym（一起，同 symphony、synchronous）：永远不会碰到一起，正是渐近线无限接近却碰不到。",
    "daily": "日常少用；形容词 asymptotic 偶尔比喻“越来越接近但达不到”。",
    "link": "算法分析的 asymptotic complexity 就是大 O；sigmoid 贴近两条水平渐近线 y = 0 和 y = 1 时梯度趋近 0。"
  },
  "线性、平方与指数增长（linear / quadratic / exponential growth）": {
    "pron": "quadratic /kwɑːˈdrætɪk/ 重音在 RAT；ex · po · nen · tial，/ˌekspəˈnenʃəl/，重音在 NEN，近似“艾克斯-破-NEN-shol”。",
    "root": "linear 来自 line；quadratic 来自拉丁语 quadratus“正方形”；exponential 来自 exponent“指数”。",
    "hook": "linear 一条直线，quadratic 一块 n × n 的正方形，exponential 每步翻倍。注意力矩阵是 n × n，所以 quadratic。",
    "daily": "grow exponentially（爆炸式增长）。",
    "link": "长上下文推理中，prefill 的注意力计算量 quadratic in sequence length，KV cache 显存是 linear。"
  },
  "集合、元素与子集（set / element / subset）": {
    "pron": "el · e · ment，/ˈelɪmənt/，重音在 EL，近似“EL-额-ment”；subset 重音在 SUB。",
    "root": "element 来自拉丁语 elementum“基本组成部分”；subset = sub-“下、次一级” + set，同 subway、subtitle。",
    "hook": "set 是一套，element 是这一套里的每一件；subset 是下属的一小套，整个装在大套里。",
    "daily": "a set of tools（一套工具）；the element of surprise（出其不意）。",
    "link": "Python 的 `set()`、`x in s` 对应 x ∈ A，`a.issubset(b)` 判断子集；PyTorch 的 element-wise 是逐元素。"
  },
  "交集与并集（intersection / union）": {
    "pron": "in · ter · sec · tion，/ˌɪntərˈsekʃən/，重音在 SEC；u · nion，/ˈjuːnjən/，重音在 U，近似“YOON-yen”。",
    "root": "intersection = inter- 之间 + sect 切（同 section）；union 来自拉丁语 unus“一”，合成一个。",
    "hook": "十字路口英文就叫 intersection，交集是两个集合交叉的那块；union 合二为一，uni 同 unit、unique。",
    "daily": "European Union（欧盟）；labor union（工会）。",
    "link": "Python 的 `a & b`、`a | b`；SQL 的 `INTERSECT`、`UNION`；IoU 是 Intersection over Union。"
  },
  "区间（interval）": {
    "pron": "in · ter · val，/ˈɪntərvəl/，重音在 IN，近似“IN-ter-vol”。",
    "root": "来自拉丁语 intervallum“两道城墙之间的空地”：inter- 之间 + vallum 城墙。",
    "hook": "inter- 是“之间”（同 internet、interview）：区间就是两个端点之间那一段。方括号把端点关在里面是 closed，圆括号开着是 open。",
    "daily": "at regular intervals（每隔一段时间）。",
    "link": "`range(0, n)` 和 `torch.rand` 的 [0, 1) 都是左闭右开；置信区间叫 confidence interval。"
  },
  "无穷大（infinity）": {
    "pron": "in · fin · i · ty，/ɪnˈfɪnəti/，重音在 FIN，近似“因-FIN-额-踢”。",
    "root": "in- 不 + 拉丁语 finis“边界、终点”：没有尽头；同 finish、final、finite（有限的）。",
    "hook": "finite 有尽头，infinite 没尽头；finish 是完成，infinity 永远完不成。",
    "daily": "to infinity and beyond（《玩具总动员》巴斯光年的台词）；infinite loop（死循环）。",
    "link": "`float('inf')`、`math.inf`；因果 mask 用 `masked_fill(mask, float('-inf'))`，softmax 后变 0；`torch.isinf` 查溢出。"
  },
  "下标与上标（subscript / superscript）": {
    "pron": "sub · script，/ˈsʌbskrɪpt/，重音在 SUB；su · per · script，/ˈsuːpərskrɪpt/，重音在 SU。",
    "root": "script 来自拉丁语 scribere“写”，同 describe、manuscript；sub- 下、super- 上：写在下面的、写在上面的。",
    "hook": "sub 像 subway 在地下，super 像 Superman 在天上：x₁ 的 1 在下面，读 x sub one；x² 的 2 在上面。",
    "daily": "subscribe（订阅）本义“在下面签名”，也是 sub + scribe。",
    "link": "Python 报错 `'int' object is not subscriptable` 的 subscript 就是取下标；LaTeX 用 `_` 和 `^`。"
  },
  "坐标、横轴与纵轴（coordinates / x-axis / y-axis）": {
    "pron": "co · or · di · nates，/koʊˈɔːrdənəts/，重音在 OR，近似“扣-OR-de-nets”；axis /ˈæksɪs/，复数 axes /ˈæksiːz/。",
    "root": "coordinate = co- 一起 + ordinate“定序”（来自 ordo“次序”，同 order）；axis 是拉丁语“车轴”。",
    "hook": "coordinates 是几个数一起（co）按次序（order）排好来定位一个点；axis 是车轴，horizontal 来自 horizon（地平线）。",
    "daily": "GPS coordinates（经纬度坐标）。",
    "link": "NumPy 的 `axis` 参数，如 `x.sum(axis=0)`，PyTorch 里对应 `dim`。"
  },
  "原点（origin）": {
    "pron": "or · i · gin，/ˈɔːrɪdʒɪn/，重音在 OR，g 读 /dʒ/，近似“OR-一-金”。",
    "root": "来自拉丁语 origo“起源”，动词 oriri“升起”；同 original、orient（日出的东方）。",
    "hook": "原点是所有坐标的起点，一切从这里出发；origin 也是“起源、出身”，中文“原”正对 original。",
    "daily": "country of origin（原产国）；The Origin of Species（达尔文《物种起源》）。",
    "link": "git 的默认远端叫 `origin`，`git push origin main`；y = Wx 总把原点映到原点，加 bias 才平移。"
  },
  "角与直角（angle / right angle）": {
    "pron": "an · gle，/ˈæŋɡəl/，重音在 AN，近似“ANG-够”；别和 angel（天使，/ˈeɪndʒəl/）读混。",
    "root": "来自拉丁语 angulus“角、拐角”，同 triangle；right angle 的 right 对应拉丁语 rectus“直”，rectangle 就是“直角形”。",
    "hook": "rect-angle 是由直角组成的形状，所以 right angle 的 right 不是“右”而是“正、直”，正对中文“直角”的“直”。",
    "daily": "look at it from a different angle（换个角度看）。",
    "link": "两向量夹角的余弦就是 cosine similarity，`F.cosine_similarity`；RoPE 按位置把向量旋转一个 angle。"
  },
  "平行与垂直（parallel / perpendicular）": {
    "pron": "parallel /ˈpærəlel/ 重音在 PAR；per · pen · dic · u · lar，/ˌpɜːrpənˈdɪkjələr/，重音在 DIC，近似“per-pen-DIK-优-ler”。",
    "root": "parallel 来自希腊语 para allēlois“彼此并排”；perpendicular 来自拉丁语 perpendiculum“铅垂线”。",
    "hook": "parallel 中间的 ll 像两条并排的线；perpendicular 是挂（pend，同 pendulum）下来的铅垂线，与地面垂直。",
    "daily": "parallel parking（侧方停车）。",
    "link": "并行也是 parallel：data parallel、tensor parallel、pipeline parallel；DDP 即 `DistributedDataParallel`。"
  },
  "正交（orthogonal）": {
    "pron": "or · thog · o · nal，/ɔːrˈθɑːɡənəl/，重音在 THOG，th 是咬舌音，近似“奥-THAH-格-诺”。",
    "root": "希腊语 orthos“直、正” + gonia“角”，即“直角的”；同 orthodox（正统）、diagonal（对角线）里的 gon。",
    "hook": "ortho = 正，gon = 角：orthogonal 就是“正角”即直角；中文“正交”的“正”正对 ortho。",
    "daily": "工程师口语里 orthogonal 指“互不相关”：These two issues are orthogonal.（这两件事不相干。）",
    "link": "`nn.init.orthogonal_` 做正交初始化；两个向量 `torch.dot(a, b)` 为 0 就是正交。"
  },
  "勾股定理（Pythagorean theorem）": {
    "pron": "Py · thag · o · re · an，/pəˌθæɡəˈriːən/，重音在 RE，近似“破-萨-哥-REE-恩”；theorem /ˈθiːərəm/，近似“THEE-饿-若姆”。",
    "root": "以古希腊数学家毕达哥拉斯（Pythagoras）命名，-ean 是“……的”；theorem 来自希腊语 theōrēma“看出来、待证明的命题”，和 theory 同根。",
    "hook": "中文叫“勾股”，英文叫“毕达哥拉斯的”定理：a² + b² = c²；theory 经过证明就成了 theorem。",
    "link": "向量的 L2 长度 `torch.linalg.norm(x)` 就是多维勾股定理；`math.hypot(a, b)` 直接算 √(a²+b²)，斜边 hypotenuse 读 /haɪˈpɑːtənuːs/。"
  },
  "圆、半径与直径（circle / radius / diameter）": {
    "pron": "ra · di · us，/ˈreɪdiəs/，重音在 RA，近似“RAY-迪-饿斯”；di · am · e · ter，/daɪˈæmɪtər/，重音在 AM，近似“戴-AM-米-ter”。",
    "root": "radius 是拉丁语“轮辐、光线”，复数 radii；diameter 来自希腊语 dia-“穿过”+ metron“量”。",
    "hook": "radius 和 ray（光线）、radiate（辐射）同源：从圆心射出的一根辐条；diameter 穿过圆心量一整条，dia- 和 diagonal 的一样。",
    "daily": "within a 5-mile radius（方圆 5 英里内）；come full circle（兜了一圈回到原点）。",
    "link": "周长 circumference /sərˈkʌmfərəns/，重音在 CUM；`math.pi` 的 pi 读 /paɪ/，同 pie。"
  },
  "周长、面积与体积（perimeter / area / volume）": {
    "pron": "pe · rim · e · ter，/pəˈrɪmɪtər/，重音在 RIM，近似“破-RIM-米-ter”；area /ˈeriə/，近似“AIR-瑞-饿”；volume /ˈvɑːljuːm/，重音在 VOL。",
    "root": "perimeter 来自希腊语 peri-“周围”+ metron“量”；volume 来自拉丁语 volumen“卷轴”，原指一卷书的大小，后来泛指体积、音量。",
    "hook": "peri- 是“绕一圈”，同 periscope（潜望镜）、period；绕着边量一圈就是 perimeter，和 diameter（穿过去量）对照记。",
    "daily": "turn up the volume（调大音量）；area code（电话区号）。",
    "link": "Docker 的 volume（`docker run -v`）就是“一卷”持久化存储；Kubernetes 也有 PersistentVolume。"
  },
  "正弦、余弦与正切（sine / cosine / tangent）": {
    "pron": "sine /saɪn/ 和 sign 同音；co · sine，/ˈkoʊsaɪn/，重音在 CO，近似“KOH-赛恩”；tan · gent，/ˈtændʒənt/，重音在 TAN，近似“TAN-件特”。",
    "root": "sine 来自拉丁语 sinus“弯曲、衣襟”，源于对阿拉伯语译名的误译；cosine 即余角的 sine；tangent 来自拉丁语 tangere“触碰”。",
    "hook": "“余”弦 = co-，余角：cos θ = sin(90° − θ)。tangent 和 tangible（摸得着）同根，切线就是刚好“碰”一下圆的线。",
    "daily": "go off on a tangent（说着说着跑题了）。",
    "link": "Transformer 位置编码和 RoPE 都用 `torch.sin`、`torch.cos`；`torch.tanh` 是双曲正切，常读 tanch。"
  },
  "弧度（radian）": {
    "pron": "ra · di · an，/ˈreɪdiən/，重音在 RA，近似“RAY-迪-恩”。",
    "root": "由 radius（半径）加后缀 -an 构成，意思是“以半径为尺子量出来的角”。",
    "hook": "弧长正好等于一个 radius 时，这个角就是 1 radian；整圆周长 2πr，所以一圈是 2π 弧度，180° 就是 π。",
    "link": "`math.radians(180)` 得到 π，`math.degrees` 反过来；`torch.sin` 只认弧度，RoPE 的旋转角也按弧度算。"
  },
  "对角线（diagonal）": {
    "pron": "di · ag · o · nal，/daɪˈæɡənəl/，重音在 AG，近似“戴-AG-饿-no”。",
    "root": "希腊语 dia-“穿过”+ gōnia“角”，“从一个角穿到另一个角”。",
    "hook": "gon 是“角”：polygon 多边形、pentagon 五角大楼；dia- 同 diameter 的“穿过”，穿过两个角的线就是对角线。",
    "daily": "cut it diagonally（斜着切，比如切三明治）。",
    "link": "`torch.diag(x)` 取出或构造对角线；`torch.tril` 保留主对角线及其下方，causal mask 就靠它。"
  },
  "欧几里得距离（Euclidean distance）": {
    "pron": "Eu · clid · e · an，/juːˈklɪdiən/，重音在 CLID，近似“优-CLID-迪-恩”；人名 Euclid /ˈjuːklɪd/，重音在 EU。",
    "root": "以古希腊数学家欧几里得（Euclid）命名，他的《几何原本》奠定了平面几何；-ean 是形容词后缀，和 Pythagorean 一样。",
    "hook": "“欧几里得”就是 Euclid 的音译；Euclidean distance 就是几何课上拿直尺量的两点直线距离。",
    "link": "`torch.cdist(a, b)` 默认 p=2 就是欧氏距离，单对向量可用 `torch.linalg.norm(a - b)`；向量检索常拿它和余弦相似度比较。"
  },
  "撇号（apostrophe）": {
    "pron": "a · pos · tro · phe，/əˈpɑːstrəfi/，重音在 POS，结尾 phe 读 fee，近似“饿-PAH-斯-垂-fee”。",
    "root": "希腊语 apo-“离开”+ strephein“转”，原指“转身离开”，表示这里有字母被省掉了。",
    "hook": "撇号标记“被拿走”的字母：you are → you're。和 catastrophe（灾难）一样，结尾 -phe 读 fee，不读“夫”。",
    "daily": "所有格 Tom's book 和缩写 don't、it's 都用它。",
    "link": "GPT-2 的预切分正则会先把 's、't、're、'll 这类缩写单独切出；写代码时同一个字符叫 single quote。"
  },
  "单引号与双引号（single quote / double quote）": {
    "pron": "quote /kwoʊt/，一个音节，qu 读 kw，近似“快欧特”连读；quotation /kwoʊˈteɪʃən/，重音在 TA。",
    "root": "quote 来自中世纪拉丁语 quotare“给章节编号”（quot“多少”），后来指“引用原话”；quotation marks 就是“引语的标记”。",
    "hook": "引号 = 引用，quote 就是“引用原话”：single 一撇，double 两撇。说话时用手指比划引号叫 air quotes。",
    "daily": "in quotes（加引号的，所谓的）；get a quote（拿一份报价）。",
    "link": "Python 里 `'a'` 和 `\"a\"` 等价，三引号写多行字符串和 docstring；JSON 只认双引号。"
  },
  "圆括号、方括号与花括号（parentheses / square brackets / curly braces）": {
    "pron": "pa · ren · the · ses，/pəˈrenθəsiːz/，重音在 REN，近似“破-REN-瑟-西兹”；单数 parenthesis /pəˈrenθəsɪs/。",
    "root": "parenthesis 来自希腊语 para-“旁边”+ en-“进去”+ thesis“放”，“在旁边插进去的话”；brace 来自拉丁语 bracchia“两条手臂”。",
    "hook": "圆括号里写的就是“插在旁边的补充”；{ } 像两条弯着的胳膊把东西搂住，所以叫 curly braces。",
    "daily": "in parentheses（在括号里，顺便一提）；brace yourself（做好心理准备）。",
    "link": "Python 里 () 是调用和元组，[] 是列表和索引 `x[0]`，{} 是字典和集合；口语常简称 parens。"
  },
  "尖括号（angle brackets）": {
    "pron": "an · gle，/ˈæŋɡəl/，重音在 AN，a 像 cat 的 a，近似“AENG-够”；注意有 g，别读成 ankle /ˈæŋkəl/（脚踝）。",
    "root": "angle 来自拉丁语 angulus“角”，和 triangle、rectangle 同根；尖括号的形状就是一个尖角。",
    "hook": "< 和 > 各是一个尖角：tri-angle 三个角，rect-angle 直角，angle brackets 就是带角的括号。单独用时读 less than、greater than。",
    "daily": "from a different angle（换个角度看）。",
    "link": "GPT-2 的 `<|endoftext|>`、ChatML 的 `<|im_start|>` 都用尖括号包特殊 token；C++ 模板 `vector<int>` 也是。"
  },
  "逗号、句号、冒号与分号（comma / period / colon / semicolon）": {
    "pron": "comma /ˈkɑːmə/，近似“KAH-么”；colon /ˈkoʊlən/，重音在 CO，近似“KOH-伦”；sem · i · co · lon，/ˈsemikoʊlən/，重音在 SEM。",
    "root": "semi- 是“一半”，semicolon 就是“半个冒号”；period 来自希腊语 periodos“绕一圈”，指一个完整的句子说完了。",
    "hook": "semi 同 semi-final（半决赛）、semiconductor（半导体）：分号的停顿比冒号弱，介于逗号和句号之间。",
    "daily": "No. Period.（不行，就这样，没得商量）：美式口语用 period 斩钉截铁地收尾。",
    "link": "Python 的 `def f():` 和切片 `x[:, 0]` 都用冒号；C 和 SQL 用分号结束语句；代码里的 . 读 dot，`x.T` 读 x dot T。"
  },
  "斜杠与反斜杠（slash / backslash）": {
    "pron": "slash /slæʃ/，一个音节，a 像 cat，和 cash 押韵；back · slash，/ˈbækslæʃ/，重音在 BACK。",
    "root": "slash 作动词是“挥刀砍、划一道口子”，砍出的那道斜痕就是 /；back- 表示反方向，backslash 是往回倒的那一道。",
    "hook": "/ 像从右上往左下砍的一刀，往回砍就是 backslash；网址 https:// 读 https colon slash slash。",
    "daily": "slash prices（大砍价）；actor/singer 读 actor slash singer（演员兼歌手）。",
    "link": "Python 里 / 是真除法，// 是整除；Windows 路径里的反斜杠在字符串里会被当成转义符，所以常写原始字符串 `r'...'`。"
  },
  "下划线与连字符（underscore / hyphen）": {
    "pron": "un · der · score，/ˈʌndərskɔːr/，重音在 UN；hy · phen，/ˈhaɪfən/，ph 读 f，近似“HIGH-芬”。",
    "root": "underscore = under（在下面）+ score（划一道）；hyphen 来自希腊语 hyphen“合在一起”，由 hypo-“下”+ hen“一”构成。",
    "hook": "underscore 就是在字下面划一道；hyphen 把两个词“合成一个”：self-attention、well-known。",
    "daily": "underscore 作动词是“强调”：underscore the importance（强调重要性）。",
    "link": "`__init__` 读 dunder init（double underscore）；命令行参数 `--max-tokens` 和 kebab-case 用的是连字符。"
  },
  "星号（asterisk）": {
    "pron": "as · ter · isk，/ˈæstərɪsk/，重音在 AS，结尾是 risk 不是 rix，近似“AS-特-瑞斯克”。",
    "root": "希腊语 asteriskos“小星星”：aster“星”+ -iskos 指小后缀。",
    "hook": "aster 是星：astronomy 天文学、astronaut 宇航员、asteroid 小行星；asterisk 就是一颗“小星星”。别读成漫画人物 Asterix。",
    "daily": "广告里“免费*”的星号表示另有条件：there's an asterisk（有附加条件）。",
    "link": "Python 里 `*args`、`**kwargs` 读 star args、double star kwargs；PyTorch 里 `a * b` 是逐元素乘，`a ** 2` 是平方。"
  },
  "井号（hash / pound sign）": {
    "pron": "hash /hæʃ/，和 cash 押韵；pound /paʊnd/，和 sound 押韵。",
    "root": "hash 本义“剁碎”，来自法语 hacher“剁”，和 hatchet（小斧头）同源；pound sign 来自美国人用 # 当重量单位磅的记号。",
    "hook": "# 像菜刀剁出的格子，hash = 剁碎；hash function 也是把任意数据“剁碎”成一个定长的数。美国电话上的 # 键叫 pound key。",
    "daily": "hashtag（话题标签）；hash browns（土豆煎饼，土豆剁碎做的）。",
    "link": "Python、Shell 的注释符；脚本开头的 `#!` 叫 shebang；dict 靠 `hash()` 做哈希表，vLLM 的 prefix caching 也按 token 块的哈希找可复用的 KV cache。"
  },
  "竖线（vertical bar / pipe）": {
    "pron": "ver · ti · cal，/ˈvɜːrtɪkəl/，重音在 VER，近似“VER-踢-扣”；pipe /paɪp/。",
    "root": "vertical 来自拉丁语 vertex“头顶、最高点”，指朝着头顶的方向；pipe 本义“管子”，Shell 里 | 把前一个命令的输出用管子接给下一个。",
    "hook": "vertex 是顶点，vertical 是“竖直指向顶点”；对比 horizontal 来自 horizon（地平线），是水平。pipe 想成水管，数据像水一样流过去。",
    "daily": "water pipe（水管）；pipe dream（白日梦，不切实际的幻想）。",
    "link": "`cat log | grep error` 是管道；Python 里 `a | b` 是按位或、集合并集，也用在类型注解 `int | None`。"
  },
  "波浪号（tilde）": {
    "pron": "til · de，/ˈtɪldə/，重音在 TIL，近似“TIL-得”，结尾不读成“迪”。",
    "root": "来自西班牙语 tilde，源自拉丁语 titulus“标题、写在上方的记号”；西班牙语 ñ 头上那一笔就叫 tilde。",
    "hook": "想 España 里 ñ 头上的小波浪；读音像人名 Matilda 的后半截 tilda。",
    "link": "数学里 x 后面跟波浪号再写 N(0, 1)，读作 x is distributed as N(0, 1)；Shell 里它代表 home 目录；PyTorch 里对布尔 mask 取反也用这个运算符。"
  },
  "@ 符号（at sign）": {
    "pron": "at /æt/，a 像 cat 的 a，近似“艾特”；全称 at sign。",
    "root": "原本是商业单据里表示单价的记号：5 apples @ $1 读作 five apples at one dollar each；后来电子邮件借它表示“某台主机上的用户”。",
    "hook": "邮箱 user@host 就是 user at host，“人在哪台机器上”；中文说“艾特某人”就是英文 at 的音。",
    "daily": "社交软件里 @ 某人，英文常说 mention 或 tag someone。",
    "link": "PyTorch 里 `x @ W` 是矩阵乘法，等价于 `torch.matmul`；写在函数上面的 `@torch.no_grad()` 叫 decorator（装饰器）。"
  },
  "& 符号（ampersand）": {
    "pron": "am · per · sand，/ˈæmpərsænd/，重音在 AM，近似“AM-破-散德”。",
    "root": "源自背字母表时的结尾 and per se and，意思是“& 这个符号本身就是 and”，连读久了成了 ampersand；字形本身是拉丁语 et（和）的连写。",
    "hook": "& 就是 and：R&D（研发）、AT&T、rock & roll；把 and-per-se-and 念快就是 ampersand。",
    "daily": "R&D 读 R and D（研发）；B&B 读 B and B（家庭旅馆，bed and breakfast）。",
    "link": "Python 里 & 是按位与，布尔张量 `mask1 & mask2` 合并两个 mask；逻辑与 Python 写 and，C 和 Shell 写 &&。"
  },
  "^ 符号（caret）": {
    "pron": "car · et，/ˈkærət/，重音在 CAR，和 carrot（胡萝卜）同音，近似“KAIR-饿特”。",
    "root": "拉丁语 caret 意思是“缺少”，原本是校对时插在行间的记号：这里漏了字，要补进去。",
    "hook": "^ 像一个小箭头指着“这里少了东西”；读音和 carrot、carat（克拉）一样。",
    "link": "正则里 ^ 表示开头；Python 的 `a ^ b` 是按位异或，乘方要写 `a ** b`；编辑器里闪烁的插入光标也叫 caret。"
  },
  "反引号（backtick）": {
    "pron": "back · tick，/ˈbæktɪk/，重音在 BACK，近似“BACK-踢克”。",
    "root": "back（反向）+ tick（打钩、一小撇）；这个字符的正式名字是 grave accent，即法语 è 上面那一笔。",
    "hook": "普通撇号往一边撇，往回倒着撇就是 backtick；键位在 Esc 下面、数字 1 左边。",
    "link": "Markdown 用它包行内代码，三个连写开代码块；Shell 里用它包住的命令会先执行，现在多改写成 `$(...)`。"
  },
  "省略号（ellipsis）": {
    "pron": "el · lip · sis，/ɪˈlɪpsɪs/，重音在 LIP，近似“一-LIP-西斯”；复数 ellipses /ɪˈlɪpsiːz/。",
    "root": "希腊语 elleipsis“缺少、不足”，由 en-“在里面”+ leipein“留下”构成：句子里少了东西。",
    "hook": "椭圆 ellipse 同根，都是“不足”：椭圆是“不够圆”的圆，省略号是“没说完”的话；ellipse 加个 is 就是 ellipsis。",
    "daily": "聊天里发一串点点点表示欲言又止，英文也叫 ellipsis。",
    "link": "Python 里 ... 是内置对象 `Ellipsis`；`x[..., 0]` 表示前面所有维度全取，只取最后一维的第 0 个；函数体占位也常写 ...。"
  },
  "分隔符（delimiter）": {
    "pron": "de · lim · i · ter，/dɪˈlɪmɪtər/，重音在 LIM，近似“迪-LIM-米-ter”。",
    "root": "de-（加强语气）+ limit（界限）+ -er：“划定边界的东西”，动词 delimit 是“划界”。",
    "hook": "中间藏着 limit：delimiter 给每个字段划界限，就像 CSV 里的逗号把一行切成一格一格。",
    "link": "`str.split(',')` 的参数就是分隔符；`csv.reader(f, delimiter='\\t')` 读 TSV；`np.loadtxt` 也有 delimiter 参数。"
  },
  "空格、制表符与换行符（space / tab / newline）": {
    "pron": "tab /tæb/，a 像 cat，不读“塔布”；new · line，/ˈnuːlaɪn/，重音在 NEW；合称 whitespace /ˈwaɪtspeɪs/，重音在 WHITE。",
    "root": "tab 是 tabulator（制表键）的缩写，来自 table“表格”，按一下跳到下一栏；newline = new + line，另起一行。",
    "hook": "制表符就是表格 table 的 tab：按 Tab 跳到下一格；这些字符印在纸上都是空白，所以合称 white space。",
    "daily": "浏览器的标签页也叫 tab；keep tabs on someone（盯着某人）。",
    "link": "代码里写成 `\\t`、`\\n`，Windows 换行是 `\\r\\n`；`str.split()` 不带参数按所有空白切；GPT-2 词表里的 Ġ 表示 token 前面有个空格。"
  },
  "导数（derivative）": {
    "pron": "de · riv · a · tive，/dɪˈrɪvətɪv/，重音在 RIV，近似“迪-RIV-饿-替夫”。",
    "root": "来自拉丁语 derivare“把水从河道引出来”：de-“从”+ rivus“小溪”（同 rivulet）；后来泛指“从别的东西派生出来”。",
    "hook": "导数是从原函数“引流”出来的新函数：x² 派生出 2x。动词 derive 就是“推导”：derive the formula（推导公式）。",
    "daily": "financial derivatives（金融衍生品）；derivative work（衍生作品）。",
    "link": "autograd 算的就是导数，`y.backward()` 后存在 `x.grad`；口语说 the derivative of x squared is 2x。"
  },
  "偏导数（partial derivative）": {
    "pron": "par · tial，/ˈpɑːrʃəl/，重音在 PAR，ti 读 sh，近似“PAR-shou”。",
    "root": "partial = part（部分）+ -ial，“只涉及一部分的”：只让一个变量动，其余按住不动。",
    "hook": "中文“偏”正好对 partial；符号 ∂ 读 partial 或 del，∂L/∂w 读 partial L partial w。巧的是 be partial to 也是“偏爱”。",
    "daily": "partial refund（部分退款）；be partial to（偏爱）。",
    "link": "`w.grad` 里的每个数就是 loss 对那个参数的偏导数，所有偏导排成向量就是梯度。"
  },
  "梯度（gradient）": {
    "pron": "gra · di · ent，/ˈɡreɪdiənt/，重音在 GRA，近似“GRAY-迪-恩特”。",
    "root": "来自拉丁语 gradi“迈步”，gradus“台阶”；和 grade（等级）、upgrade、graduate 同根。",
    "hook": "梯度就是“梯子的坡度”：顺着台阶往上最陡的方向；gradient descent（梯度下降）就是反着一级级走下山。",
    "daily": "color gradient（渐变色）；道路标牌上的 gradient 是坡度。",
    "link": "`loss.backward()` 把梯度写进 `.grad`，`optimizer.zero_grad()` 清零；推理时用 `torch.no_grad()` 关掉梯度省显存。"
  },
  "链式法则（chain rule）": {
    "pron": "chain /tʃeɪn/，一个音节，和 rain、train 押韵；rule /ruːl/。",
    "root": "chain“链条”来自拉丁语 catena；复合函数像一节节链环扣在一起，导数也一环接一环相乘。",
    "hook": "dz/dx = dz/dy × dy/dx：中间的 dy 像两节链环的接口，上下一约就连通了。中文“链式”就是 chain 的直译。",
    "daily": "supply chain（供应链）；chain store（连锁店）；chain reaction（连锁反应）。",
    "link": "反向传播 backpropagation 就是在计算图上反复套用 chain rule，autograd 帮你自动做完。"
  },
  "点积（dot product）": {
    "pron": "dot /dɑːt/，近似“达特”；prod · uct，/ˈprɑːdʌkt/，重音在 PROD，近似“PRAH-达克特”。",
    "root": "写成 a · b，中间一个点，所以叫 dot；product 在数学里是“乘积”，来自拉丁语 producere“产出”：乘出来的结果。",
    "hook": "中文“点积”就是 dot + product 的直译：一个点、一个积。也叫 inner product（内积），和 outer product（外积）成对记。",
    "daily": "网址 google.com 读 google dot com，就是这个 dot。",
    "link": "`torch.dot(a, b)` 或 `a @ b`；attention 里 q · k 打分再除以 √d_k，就是 `F.scaled_dot_product_attention` 名字的来历。"
  },
  "矩阵乘法（matrix multiplication）": {
    "pron": "ma · trix，/ˈmeɪtrɪks/，重音在 MA，近似“MAY-trix”；mul · ti · pli · ca · tion，/ˌmʌltəplɪˈkeɪʃən/，重音在 CA。",
    "root": "matrix 是拉丁语“子宫、母体”，来自 mater“母亲”；multiply 来自拉丁语 multiplicare：multus“多”+ plicare“折叠”。",
    "hook": "matrix 和 maternal（母亲的）同根，像“孕育”一堆数的母体，电影 The Matrix 也是这个词；multi 同 multi-head，“多”次叠加。",
    "link": "`torch.matmul(x, W)` 即 `x @ W`，口语叫 matmul；GEMM 是 general matrix multiply，prefill 阶段主要就在跑大 GEMM。"
  },
  "转置（transpose）": {
    "pron": "trans · pose，动词 /trænsˈpoʊz/，重音在 POSE；名词 the transpose of A 常读 /ˈtrænspoʊz/，重音在 TRANS。",
    "root": "trans-“跨过去、换到另一边”+ pose“放置”（来自法语 poser）：把位置调换。",
    "hook": "trans 同 transfer、translate，“换到另一边”；pose 是摆放：行摆成列、列摆成行。",
    "daily": "音乐里 transpose 是“移调”；把字母顺序弄反也叫 transpose letters。",
    "link": "`W.T`、`x.transpose(0, 1)`；attention 里 `Q @ K.transpose(-2, -1)`；反向传播 `dx = dout @ W.T`。"
  },
  "期望（expected value）": {
    "pron": "ex · pect · ed，/ɪkˈspektɪd/，重音在 PECT，近似“一克-SPEC-踢德”。",
    "root": "expect 来自拉丁语 exspectare：ex-“向外”+ spectare“看”，“向外张望着等”；和 inspect、spectator 同根。",
    "hook": "中文“期望”就是 expected：长期平均下来“预期”拿到的值。骰子的 expected value 是 3.5，哪怕一次也掷不出 3.5。",
    "daily": "as expected（不出所料）；life expectancy（预期寿命）。",
    "link": "E[X] 读 the expected value of X 或 E of X；交叉熵就是 −log q 在真实分布 p 下的期望。"
  },
  "方差与标准差（variance / standard deviation）": {
    "pron": "var · i · ance，/ˈveriəns/，重音在 VAR，近似“VAIR-瑞-恩斯”；de · vi · a · tion，/ˌdiːviˈeɪʃən/，重音在 A，近似“迪-vi-AY-shen”。",
    "root": "variance = vary（变化）+ -ance；deviation 来自晚期拉丁语 deviare：de-“离开”+ via“路”，“偏离正路”。",
    "hook": "via 是路（同 via“经由”），deviation 就是离开正路多远；variance 和 variable、various 同根，量“变化有多大”。",
    "daily": "deviate from the plan（偏离计划）；at variance with（与……相矛盾）。",
    "link": "`x.var()`、`x.std()`；LayerNorm 除以标准差；初始化按 1/√n 缩放，就是为了让方差不随层数放大。"
  },
  "中心极限定理（central limit theorem）": {
    "pron": "cen · tral，/ˈsentrəl/，重音在 CEN；the · o · rem，/ˈθiːərəm/，重音在第一个音节，th 要咬舌，近似“THEE-饿-若姆”。",
    "root": "central = center + -al，limit 来自拉丁语 limes“边界”，theorem 是定理；这里的 central 一般解释为“在概率论里处于核心地位”。",
    "hook": "简称 CLT。画面：一大把骰子点数相加，直方图慢慢堆成钟形曲线，不管单个骰子是什么分布。",
    "link": "它解释了为什么很多随机量之和近似正态，所以初始化和噪声常直接用 `torch.randn`。"
  },
  "熵（entropy）": {
    "pron": "en · tro · py，/ˈentrəpi/，重音在 EN，近似“EN-trou-匹”。",
    "root": "物理学家克劳修斯（Clausius）造的词：希腊语 en-“在里面”+ tropē“转变”；后来香农把它借到信息论。",
    "hook": "tropē 同 tropic（回归线，太阳“转身”的地方）。熵越大越乱、越难猜：均匀分布熵最大，全压在一个结果上熵为 0。",
    "daily": "口语里偶尔用 entropy 指“越来越乱”，比如形容房间或代码库的无序。",
    "link": "采样 temperature 调高，分布更平、熵更大；`torch.distributions.Categorical(probs=p).entropy()` 可直接算。"
  },
  "交叉熵（cross-entropy）": {
    "pron": "cross /krɔːs/，一个音节，近似“克若斯”；entropy /ˈentrəpi/，重音在 EN。",
    "root": "cross 是“交叉、跨两边”：用模型分布 q 去衡量真实分布 p，两个分布交叉在一个式子里；entropy 是熵。",
    "hook": "中文“交叉熵”逐字对应 cross + entropy：熵是 −Σ p log p，把 log 里的 p 换成模型的 q，就“交叉”成 −Σ p log q。",
    "link": "`F.cross_entropy(logits, target)` 直接吃 logits，内部是 log_softmax 加 NLL；二分类用 `F.binary_cross_entropy_with_logits`（BCE）。"
  },
  "逆矩阵（inverse matrix）": {
    "pron": "in · verse，/ˈɪnvɜːrs/ 或 /ɪnˈvɜːrs/，重音在 IN 或 VERSE 都常见，近似“IN-ver斯”。",
    "root": "来自拉丁语 invertere“翻转”，核心是 vert / vers“转”，和 reverse、convert、vertical 同根。",
    "hook": "vers 是“转”：reverse 倒转、convert 转换；inverse 就是把 A 的变换“转回去”，A⁻¹A = I。A⁻¹ 读作 A inverse。",
    "daily": "inversely proportional（成反比）；inverse relationship（反向关系）。",
    "link": "`torch.linalg.inv(A)` 求逆，但解方程更常用 `torch.linalg.solve`；训练不靠求逆，靠梯度下降一步步逼近。"
  },
  "线性变换（linear transformation）": {
    "pron": "lin · e · ar，/ˈlɪniər/，三个音节，重音在 LIN，近似“LIN-妮-饿”；trans · for · ma · tion，/ˌtrænsfərˈmeɪʃən/，重音在 MA。",
    "root": "linear 来自拉丁语 linea“线”，和 line 同根；transformation = trans-“改变”+ form“形状”+ -ation。",
    "hook": "linear 就是 line：变换后直线还是直线、原点不动；transform 和变形金刚 Transformers 是同一个词，Transformer 模型名也取“变换”之意。",
    "daily": "digital transformation（数字化转型）。",
    "link": "`nn.Linear(in_features, out_features)` 就是线性变换加偏置，算 `x @ W.T + b`。"
  },
  "外积（outer product）": {
    "pron": "out · er，/ˈaʊtər/，重音在 OUT，近似“AO-der”；product /ˈprɑːdʌkt/，重音在 PROD。",
    "root": "outer = out + -er，“外面的”，和 inner product（内积）相对。注意中文“外积”有时指叉积 cross product，这里不是。",
    "hook": "看形状：inner 是行乘列，收成一个数；outer 是列乘行，向外摊开成 n×m 矩阵，像乘法表，第 i 行第 j 列就是 xᵢ × yⱼ。",
    "daily": "outer space（外太空）。",
    "link": "`torch.outer(x, d)`；单样本权重梯度就是输入和输出梯度的外积；LoRA 的 B @ A 也可看成 r 个外积之和。"
  },
  "低秩（low rank）": {
    "pron": "rank /ræŋk/，一个音节，a 像 cat，和 bank、thank 押韵。",
    "root": "rank 原意是“一排、一列”，引申为“等级、军衔”；矩阵的 rank 是真正线性无关的行（或列）有几条。",
    "hook": "把矩阵想成一支队伍：rank 是真正不同的有几排；low rank 就是排数少，d×d 的大矩阵其实只靠 r 个方向撑着。",
    "daily": "high-ranking official（高级官员）；rank first（排名第一）。",
    "link": "LoRA = Low-Rank Adaptation，配置里的 r=8 就是秩；`torch.linalg.matrix_rank(A)` 可以求秩。"
  },
  "正态分布（normal / Gaussian distribution）": {
    "pron": "Gauss · i · an，/ˈɡaʊsiən/，重音在 GAUSS，近似“GOW-西-恩”；dis · tri · bu · tion，/ˌdɪstrɪˈbjuːʃən/，重音在 BU。",
    "root": "Gaussian 以德国数学家高斯（Carl Friedrich Gauss）命名；normal 来自拉丁语 norma“木匠的直角尺”，引申为“标准、常态”。",
    "hook": "中文“正态”= normal：最“正常”的形态，到处都能见到的钟形曲线（bell curve）；“高斯”就是 Gauss 的音译。",
    "daily": "back to normal（恢复正常）；the new normal（新常态）。",
    "link": "`torch.randn` 的 n 就是 normal，`torch.normal(mean, std)` 可指定参数；GELU 公式里用到了标准正态的累积分布函数。"
  },
  "意外程度（surprisal / information content）": {
    "pron": "sur · pri · sal，/sərˈpraɪzəl/，重音在 PRI，近似“瑟-PRY-zou”。",
    "root": "surprise + 名词后缀 -al，就是“吃惊的程度”；information content 直译“信息含量”：越意外的事带的信息越多。",
    "hook": "中文“意外”= surprise：太阳从东边升起，p = 1，surprisal 为 0；彩票中头奖，p 极小，−log p 很大。",
    "link": "单个 token 的 NLL loss 就是正确答案的 surprisal，即 `-torch.log(p)`；对所有结果按概率取期望就是熵。"
  },
  "标量、向量与矩阵（scalar / vector / matrix）": {
    "pron": "sca · lar，/ˈskeɪlər/，重音在 SCA，近似“SKAY-ler”；vec · tor，/ˈvektər/，重音在 VEC；matrix /ˈmeɪtrɪks/。",
    "root": "scalar 来自拉丁语 scala“梯子、刻度”；vector 是拉丁语“搬运者”，来自 vehere“运送”，和 vehicle 同根。",
    "hook": "scalar 同 scale（缩放）：单个数只能把东西放大缩小；vector 同 vehicle：像车把点从原点“运”到某处，所以是带方向的箭头。",
    "daily": "医学里 vector 是“传播媒介”：mosquitoes are vectors for malaria（蚊子传播疟疾）。",
    "link": "`x.item()` 把单元素张量变成 Python 标量；vector database 存的就是 embedding 向量。"
  },
  "维度（dimension）": {
    "pron": "di · men · sion，/dəˈmenʃən/ 或 /daɪˈmenʃən/，重音在 MEN，近似“迪-MEN-shen”。",
    "root": "来自拉丁语 dimensio“测量”：dis-“分开”+ metiri“量”，和 measure 同根。",
    "hook": "mens 就是 measure：向量能在几个方向上分别“量”出一个数，就有几个 dimension；3D 就是 three-dimensional。",
    "daily": "a new dimension（一个新的层面）；the dimensions of the room（房间的尺寸）。",
    "link": "PyTorch 里 `dim=-1` 指最后一维，`x.sum(dim=0)`；`d_model`、`head_dim` 里的 d 和 dim 都是 dimension。"
  },
  "线性组合（linear combination）": {
    "pron": "com · bi · na · tion，/ˌkɑːmbɪˈneɪʃən/，重音在 NA，近似“康-比-NAY-shen”。",
    "root": "combine 来自晚期拉丁语 combinare：com-“一起”+ bini“两个一组”，“两两并在一起”。",
    "hook": "中文“组合”= combination：几个向量各乘一个系数再“组装”起来；linear 规定只许数乘和相加，不许平方。",
    "daily": "combination lock（密码锁）；a winning combination（完美搭配）。",
    "link": "attention 输出是各位置 value 的线性组合，系数是 softmax 权重；`W @ x` 就是用 x 的坐标对 W 的各列做线性组合。"
  },
  "基向量（basis vector）": {
    "pron": "ba · sis，/ˈbeɪsɪs/，重音在 BA，近似“BAY-西斯”；复数 bases /ˈbeɪsiːz/。",
    "root": "来自希腊语 basis“脚步、立足点、底座”，和 base（基础）同源。",
    "hook": "中文“基”= base：基向量是坐标系的地基，任何向量都由它们“盖”出来；日常的 on a daily basis 也是这个 basis。",
    "daily": "on a daily basis（每天）；on the basis of（基于）。",
    "link": "3Blue1Brown 的 i-hat、j-hat 就是标准基；矩阵的每一列，就是对应基向量被变换后落在哪。"
  },
  "投影（projection）": {
    "pron": "pro · jec · tion，/prəˈdʒekʃən/，重音在 JEC，近似“破-JEC-shen”。",
    "root": "拉丁语 projicere：pro-“向前”+ jacere“扔”，“向前扔出去”；和 project、projector、reject 同根。",
    "hook": "投影仪 projector 把画面“扔”到墙上；向量投影也是把向量“扔”到另一个方向或空间上，看它落在哪。",
    "daily": "project（项目）；sales projections（销售预测）。",
    "link": "HF 的 LLaMA 里叫 `q_proj`、`k_proj`、`v_proj`、`o_proj`，都是 `nn.Linear` 做的投影。"
  },
  "线性代数与微积分（linear algebra / calculus）": {
    "pron": "al · ge · bra，/ˈældʒɪbrə/，重音在 AL，近似“AL-杰-布若”；cal · cu · lus，/ˈkælkjələs/，重音在 CAL，近似“KAL-Q-勒斯”。",
    "root": "algebra 来自阿拉伯语 al-jabr“复原”，出自花拉子米著作的书名，algorithm 则来自他的名字；calculus 是拉丁语“小石子”，古人摆石子计数。",
    "hook": "calculus 和 calculate（计算）同根，都是摆石子算数；医学里 calculus 还是“结石”，同一颗小石子。",
    "link": "线性代数对应前向的 `@`，微积分对应 `loss.backward()`；autograd 就是自动做微积分。"
  },
  "求和（summation）": {
    "pron": "sum · ma · tion，/sʌˈmeɪʃən/，重音在 MA，近似“萨-MAY-shen”。",
    "root": "sum + 名词后缀 -ation；sum 来自拉丁语 summa“最高处、总数”，和 summit（山顶）同根。",
    "hook": "把所有数一层层加上去，堆到 summit 就是 sum；Σ 是希腊字母 sigma，相当于拉丁字母 S，正好是 Sum 的首字母。",
    "daily": "to sum up（总而言之）；in summary（总之）。",
    "link": "`x.sum(dim=-1)`；Σ 从 i=1 到 n 读 sum over i from 1 to n；softmax 的分母就是一次 summation。"
  },
  "斜率（slope）": {
    "pron": "slope /sloʊp/，一个音节，和 hope、rope 押韵，近似“斯楼普”。",
    "root": "本义是“斜坡、山坡”，滑雪道就叫 ski slope；数学借来指直线的倾斜程度。",
    "hook": "中文“斜”对 slope 斜坡；口诀 rise over run：往上走多少除以往前走多少，坡越陡 slope 越大。",
    "daily": "ski slope（滑雪道）；slippery slope（滑坡效应，一步错步步错）。",
    "link": "导数就是切线的 slope；ReLU 正半轴斜率为 1，`nn.LeakyReLU(negative_slope=0.01)` 的参数就是负半轴斜率。"
  },
  "极限（limit）": {
    "pron": "lim · it，/ˈlɪmɪt/，重音在 LIM，近似“LIM-一特”。",
    "root": "来自拉丁语 limes“边界、田界”；和 delimiter（分隔符）同根，lim 是它的缩写。",
    "hook": "极限就是“无限逼近的那条边界”：h → 0 读 as h approaches zero，lim 就是 limit 的前三个字母。",
    "daily": "speed limit（限速）；the sky's the limit（上不封顶）。",
    "link": "推理服务的 rate limit（限流）也是它；`torch.autograd.gradcheck` 用很小的 h 做有限差分，近似这个极限来核对梯度。"
  },
  "积分（integral）": {
    "pron": "in · te · gral，/ˈɪntɪɡrəl/，重音在 IN，近似“IN-踢-格若”；也有人读 /ɪnˈteɡrəl/，重音在 TE。",
    "root": "来自拉丁语 integer“完整的、没被碰过的”：in-“不”+ tangere“碰”；正切 tangent 也来自 tangere。",
    "hook": "integer（整数）、integrate（整合）、integrity（完整、正直）都是“完整”；积分把无数细长条拼回完整面积。∫ 是拉长的 S，代表 sum。",
    "daily": "an integral part of（不可或缺的一部分）；integrity（诚信）。",
    "link": "连续分布的概率是密度的积分，CDF 就是概率密度从负无穷积到 x。"
  },
  "绝对值（absolute value）": {
    "pron": "ab · so · lute，/ˈæbsəluːt/，重音在 AB，近似“AB-瑟-路特”。",
    "root": "来自拉丁语 absolutus“解开的、不受约束的”：ab-“离开”+ solvere“松开”，和 solve、dissolve 同根。",
    "hook": "绝对值把数从正负号的束缚里“解开”，只留大小：|−3| = 3。absolute 本身也是“绝对的、完全的”。",
    "daily": "Absolutely!（当然！）；absolute zero（绝对零度）。",
    "link": "`torch.abs(x)`；L1 loss 是绝对误差的平均，`nn.L1Loss`；量化里常按 absmax（绝对值最大值）算缩放系数。"
  },
  "范数（norm）": {
    "pron": "norm /nɔːrm/，一个音节，和 form、storm 押韵，近似“诺姆”。",
    "root": "来自拉丁语 norma“木匠的直角尺、标准”，和 normal 同根。",
    "hook": "中文“范”是规范、标准，正对 norma：拿一把标准尺子量向量有多长；normalize 就是除以 norm，把长度变成 1。",
    "daily": "social norms（社会规范）；Remote work is the norm now.（远程办公现在是常态。）",
    "link": "`torch.linalg.norm(x)` 默认 L2；梯度裁剪 `torch.nn.utils.clip_grad_norm_(params, 1.0)`；`F.normalize` 把向量缩到单位长度。"
  },
  "概率与概率分布（probability / probability distribution）": {
    "pron": "prob · a · bil · i · ty，/ˌprɑːbəˈbɪləti/，重音在 BIL，近似“PRAH-波-BIL-了-踢”；distribution /ˌdɪstrɪˈbjuːʃən/，重音在 BU。",
    "root": "probable 来自拉丁语 probare“检验、证明”，和 prove、probe 同根；distribution = dis-“分开”+ tribuere“分配”。",
    "hook": "概率总量 1 像一块蛋糕，distribution 就是把它分给每个可能的结果；contribute、tribute 也是“分出去”。",
    "daily": "probably（很可能）；distribution center（配送中心）。",
    "link": "`torch.softmax(logits, dim=-1)` 给出下一个 token 的分布，`torch.multinomial(probs, 1)` 从中采样。"
  },
  "均匀分布（uniform distribution）": {
    "pron": "u · ni · form，/ˈjuːnɪfɔːrm/，重音在 U，近似“YOO-你-佛姆”。",
    "root": "uni-“一”+ form“形状”：处处同一个样子。",
    "hook": "制服 uniform 就是大家穿得一样；均匀分布里每个值的概率都一样，画出来是平平的一条线。",
    "daily": "school uniform（校服）。",
    "link": "`torch.rand` 从 [0, 1) 均匀分布抽数，`torch.randn` 才是正态；`nn.init.uniform_` 做均匀初始化；温度极高时 softmax 趋近均匀分布。"
  },
  "对数（logarithm，log）": {
    "pron": "log · a · rithm，/ˈlɔːɡərɪðəm/，重音在 LOG，th 是浊音 /ð/，近似“LAW-格-瑞-ðəm”；log 读 /lɔːɡ/。",
    "root": "苏格兰数学家纳皮尔（John Napier）造的词：希腊语 logos“比例”+ arithmos“数”，“比例之数”。",
    "hook": "后半截就是 arithmetic（算术）的 arithm“数”；log 回答“底数要几次方才得到 x”，能把连乘变成连加。",
    "daily": "日常的 log 是“日志、原木”，和对数只是拼写碰巧一样，来源不同；log in（登录）。",
    "link": "`torch.log` 是自然对数 ln；`F.log_softmax` 数值更稳；`torch.log1p(x)` 算 log(1+x)；推理 API 返回的 logprobs 就是对数概率。"
  },
  "指数函数（exponential function，exp）": {
    "pron": "ex · po · nen · tial，/ˌekspəˈnenʃəl/，重音在 NEN，近似“艾克斯-破-NEN-shou”；exponent /ɪkˈspoʊnənt/，重音在 PO。",
    "root": "exponent 来自拉丁语 exponere“摆出来”：ex-“向外”+ ponere“放”；数学里指写在右上角的幂次，exponential 是它的形容词。",
    "hook": "ponere“放”同 position、component：指数就是“摆”在右上角的那个小数字；exponential growth 形容越涨越快。",
    "daily": "grow exponentially（呈指数级增长，飞速增长）。",
    "link": "`torch.exp`；softmax 先 exp 再归一化，实现时先减最大值防溢出；EMA 是 exponential moving average（指数移动平均）。"
  },
  "均值（mean）": {
    "pron": "mean /miːn/，一个音节，和 bean、clean 押韵，近似“米恩”。",
    "root": "这个 mean 来自古法语 meien“中间的”，源自晚期拉丁语 medianus；和“意思是”的 mean、“刻薄”的 mean 是不同来源的同形词。",
    "hook": "mean 就是“中间”：和 median（中位数）、medium（中号）同源，均值是一组数的“中间位置”。",
    "daily": "What do you mean?（你什么意思？）；Don't be mean.（别那么刻薄。）",
    "link": "`x.mean(dim=-1, keepdim=True)`；LayerNorm 先减均值再除标准差，RMSNorm 省掉了减均值；MSE 是 mean squared error。"
  },
  "逐元素（element-wise）": {
    "pron": "el · e · ment，/ˈelɪmənt/，重音在 EL，近似“EL-一-门特”；-wise /waɪz/。",
    "root": "element（元素）+ 后缀 -wise“按……方式”；同样构词的有 clockwise（顺时针）、otherwise、likewise。",
    "hook": "-wise 就是“按……来”：clockwise 按钟表走，element-wise 按元素一个一个来；还有 row-wise、pairwise、channel-wise。",
    "daily": "clockwise / counterclockwise（顺时针 / 逆时针）；likewise（同样地）。",
    "link": "`a * b`、`torch.mul` 是逐元素乘，也叫 Hadamard product；GELU、SiLU 都是逐元素运算，推理时常被 kernel fusion 合进前后的算子。"
  },
  "加权和与加权平均（weighted sum / weighted average）": {
    "pron": "weight · ed，/ˈweɪtɪd/，gh 不发音，重音在 WEIGHT，近似“WAY-迪德”；av · er · age，/ˈævərɪdʒ/，重音在 AV，近似“AV-瑞之”。",
    "root": "weight（重量）+ -ed，“被称过分量的”：每一项按自己的分量计入。",
    "hook": "中文“权”本义是秤锤，英文 weight 是重量，正好对上；神经网络的参数叫 weights，也就是每个输入的“分量”。",
    "daily": "weigh the pros and cons（权衡利弊）；on average（平均来说）。",
    "link": "神经元算 Σ wᵢxᵢ + b 是加权和；attention 输出是 value 的加权平均，权重来自 softmax；`np.average(x, weights=w)` 直接算加权平均。"
  },
  "余弦相似度（cosine similarity）": {
    "pron": "co · sine，/ˈkoʊsaɪn/，重音在 CO；sim · i · lar · i · ty，/ˌsɪməˈlærəti/，重音在 LAR，近似“西-么-LAIR-若-踢”。",
    "root": "similarity = similar + -ity；similar 来自拉丁语 similis“相像的”，和 simulate（模拟）、simile（明喻）同根。",
    "hook": "cosine 管角度，similarity 管像不像：夹角为 0 时 cos = 1，最像；垂直为 0；方向相反为 −1。",
    "daily": "bear a striking similarity to（和……惊人地相似）。",
    "link": "`F.cosine_similarity(a, b, dim=-1)`；embedding 检索常按它排序；向量先 `F.normalize` 再做点积，就等于余弦相似度。"
  },
  "浮点数（floating-point number）": {
    "pron": "float · ing，/ˈfloʊtɪŋ/，重音在 FLOAT，近似“FLOH-听”；尾数 mantissa 读 /mænˈtɪsə/，重音在 TIS。",
    "root": "floating 是“漂浮的”，point 指小数点：小数点的位置不固定，随指数“漂”来“漂”去；相对的是 fixed-point（定点数）。",
    "hook": "中文“浮点”就是 floating point 逐字直译：1.5 × 2³ 和 1.5 × 2⁻³ 尾数相同，只是小数点浮到了不同位置。",
    "daily": "float 日常是“漂浮”；float an idea（抛出一个想法试试水）。",
    "link": "Python 的 `float`、`torch.float32`；FP16、BF16 的 F 就是 floating point，BF16 指数位和 FP32 一样是 8 位；FLOPS 是每秒浮点运算次数。"
  },
  "数值梯度（numerical gradient）": {
    "pron": "nu · mer · i · cal，/nuːˈmerɪkəl/，重音在 MER，近似“牛-MAIR-瑞-扣”；gradient /ˈɡreɪdiənt/，重音在 GRA。",
    "root": "numerical 来自拉丁语 numerus“数”，加形容词后缀 -ical；gradient 来自拉丁语 gradi“迈步”，和 grade（坡度、年级）同根。",
    "hook": "numerical 是“拿数硬算”，和 analytical（用公式推导）相对：把 x 挪一小步 h，数一数 f 变了多少。",
    "daily": "in numerical order（按数字顺序）；numerical value（数值）。",
    "link": "用它核对反向传播叫 gradient check，PyTorch 有现成的 `torch.autograd.gradcheck`。"
  },
  "行与列（row / column）": {
    "pron": "column 的 n 不发音：col · umn，/ˈkɑːləm/，重音在 COL，近似“KAH-了姆”；row /roʊ/，近似“柔”。",
    "root": "column 来自拉丁语 columna“柱子”；row 来自古英语 rāw“一排、一行”。",
    "hook": "column 就是罗马柱，竖着立；row 是剧院里的一排座位，横着排，front row 是前排。",
    "daily": "three days in a row（连续三天）；newspaper column（报纸专栏，竖着的一栏）。",
    "link": "m × n 读作 m by n；`x.sum(dim=0)` 把各行加起来得到每列的和；PyTorch 默认 row-major（行优先）存储。"
  },
  "方阵与单位矩阵（square matrix / identity matrix）": {
    "pron": "i · den · ti · ty，/aɪˈdentəti/，重音在 DEN，近似“爱-DEN-替-替”；matrix /ˈmeɪtrɪks/，重音在 MA，近似“MAY-踹克斯”。",
    "root": "identity 来自拉丁语 idem“同一个”；matrix 来自拉丁语 mater“母亲”，原义“母体、子宫”；square 是正方形。",
    "hook": "identity 是“身份不变”：A 乘 I 还是 A，谁也没被改。square 方方正正，行数等于列数。",
    "daily": "identity card（身份证）；identity theft（身份盗用）。",
    "link": "`torch.eye(n)` 生成单位矩阵，eye 谐音 I；`nn.Identity()` 原样输出，残差连接里直通的那条路也叫 identity。"
  },
  "对角矩阵（diagonal matrix）": {
    "pron": "di · ag · o · nal，/daɪˈæɡənəl/，重音在 AG，近似“呆-AG-额-诺”。",
    "root": "希腊语 dia-“穿过”+ gonia“角”+ 形容词后缀 -al：从一个角穿到对面的角。",
    "hook": "gonia 也在 polygon（多边形）、pentagon（五边形、五角大楼）里；对角线穿角而过，对角矩阵只在这条线上有数。",
    "daily": "cut the sandwich diagonally（把三明治沿对角线切开）。",
    "link": "`torch.diag(v)` 用向量造对角矩阵，传入矩阵则取出对角线；`torch.diagonal` 只取对角线。"
  },
  "上三角矩阵与下三角矩阵（upper triangular matrix / lower triangular matrix）": {
    "pron": "tri · an · gu · lar，/traɪˈæŋɡjələr/，重音在 AN，近似“踹-ANG-gyu-勒”。",
    "root": "拉丁语 tri-“三”+ angulus“角”+ 形容词后缀 -ar；upper 是上面的，lower 是下面的。",
    "hook": "tri- 同 tricycle（三轮车），angle 是角。lower triangular 的非零元素堆在左下：第 i 行只看前 i 列，正好是“只能看过去”。",
    "daily": "love triangle（三角恋）；Bermuda Triangle（百慕大三角）。",
    "link": "`torch.tril` 就是 triangular lower，`torch.triu` 是 triangular upper；GPT 的因果掩码就是 `torch.tril(torch.ones(T, T))`。"
  },
  "对称矩阵（symmetric matrix）": {
    "pron": "sym · met · ric，/sɪˈmetrɪk/，重音在 MET，近似“斯-MET-瑞克”。",
    "root": "希腊语 syn-“相同、一起”（在 m 前变成 sym-）+ metron“度量”+ -ic：两边量起来一样。",
    "hook": "metron 同 meter（米）、metric（指标）：沿主对角线对折，两边“量出来一样”，Aᵀ = A。反义词 asymmetric。",
    "daily": "a symmetric face（对称的脸）；asymmetric warfare（不对称战争）。",
    "link": "协方差矩阵、XXᵀ 都是对称矩阵；`torch.linalg.eigh` 专门算对称（Hermitian）矩阵的特征值。"
  },
  "行列式（determinant）": {
    "pron": "de · ter · mi · nant，/dɪˈtɜːrmɪnənt/，重音在 TER，近似“迪-TER-米-能特”。",
    "root": "来自拉丁语 determinare“划定界限”：de- 表示加强，terminus 是“边界、终点”。",
    "hook": "terminus 同 terminal（终点站）、terminate：行列式这一个数“决定”（determine）矩阵命运，等于 0 就不可逆。",
    "daily": "a key determinant of success（成功的关键决定因素）；be determined to（下定决心）。",
    "link": "`torch.linalg.det(A)` 算行列式；det 为 0 的矩阵叫 singular（奇异矩阵），`torch.linalg.inv` 求逆会报错。"
  },
  "秩（rank）": {
    "pron": "rank，/ræŋk/，单音节，æ 嘴张大，近似“蕊昂克”连读。",
    "root": "来自古法语 ranc / renc“一排、队列”，原指排成行的士兵，后来引申为等级。",
    "hook": "军队按 rank 排队，重复的站位不算新的一排：矩阵的秩就是真正独立的行有几排，也就是还剩几维。",
    "daily": "rank and file（普通士兵、普通成员）；high-ranking official（高级官员）。",
    "link": "LoRA 是 Low-Rank Adaptation，r 就是 rank：权重更新拆成 d×r 和 r×k 两个瘦矩阵相乘，秩最多 r；`torch.linalg.matrix_rank` 算秩。"
  },
  "线性无关（linearly independent）": {
    "pron": "lin · e · ar · ly，/ˈlɪniərli/，重音在 LIN；in · de · pen · dent，/ˌɪndɪˈpendənt/，重音在 PEN，近似“因-迪-PEN-等特”。",
    "root": "linear 来自拉丁语 linea“线”；independent = in-“不”+ depend“依靠”+ -ent，depend 来自拉丁语 dependere“挂在下面”。",
    "hook": "depend 是“挂在别人身上”：线性无关就是没有哪个向量能挂靠别的向量组合出来。反义 linearly dependent（线性相关）。",
    "daily": "financially independent（经济独立）；Independence Day（独立日）。",
    "link": "n 个 n 维向量线性无关，排成的方阵就满秩（full rank）、可逆、行列式不为 0。"
  },
  "特征值与特征向量（eigenvalue / eigenvector）": {
    "pron": "ei · gen，/ˈaɪɡən/，重音在 EI，近似“AI-根”；eigenvalue /ˈaɪɡənˌvæljuː/，eigenvector /ˈaɪɡənˌvektər/。",
    "root": "eigen 是德语“自己的、固有的”，和英语 own 同源；eigenvalue 是德语加英语拼成的“固有值”。",
    "hook": "Av = λv：矩阵作用之后，向量仍保持“自己的”（eigen）方向，只被拉长或缩短 λ 倍；λ 是 value，v 是 vector。",
    "link": "`torch.linalg.eig` 算特征值；RNN 循环权重矩阵的特征值大于 1 梯度容易爆炸，小于 1 容易消失。"
  },
  "稀疏与稠密（sparse / dense）": {
    "pron": "sparse /spɑːrs/、dense /dens/ 都是单音节；sparse 近似“斯巴尔斯”，dense 近似“单斯”。",
    "root": "sparse 来自拉丁语 sparsus“撒开的”（spargere“撒”）；dense 来自拉丁语 densus“厚、密”。",
    "hook": "sparse 像撒胡椒面，零零星星撒开；dense 同 density（密度），挤得满满当当。",
    "daily": "sparsely populated（人烟稀少）；dense fog（浓雾）；he's a bit dense（他有点笨）。",
    "link": "MoE 每个 token 只激活少数专家，叫 sparse model，普通模型叫 dense model；`x.to_sparse()` 把张量转成稀疏格式。"
  },
  "随机变量（random variable）": {
    "pron": "var · i · a · ble，/ˈveriəbəl/，重音在 VAR，近似“VAIR-瑞-额-波”；random /ˈrændəm/，重音在 RAN。",
    "root": "variable = 拉丁语 variare“变化”+ -able“能够”：会变的量；random 来自古法语 randon“猛冲、乱跑”。",
    "hook": "vary、various（各种各样）同根：骰子每掷一次，点数就“变”一下，取哪个值说不准（random）。",
    "daily": "a random guess（瞎猜）；variable weather（多变的天气）。",
    "link": "`torch.randn` 的 rand 是 random，n 指 normal；采样下一个 token 就是抽一个离散随机变量。"
  },
  "离散与连续（discrete / continuous）": {
    "pron": "dis · crete，/dɪˈskriːt/，重音在 CRETE，近似“迪-SKREET”；con · tin · u · ous，/kənˈtɪnjuəs/，重音在 TIN，近似“肯-TIN-纽-额斯”。",
    "root": "discrete 来自拉丁语 discretus“分开的”（cernere“区分”）；continuous 来自 continere“连在一起”（tenere“握住”）。",
    "hook": "discrete 是一颗颗分开的珠子，能一个个数；continuous 同 continue，一直连着不断开。",
    "daily": "continuous improvement（持续改进）；同音词 discreet 是“谨慎、低调的”。",
    "link": "token ID 是离散的，要先 embedding 成连续向量；离散分布用 `torch.multinomial` 采样。"
  },
  "条件概率（conditional probability）": {
    "pron": "con · di · tion · al，/kənˈdɪʃənəl/，重音在 DI，近似“肯-DIH-身-诺”；probability /ˌprɑːbəˈbɪləti/，重音在 BIL。",
    "root": "condition 来自拉丁语 condicio“约定、条件”；probability 来自 probare“检验”，和 prove、probe 同根。",
    "hook": "P(A | B) 读作 A given B：先给定前提 B，再看 A；on condition that 就是“在……前提下”。",
    "daily": "on one condition（有一个条件）；in good condition（状况良好）。",
    "link": "语言模型每一步输出的就是 P(下一个 token | 前文)，logits 过 softmax 后就是这个条件分布。"
  },
  "联合概率与边缘概率（joint probability / marginal probability）": {
    "pron": "mar · gin · al，/ˈmɑːrdʒɪnəl/，重音在 MAR，近似“MAR-金-诺”；joint /dʒɔɪnt/ 是单音节。",
    "root": "joint 来自古法语 joindre“连接”，和 join 同源；marginal 来自拉丁语 margo“边缘”，和 margin（页边）同根。",
    "hook": "把联合概率表按行或列加总，结果写在表格的页边（margin）上，所以叫边缘概率；joint 是两件事 join 在一起同时发生。",
    "daily": "joint account（联名账户）；profit margin（利润率）；a marginal improvement（微小的改进）。",
    "link": "求边缘概率就是对其他维度求和，如 `P.sum(dim=1)`；makemore 的 bigram 计数表按行求和再归一化就用到它。"
  },
  "独立（independent）": {
    "pron": "in · de · pen · dent，/ˌɪndɪˈpendənt/，重音在 PEN，近似“因-迪-PEN-等特”。",
    "root": "in-“不”+ depend“依靠”+ -ent；depend 来自拉丁语 dependere“挂在下面”，pendere 是“悬挂”。",
    "hook": "pendant（吊坠）、pendulum（钟摆）都在“挂”：独立就是 A 不挂在 B 身上，所以 P(A, B) = P(A) · P(B)。",
    "daily": "Independence Day（独立日）；an independent film（独立电影）。",
    "link": "`nn.Dropout` 让每个元素各自独立地以概率 p 置 0。"
  },
  "独立同分布（independent and identically distributed，i.i.d.）": {
    "pron": "i.i.d. 逐字母读 /ˌaɪ aɪ ˈdiː/，重音在 D，近似“爱-爱-DEE”；identically /aɪˈdentɪkli/，重音在 DEN。",
    "root": "independent 是互不依靠；identically 来自拉丁语 idem“同一个”；distributed 来自 dis-“分开”+ tribuere“分配”。",
    "hook": "两个 i 一个 d：independent（各抽各的，互不影响）+ identically distributed（都出自同一个分布）。",
    "daily": "identical twins（同卵双胞胎）；distribute flyers（发传单）。",
    "link": "训练时 `DataLoader(shuffle=True)` 打乱数据，就是让每个 batch 更接近 i.i.d. 抽样。"
  },
  "贝叶斯定理（Bayes' theorem）": {
    "pron": "Bayes /beɪz/，单音节，近似“贝兹”；the · o · rem，/ˈθiːərəm/，重音在 THE，近似“THEE-额-rem”，th 要咬舌。",
    "root": "Thomas Bayes 是 18 世纪英国牧师、数学家；theorem 来自希腊语 theorema“看到的、思考出来的东西”，和 theory 同根。",
    "hook": "Bayes' 的撇号表示“贝叶斯的”；这个定理做的事就是把条件翻过来：已知 P(B | A)，求 P(A | B)。",
    "link": "垃圾邮件分类常用的 naive Bayes（朴素贝叶斯）就基于它，sklearn 里有 `MultinomialNB`。"
  },
  "先验与后验（prior / posterior）": {
    "pron": "pri · or，/ˈpraɪər/，重音在 PRI，近似“PRY-饿”；pos · te · ri · or，/pɑːˈstɪriər/，重音在 TE，近似“怕-STEER-瑞-饿”。",
    "root": "都是拉丁语比较级：prior“更前面的”，posterior“更后面的”（post 是“之后”）。",
    "hook": "prior 同 priority（优先），数据来之前；post 同 postpone、P.S.（postscript），数据来之后。posterior ∝ likelihood × prior。",
    "daily": "prior to the meeting（会议之前）；posterior 口语里还委婉地指“屁股”。",
    "link": "L2 正则化相当于给权重加一个高斯先验，这时训练求的就是后验概率最大的参数（MAP）。"
  },
  "最大似然估计（maximum likelihood estimation，MLE）": {
    "pron": "like · li · hood，/ˈlaɪklihʊd/，重音在 LIKE，近似“LIKE-力-护德”；estimation /ˌestɪˈmeɪʃən/，重音在 MA。",
    "root": "likelihood = likely（可能的）+ 名词后缀 -hood（同 childhood）；estimation 来自拉丁语 aestimare“估价”。",
    "hook": "likelihood 就是“看起来有多 likely”：挑参数，让手上这批数据显得最可能出现；MLE = maximum + likelihood + estimation。",
    "daily": "in all likelihood（十有八九）；estimate the cost（估算成本）。",
    "link": "交叉熵就是负对数似然 NLL，对应 `nn.NLLLoss`；Andrej 在 makemore 里就叫它 negative log likelihood。"
  },
  "中位数与众数（median / mode）": {
    "pron": "me · di · an，/ˈmiːdiən/，重音在 ME，近似“MEE-迪-恩”；mode /moʊd/，近似“谋德”。",
    "root": "median 来自拉丁语 medius“中间”，和 medium、middle 同源；mode 来自拉丁语 modus“方式”，法语 mode 引申为“时尚”。",
    "hook": "median 是马路中间的隔离带 median strip；mode 想成“时尚”：大家都选的那个，就是最流行、出现最多的数。",
    "daily": "median income（收入中位数）；airplane mode（飞行模式）。",
    "link": "延迟监控的 P50 就是 median；`torch.median`、Python 的 `statistics.mode` 都能直接算。"
  },
  "协方差与相关系数（covariance / correlation coefficient）": {
    "pron": "co · var · i · ance，/koʊˈveriəns/，重音在 VAR，近似“扣-VAIR-瑞-恩斯”；coefficient /ˌkoʊɪˈfɪʃənt/，重音在 FI。",
    "root": "covariance = co-“一起”+ variance“变化”；correlation = cor-（一起）+ relation“关系”；coefficient = co- + efficient“起作用的”。",
    "hook": "covariance 字面就是“一起变”：两个量同涨同跌就为正；correlation 是“互相关联”，标准化到 −1 到 1。",
    "daily": "Correlation does not imply causation（相关不等于因果）。",
    "link": "`torch.cov` 和 `torch.corrcoef` 分别算协方差矩阵和相关系数矩阵，两者都是对称矩阵。"
  },
  "概率密度函数（probability density function，PDF）": {
    "pron": "den · si · ty，/ˈdensəti/，重音在 DEN，近似“DEN-色-替”；PDF 逐字母读，重音在 F。",
    "root": "density = dense“密”+ 名词后缀 -ity；function 来自拉丁语 functio“执行、履行”。",
    "hook": "质量密度乘体积才是质量，概率密度乘区间宽度（积分）才是概率；所以单点的 PDF 值可以大于 1。",
    "daily": "population density（人口密度）；PDF 文件是 Portable Document Format，同缩写不同义。",
    "link": "`torch.distributions.Normal(0, 1).log_prob(x)` 返回的就是 log PDF；正态 PDF 画出来就是钟形曲线。"
  },
  "累积分布函数（cumulative distribution function，CDF）": {
    "pron": "cu · mu · la · tive，/ˈkjuːmjələtɪv/，重音在 CU，近似“KYOO-缪-勒-替夫”。",
    "root": "来自拉丁语 cumulus“堆”+ 形容词后缀 -ative；distribution = dis-“分开”+ tribuere“分配”。",
    "hook": "cumulus 也是积云，一堆堆的；CDF 就是把概率从左往右一路堆起来，所以从 0 单调涨到 1。",
    "daily": "cumulative effect（累积效应）；accumulate（积累）同根。",
    "link": "GELU(x) = x · Φ(x)，Φ 是标准正态 CDF；`torch.cumsum` 的 cum 就是 cumulative，top-p 采样用它累加概率。"
  },
  "置信区间（confidence interval）": {
    "pron": "con · fi · dence，/ˈkɑːnfɪdəns/，重音在 CON，近似“KAHN-费-等斯”；in · ter · val，/ˈɪntərvəl/，重音在 IN。",
    "root": "confidence = con-（加强）+ fidere“相信”；interval 来自拉丁语 intervallum“两道营墙之间的空隙”（inter 之间 + vallum 墙）。",
    "hook": "fid 同 fidelity（忠诚、保真）：confidence 是“有把握”，interval 是两道墙之间的空当，合起来就是“有把握的范围”。",
    "daily": "self-confidence（自信）；at regular intervals（每隔一段时间）。",
    "link": "常写作 95% CI；两个模型评测分数的差距没超出置信区间，就不能说谁更强。"
  },
  "统计显著性（statistical significance）": {
    "pron": "sig · nif · i · cance，/sɪɡˈnɪfɪkəns/，重音在 NIF，近似“西格-NIF-一-肯斯”；statistical /stəˈtɪstɪkəl/，重音在 TIS。",
    "root": "significance 来自拉丁语 significare“示意”：signum“记号”+ facere“做”；statistics 源自 state，最早指国家的数据。",
    "hook": "sign + ify：差异大到能算一个“信号”（sign），不像随机噪声；p 值越小，越不像巧合。",
    "daily": "of great significance（意义重大）；significant other（另一半、伴侣）。",
    "link": "看评测分数提升时常问 is it statistically significant；常用阈值是 p < 0.05。"
  },
  "异常值（outlier）": {
    "pron": "out · li · er，/ˈaʊtlaɪər/，重音在 OUT，近似“AOUT-赖-饿”。",
    "root": "out“外面”+ lie“躺、位于”+ -er“……的东西”：躺在大部队外面的那个。",
    "hook": "数据挤成一团，它一个人“躺在外面”（lies out）；对应的正常点叫 inlier。",
    "daily": "Gladwell 的书 Outliers（中译《异类》）；he's an outlier in the family（家里的另类）。",
    "link": "LLM 激活里少数通道有巨大 outlier，会把 INT8 的 scale 撑大；LLM.int8() 把它们拆出来用 FP16 算，SmoothQuant 把难度挪给权重。"
  },
  "直方图（histogram）": {
    "pron": "his · to · gram，/ˈhɪstəɡræm/，重音在 HIS，近似“HISS-特-格兰姆”。",
    "root": "-gram 来自希腊语 gramma“写下、画下的东西”；histo- 的来历说法不一，常见解释是希腊语 histos“竖杆、桅杆”。",
    "hook": "-gram 同 diagram、telegram、Instagram，都是“图”；直方图就是一排竖柱的图，柱高等于落进该区间的个数。",
    "link": "Andrej 用 `plt.hist(h.view(-1).tolist(), 50)` 看 tanh 激活是否堆在 ±1；`torch.histc` 可直接统计张量。"
  },
  "求导与微分（differentiation）": {
    "pron": "dif · fer · en · ti · a · tion，/ˌdɪfəˌrenʃiˈeɪʃən/，重音在 A，    近似“迪-佛-伦-西-AY-身”。",
    "root": "differ“不同”→ difference“差”→ differentiate“求导”，再加 -ation 成名词；这里的“差”指无穷小的差。",
    "hook": "导数是 Δy / Δx 的极限，Δ 就是 difference：difference 变成 differentiate，求导就是看“差”怎么变。",
    "daily": "differentiate A from B（区分 A 和 B）；product differentiation（产品差异化）。",
    "link": "automatic differentiation 就是 PyTorch 的 autograd；`torch.autograd.grad(y, x)` 直接求 dy/dx。"
  },
  "二阶导数（second derivative）": {
    "pron": "de · riv · a · tive，/dɪˈrɪvətɪv/，重音在 RIV，近似“迪-RIV-饿-替夫”。",
    "root": "derive 来自拉丁语 derivare“把水从河里引出来”：de-“从”+ rivus“小溪”；second 是“第二”。",
    "hook": "rivus 同 river：导数是从原函数“引”出的支流，二阶导数是支流再分出的支流，衡量曲线弯得多厉害。",
    "daily": "derivative work（衍生作品）；financial derivatives（金融衍生品）。",
    "link": "二阶偏导排成的矩阵叫 Hessian（黑塞矩阵），牛顿法要用它；大模型参数太多，训练基本只用 AdamW 这类一阶方法。"
  },
  "泰勒展开（Taylor expansion）": {
    "pron": "Tay · lor，/ˈteɪlər/，重音在 TAY；ex · pan · sion，/ɪkˈspænʃən/，重音在 PAN，近似“伊克-SPAN-身”。",
    "root": "Brook Taylor 是 18 世纪英国数学家；expansion 来自拉丁语 expandere“展开”：ex- 向外 + pandere“伸展”。",
    "hook": "Taylor 和 tailor（裁缝）同音：裁缝把函数裁成多项式；expand 就是把 f(x + h) 一项项展开，越往后越小。",
    "daily": "expansion plans（扩张计划）；expand your horizons（开阔眼界）。",
    "link": "梯度下降只用一阶项 f′(x)·h，所以步子要小；牛顿法多看了二阶项。"
  },
  "定积分与不定积分（definite integral / indefinite integral）": {
    "pron": "in · te · gral，/ˈɪntɪɡrəl/，重音在 IN，近似“IN-踢-格若”；definite /ˈdefɪnət/，重音在 DEF。",
    "root": "integral 来自拉丁语 integer“完整的”；definite 来自 definire“划定边界”（finis“边界、终点”），in- 表示“不”。",
    "hook": "integer（整数）、integrate（整合）同根：积分把无数细条拼成一个整体；definite 有边界（fin 同 finish），所以有上下限。",
    "daily": "an integral part（不可缺少的一部分）；postponed indefinitely（无限期推迟）。",
    "link": "CDF 就是 PDF 从 −∞ 到 x 的定积分；不定积分的结果叫 antiderivative（原函数）。"
  },
  "神经元（neuron）": {
    "pron": "neu · ron，/ˈnʊrɑːn/，重音在 NEU，近似“NOO-让”。",
    "root": "来自希腊语 neuron“筋、神经”；同根词有 neural（神经的）、neurology（神经学）。",
    "hook": "neuro- 开头的都和神经有关：neural network 就是一大群 neuron；每个 neuron 做“加权求和 + 偏置 + 激活”。",
    "daily": "neurologist（神经科医生）；neuroscience（神经科学）。",
    "link": "`nn.Linear(in, out)` 的 out 就是这一层的神经元个数；micrograd 里有个 `Neuron` 类。"
  },
  "权重与偏置（weight / bias）": {
    "pron": "weight /weɪt/，gh 不发音，和 wait 同音；bi · as，/ˈbaɪəs/，重音在 BI，近似“BYE-额斯”。",
    "root": "weight 来自 weigh“称重”；bias 来自古法语 biais“斜的”，原指偏向一边。",
    "hook": "weight 决定每个输入有多“重”；bias 让结果整体“偏”一下，像把直线 y = wx + b 上下平移。",
    "daily": "lose weight（减肥）；gender bias（性别偏见）。",
    "link": "`nn.Linear` 有 `.weight` 和 `.bias`；`bias=False` 去掉偏置，LLaMA 的线性层就不带 bias。"
  },
  "参数（parameter）": {
    "pron": "pa · ram · e · ter，/pəˈræmɪtər/，重音在 RAM，近似“破-RAM-米-ter”。",
    "root": "希腊语 para-“旁边”+ metron“度量”：放在一旁、决定形状的那些量。",
    "hook": "后半 meter 是“尺子”：w、b 这些参数一改，函数的形状就跟着变，像一排可以调的旋钮。",
    "daily": "within the parameters of the budget（在预算范围内）。",
    "link": "`model.parameters()` 交给优化器；`sum(p.numel() for p in model.parameters())` 数参数量，7B 就是 70 亿个。"
  },
  "超参数（hyperparameter）": {
    "pron": "hy · per · pa · ram · e · ter，/ˌhaɪpərpəˈræmɪtər/，主重音在 RAM，HY 带次重音，近似“嗨-坡-破-RAM-米-ter”。",
    "root": "希腊语 hyper-“在上面、超过”+ parameter：站在参数上面、管着参数的参数。",
    "hook": "hyper- 同 hyperlink、hyperactive（过度活跃）：超参数在参数“上一层”，由人来定，不靠梯度学。",
    "daily": "a hyperactive kid（多动的孩子）；hypertension（高血压）。",
    "link": "lr、batch_size、n_layer 都是超参数；调它们叫 hyperparameter tuning，要看 val loss。"
  },
  "激活函数（activation function）": {
    "pron": "ac · ti · va · tion，/ˌæktɪˈveɪʃən/，重音在 VA，近似“艾克-替-VAY-身”。",
    "root": "active“活动的”+ 动词后缀 -ate + 名词后缀 -ion；源自拉丁语 agere“做、驱动”，和 act 同根。",
    "hook": "生物神经元电位过了阈值才“激活”放电；激活函数把直线掰弯，网络才活起来，否则多少层都等于一层。",
    "daily": "activate your account（激活账户）；activation code（激活码）。",
    "link": "`nn.ReLU`、`nn.GELU`、`torch.tanh`；推理里说的 activations 指各层的输出，量化时要统计它们的范围。"
  },
  "ReLU（rectified linear unit）": {
    "pron": "ReLU 常读 /ˈreɪluː/，近似“RAY-路”，也有人读 REL-路；rec · ti · fied，/ˈrektɪfaɪd/，重音在 REC。",
    "root": "rectified 来自拉丁语 rectus“直的、正的”+ -fy“使”，电学里是“整流”；linear 是线性；unit 是单元。",
    "hook": "rectifier 是整流器，把负向电流挡掉只留正向；ReLU 也一刀把负数切成 0，正数原样直行。",
    "daily": "rectify a mistake（纠正错误）；rectangle（矩形）也来自 rectus。",
    "link": "`nn.ReLU()`、`F.relu`；原始 Transformer 的 FFN 用的是 ReLU，GPT-2 换成了 GELU。"
  },
  "GELU（Gaussian error linear unit）": {
    "pron": "GELU 没有统一读法，常听到“JEL-路”，也可逐字母读；Gaussian /ˈɡaʊsiən/，重音在 GAUS，近似“GOW-西-恩”。",
    "root": "Gaussian 指德国数学家高斯（Gauss）的正态分布；error 指误差函数 erf；linear unit 同 ReLU。GELU(x) = x · Φ(x)。",
    "hook": "名字三段对应公式：Gaussian 正态分布的 error function（用 erf 算出 Φ）乘上 linear 的 x；像被高斯磨圆了角的 ReLU。",
    "link": "`nn.GELU()` 默认按 erf 精确计算，`nn.GELU(approximate='tanh')` 是 GPT-2 用的 tanh 近似版。"
  },
  "MLP（multilayer perceptron，多层感知机）": {
    "pron": "per · cep · tron，/pərˈseptrɑːn/，重音在 CEP，近似“坡-SEP-川”；multilayer /ˌmʌltiˈleɪər/。",
    "root": "perceptron = perception“感知”+ -tron（仪器名常用词尾，如 cyclotron）；Frank Rosenblatt 在 1950 年代提出感知机。",
    "hook": "per-cep 同 perceive（察觉）：感知机是会“感知”输入的小机器；multi（多）+ layer（层）就是多层叠起来。",
    "daily": "public perception（公众观感）；perceive（察觉、认为）。",
    "link": "Transformer 每层的 FFN 就是 MLP，nanoGPT 里就叫 `class MLP`，每层的大部分参数都在它身上。"
  },
  "前向传播（forward pass）": {
    "pron": "for · ward，/ˈfɔːrwərd/，重音在 FOR，近似“FOR-沃德”；pass /pæs/，a 读 æ。",
    "root": "fore“前”+ -ward“朝……方向”（同 toward、backward）；pass 是“走过一趟”，one pass 就是一遍。",
    "hook": "数据从输入往前（forward）走一趟（pass）到输出；反方向走一趟就是 backward pass。",
    "daily": "look forward to（期待）；fast-forward（快进）；forward an email（转发邮件）。",
    "link": "写模型就是实现 `forward()`，调用 `model(x)` 时 PyTorch 替你调它；推理只做 forward，不做 backward。"
  },
  "损失函数（loss）": {
    "pron": "loss /lɔːs/（美式也常读 /lɑːs/），单音节，近似“劳斯”，别读成 lose /luːz/。",
    "root": "来自古英语 los“毁灭、丢失”，和 lose（失去）同源；function 是函数。",
    "hook": "预测离答案越远，“损失”越大；训练就是 minimize the loss，把损失压到最小。",
    "daily": "at a loss for words（不知说什么好）；weight loss（减重）。",
    "link": "`loss = F.cross_entropy(logits, targets)`，再 `loss.backward()`；训练日志盯 train loss 和 val loss。"
  },
  "反向传播（backpropagation）": {
    "pron": "back · prop · a · ga · tion，/ˌbækˌprɑːpəˈɡeɪʃən/，重音在 GA，近似“拜克-普若-破-GAY-身”。",
    "root": "back“向后”+ propagation“传播”；propagate 来自拉丁语 propagare“插枝繁殖、扩展”。",
    "hook": "园丁靠插枝一代代繁殖（propagate），梯度也从 loss 往回一层层“传”下去；口语简称 backprop。",
    "daily": "propaganda（宣传）同根：把观点到处传播。",
    "link": "`loss.backward()` 就是触发 backprop；micrograd 和 A1 手写 backward 都在练它。"
  },
  "计算图（computational graph）": {
    "pron": "com · pu · ta · tion · al，/ˌkɑːmpjuˈteɪʃənəl/，重音在 TA，近似“康-普-TAY-身-诺”。",
    "root": "compute 来自拉丁语 computare“合起来算”（com- 一起 + putare“算”）；graph 来自希腊语 graphein“写、画”。",
    "hook": "把每一步运算画成节点和边，就是一张“算的图”；graph 同 graphic、paragraph，都和“画、写”有关。",
    "daily": "graphic design（平面设计）；computer 就是“计算的机器”。",
    "link": "PyTorch 每次 forward 现场搭图（动态图）；张量的 `.grad_fn` 指向产生它的节点，`torch.no_grad()` 下不建图。"
  },
  "autograd（automatic differentiation，自动微分）": {
    "pron": "au · to · grad，/ˈɔːtoʊɡræd/，重音在 AU，近似“AW-头-格瑞德”。",
    "root": "auto“自动”+ grad（gradient 梯度）拼成；全称 automatic differentiation，就是自动地求导。",
    "hook": "auto 同 automobile（自己会动的车）：autograd 就是“自己会算梯度”，你只写 forward，backward 自动来。",
    "daily": "autopilot（自动驾驶）；on autopilot（机械地、下意识地做事）。",
    "link": "`requires_grad=True` 的张量被记录，`loss.backward()` 自动求梯度；推理用 `torch.no_grad()` 或 `torch.inference_mode()` 关掉。"
  },
  "梯度下降（gradient descent）": {
    "pron": "gra · di · ent，/ˈɡreɪdiənt/，重音在 GRA；de · scent，/dɪˈsent/，重音在 SCENT，近似“迪-SENT”，c 不发音。",
    "root": "gradient 来自拉丁语 gradi“迈步”；descent = de-“向下”+ scandere“爬”：往下爬。",
    "hook": "站在山坡上看坡度（gradient），沿最陡的方向往下走（descent）；反过来往上爬叫 gradient ascent。",
    "daily": "the plane began its descent（飞机开始下降）；of Chinese descent（华裔）。",
    "link": "手写更新就是 `p.data += -lr * p.grad`；PyTorch 里交给 `torch.optim.SGD` 和 `optimizer.step()`。"
  },
  "学习率（learning rate）": {
    "pron": "learn /lɜːrn/，ear 读卷舌的 ɜːr，近似卷舌的“了恩”；rate /reɪt/ 很好读。",
    "root": "learning“学习”+ rate“速率、比率”；rate 来自中世纪拉丁语 rata“定好的份额”。",
    "hook": "rate 是“每一步走多快”：learning rate 就是学习的步速，步子太大来回震荡，太小走得慢。",
    "daily": "interest rate（利率）；heart rate（心率）。",
    "link": "代码里缩写 `lr`，如 `torch.optim.AdamW(model.parameters(), lr=3e-4)`；调度器会在训练中途改它。"
  },
  "训练集、验证集、测试集（train / validation / test）": {
    "pron": "val · i · da · tion，/ˌvælɪˈdeɪʃən/，重音在 DA，近似“瓦-利-DAY-身”；train、test 都是单音节。",
    "root": "validation 来自拉丁语 validus“有效的、强壮的”；train 原义“拖、拉”，引申为培养；test 是检验。",
    "hook": "validation 同 valid（有效）：验证集检查模型是否真有效、用来调超参；test 是期末考试，只考一次。Andrej 把验证集叫 dev。",
    "daily": "Is this ticket still valid?（这票还有效吗？）；validate your parking（停车盖章）。",
    "link": "代码里常见 `train_loss`、`val_loss`；nanoGPT 把数据切成 `train.bin` 和 `val.bin`。"
  },
  "过拟合（overfitting）": {
    "pron": "o · ver · fit · ting，/ˌoʊvərˈfɪtɪŋ/，重音在 FIT，近似“欧-ver-FIT-ing”，美式 tt 读成轻快的 d。",
    "root": "over“过度”+ fit“贴合、拟合”+ -ing；反义 underfitting（欠拟合）。",
    "hook": "衣服 fit 是合身，overfit 是裁得太贴，只合这一个人：模型把训练数据背下来，换新数据就不合身。",
    "daily": "This jacket fits perfectly（这件夹克很合身）；fit in（融入）。",
    "link": "典型信号是 train loss 还在降、val loss 开始升；对策是正则化、dropout、更多数据。"
  },
  "正则化（regularization）": {
    "pron": "reg · u · lar · i · za · tion，/ˌreɡjələrəˈzeɪʃən/，重音在 ZA，近似“瑞-gyu-勒-若-ZAY-身”。",
    "root": "regular 来自拉丁语 regula“尺子、规则”（regere“管理”），加 -ize“使”和 -ation：使之规矩。",
    "hook": "regula 同 rule、regulate（监管）：给模型立规矩，别让权重乱长，它就没法死记训练数据。",
    "daily": "a regular customer（老顾客）；government regulation（政府监管）。",
    "link": "AdamW 的 `weight_decay`、`nn.Dropout(p)`、`F.cross_entropy(..., label_smoothing=0.1)` 都是正则化。"
  },
  "初始化（initialization）": {
    "pron": "i · ni · tial · i · za · tion，/ɪˌnɪʃələˈzeɪʃən/，重音在 ZA，近似“伊-尼-身-勒-ZAY-身”。",
    "root": "initial“开头的”来自拉丁语 initium“开始”（in- 进入 + ire“走”），再加 -ize 和 -ation。",
    "hook": "initials 是姓名首字母，打头的那个：初始化就是给参数定“开头”的值，代码里缩写 init。",
    "daily": "initially（起初）；sign your initials（签姓名首字母）。",
    "link": "Python 的 `__init__`；`nn.init.kaiming_normal_` 按 fan_in 缩放；Andrej 把最后一层权重乘 0.01，让初始 loss 正常。"
  },
  "饱和（saturation）": {
    "pron": "sat · u · ra · tion，/ˌsætʃəˈreɪʃən/，重音在 RA，近似“萨-切-RAY-身”。",
    "root": "来自拉丁语 saturare“灌满”（satur“吃饱的”），和 satisfy（满足）同源。",
    "hook": "海绵吸饱了水就再也吸不进：tanh 输入太大就“吃饱”停在 ±1，导数接近 0，梯度传不过去。",
    "daily": "saturated fat（饱和脂肪）；market saturation（市场饱和）。",
    "link": "Andrej 用 `plt.imshow(h.abs() > 0.99)` 看 tanh 饱和情况，白色越多，越说明初始化要缩小。"
  },
  "BatchNorm（batch normalization）": {
    "pron": "batch /bætʃ/，近似短促的“拜吃”；nor · mal · i · za · tion，/ˌnɔːrmələˈzeɪʃən/，重音在 ZA。",
    "root": "batch 是“一批”，原指一炉烤出的面包；normalization = normal + -ize + -ation，norma 是拉丁语“木匠的直角尺”。",
    "hook": "一炉面包（batch）一起出炉一起量：用这一批的均值和方差，把每个特征拉回标准尺（norma）上。",
    "daily": "a batch of cookies（一炉饼干）；back to normal（恢复正常）。",
    "link": "`nn.BatchNorm1d`；训练用 batch 统计，推理用 running mean / var，所以要 `model.eval()`；LLM 用 LayerNorm 或 RMSNorm。"
  },
  "优化器（optimizer）：Adam / AdamW": {
    "pron": "op · ti · miz · er，/ˈɑːptɪmaɪzər/，重音在 OP，近似“AHP-替-买-zer”；Adam 读 /ˈædəm/，同人名亚当。",
    "root": "optimize 来自拉丁语 optimus“最好的”；Adam 来自 adaptive moment estimation（自适应矩估计），W 指解耦的 weight decay。",
    "hook": "optimist（乐观的人）也来自 optimus，总往最好处想；optimizer 带着参数一步步找 loss 最低的最好位置。",
    "daily": "optimize your schedule（优化日程）；optimistic（乐观的）。",
    "link": "`torch.optim.AdamW(model.parameters(), lr=3e-4)`；每步先 `optimizer.step()`，再 `optimizer.zero_grad()`。"
  },
  "梯度消失与梯度爆炸（vanishing / exploding gradients）": {
    "pron": "van · ish · ing，/ˈvænɪʃɪŋ/，重音在 VAN；ex · plod · ing，/ɪkˈsploʊdɪŋ/，重音在 PLOD，近似“伊克-SPLOH-丁”。",
    "root": "vanish 源自拉丁语 evanescere“消散”（vanus“空的”）；explode 来自拉丁语 explodere“拍手（plaudere）把演员轰下台”。",
    "hook": "vanus 同 vain（徒劳的）：梯度乘一串小于 1 的数就消散成空；plaudere 同 applause（掌声），乘一串大于 1 的数就“炸”开。",
    "daily": "vanish into thin air（消失得无影无踪）；population explosion（人口爆炸）。",
    "link": "LSTM 的门控缓解梯度消失；梯度爆炸靠 `clip_grad_norm_` 对付。"
  },
  "梯度裁剪（gradient clipping）": {
    "pron": "clip · ping，/ˈklɪpɪŋ/，重音在 CLIP，近似“KLIP-平”。",
    "root": "clip 来自古诺斯语 klippa“剪”，加动名词后缀 -ing；gradient 是梯度。",
    "hook": "nail clipper（指甲刀）只剪超出的那截：梯度范数超过阈值，就按比例剪回阈值，方向不变。",
    "daily": "clip coupons（剪优惠券）；a video clip（一段视频）。",
    "link": "`torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)`，nanoGPT 默认 `grad_clip = 1.0`；逐元素截断则用 `torch.clamp`。"
  },
  "线性层（linear layer）": {
    "pron": "lin · e · ar，/ˈlɪniər/，重音在 LIN，近似“LIN-尼-饿”；layer /ˈleɪər/，近似“LAY-饿”。",
    "root": "linear 来自拉丁语 linea“线”（本义亚麻线，linum 是亚麻）；layer = lay“铺放”+ -er：一层层铺的东西。",
    "hook": "linen（亚麻布）、line 同根：线性层画出来是直线、平面，不会弯；一层层铺上去就是 layer。",
    "daily": "linear thinking（直线思维）；dress in layers（多穿几层）。",
    "link": "`nn.Linear(in_features, out_features)`；LLM 推理的大部分计算都是 Linear 里的矩阵乘（GEMM）。"
  },
  "均方误差（MSE，mean squared error）": {
    "pron": "MSE 逐字母读 /ˌem es ˈiː/，重音在 E；squared /skwerd/ 是单音节，近似“斯奎尔德”。",
    "root": "mean“平均”+ squared“平方过的”+ error“误差”；error 来自拉丁语 errare“游荡、走偏”。",
    "hook": "名字倒着读就是计算顺序：先 error（求差），再 squared（平方），最后 mean（平均）。errare 同 erratic（不稳定的）。",
    "daily": "trial and error（反复试错）；margin of error（误差范围）。",
    "link": "`nn.MSELoss()`、`F.mse_loss`；micrograd 视频里的 loss 是平方误差直接求和，没有除以 n。"
  },
  "随机梯度下降（SGD，stochastic gradient descent）": {
    "pron": "sto · chas · tic，/stəˈkæstɪk/，重音在 CHAS，近似“斯特-KAS-替克”，ch 读 k。",
    "root": "来自希腊语 stochastikos“善于猜测的”，词根 stochos 是“靶子、瞄准”。",
    "hook": "每次只抽一小批样本瞄一下方向，像在“猜”（stochastic），不准但便宜；SGD = stochastic + gradient + descent。",
    "daily": "日常一般说 random；stochastic parrot（随机鹦鹉）是批评 LLM 只会拼词的说法。",
    "link": "`torch.optim.SGD(params, lr=0.1, momentum=0.9)`；DataLoader 每次随机给的 minibatch 就是“随机”的来源。"
  },
  "拓扑排序（topological sort）": {
    "pron": "top · o · log · i · cal，/ˌtɑːpəˈlɑːdʒɪkəl/，重音在 LOG，近似“踏-坡-LAH-基-扣”。",
    "root": "希腊语 topos“地方”+ -logy“学问”：topology（拓扑学）研究位置和连接关系，-ical 变成形容词。",
    "hook": "topos 同 topic、utopia（“没有的地方”）：拓扑排序只看谁连着谁，排成一列，让每条边都从前指向后。",
    "daily": "network topology（网络拓扑）；sort by date（按日期排序）。",
    "link": "micrograd 的 `backward()` 先 `build_topo` 再按 `reversed(topo)` 遍历；Python 标准库有 `graphlib.TopologicalSorter`。"
  },
  "梯度累加与梯度清零（gradient accumulation / zero_grad）": {
    "pron": "ac · cu · mu · la · tion，/əˌkjuːmjəˈleɪʃən/，重音在 LA，近似“额-kyoo-缪-LAY-身”；zero_grad 读作 zero grad。",
    "root": "ac-（即 ad-，往上加）+ cumulus“堆”+ -ation；zero_grad = zero（清零）+ grad（gradient）。",
    "hook": "和 cumulative 同根：梯度往 `.grad` 上一次次堆（+=），所以每步更新前要 zero 一下，把堆清空。",
    "daily": "snow accumulation（积雪）；accumulate wealth（积累财富）。",
    "link": "标准三步：`optimizer.zero_grad()`、`loss.backward()`、`optimizer.step()`；显存不够就攒几个 micro-batch 再 step。"
  },
  "叶子张量（leaf tensor）": {
    "pron": "ten · sor，/ˈtensər/，重音在 TEN，近似“TEN-ser”；leaf /liːf/，复数 leaves。",
    "root": "leaf 借用图论里树的叶节点；tensor 来自拉丁语 tendere“拉伸”（过去分词 tensus），和 tension（张力）同根。",
    "hook": "计算图像一棵树，loss 在根上，没有父运算、直接创建的参数就是叶子；tensor 同 tension，正好对上“张量”的“张”。",
    "daily": "turn over a new leaf（改过自新）；tension（紧张、张力）。",
    "link": "`x.is_leaf` 判断是否叶子；中间结果默认不存 `.grad`，要先调 `.retain_grad()`。"
  },
  "雅可比矩阵与 VJP（Jacobian / vector-Jacobian product）": {
    "pron": "Ja · co · bi · an，/dʒəˈkoʊbiən/，重音在 CO，近似“者-KOH-比-恩”；VJP 逐字母读。",
    "root": "以德国数学家雅可比（Carl Gustav Jacobi）命名，-an 表示“……的”；VJP = vector-Jacobian product，向量与雅可比矩阵的乘积。",
    "hook": "“雅可比”就是 Jacobi 的音译；VJP 照名字写算式：向量 vᵀ 在左，乘 Jacobian J，得到 vᵀJ。",
    "link": "`torch.autograd.functional.jacobian` 能显式算出 J；`y.backward(v)` 里的 v 就是左乘的向量，`torch.func.vjp` 直接做 VJP。"
  },
  "学习率衰减（learning rate decay）": {
    "pron": "de · cay，/dɪˈkeɪ/，重音在 CAY，近似“迪-KAY”。",
    "root": "来自古法语 decair“衰落”，源于拉丁语 de-“向下”+ cadere“落下”。",
    "hook": "cadere 同 cascade（层层落下的瀑布）：学习率一路往下落，后期小步挪，稳稳停在最低点附近。",
    "daily": "tooth decay（蛀牙）；urban decay（城市衰败）。",
    "link": "`torch.optim.lr_scheduler.CosineAnnealingLR`；nanoGPT 用 warmup 加 cosine decay。AdamW 的 weight decay 是另一种 decay，别混。"
  },
  "学习率区间测试（learning rate range test）": {
    "pron": "range，/reɪndʒ/，单音节，a 读 /eɪ/，近似“瑞恩支”；learn · ing，/ˈlɝːnɪŋ/，重音在 LEARN。",
    "root": "range 来自古法语，原意“一排、一列”，和 rank（排名）、arrange（排列）同源，引申为“一段范围”。",
    "hook": "range test 就是把学习率的整个范围扫一遍：从很小按指数往上涨，画出 loss 曲线，挑下降最陡的那一段。",
    "daily": "out of range（超出范围）；a wide range of（各种各样的）。",
    "link": "makemore 第 2 集用 `torch.linspace(-3, 0, 1000)` 再取 10 的幂生成候选学习率；Python 报错 index out of range 也是这个词。"
  },
  "早停（early stopping）": {
    "pron": "ear · ly，/ˈɝːli/，重音在 EAR，近似“ER-力”；stopping /ˈstɑːpɪŋ/，近似“STAH-拼”。",
    "root": "early 来自古英语 ǣrlīce：ǣr“之前”+ -ly，和古词 ere（在…之前）同源；stopping 是 stop 的动名词。",
    "hook": "early stopping 就是提前收工：验证集 loss 不再下降就“早点停”，别等模型把训练集背得滚瓜烂熟、开始过拟合。",
    "daily": "the early bird catches the worm（早起的鸟儿有虫吃）。",
    "link": "Keras 有 `EarlyStopping(patience=3)`：验证集连续 3 个 epoch 没变好就停，通常同时保留最好的那个 checkpoint。"
  },
  "指数移动平均（EMA，exponential moving average）": {
    "pron": "ex · po · nen · tial，/ˌekspəˈnenʃəl/，重音在 NEN，近似“艾克斯-坡-NEN-殊”；average 重音在 AV。",
    "root": "exponent 来自拉丁语 exponere“摆出来”：ex- 向外 + ponere 放；moving average 即“移动的平均”。",
    "hook": "moving 是窗口跟着时间往前走；exponential 是旧值的权重按 0.999、0.999²、0.999³ 指数衰减，越老越不算数。",
    "daily": "炒股软件里的均线就是 moving average；exponential growth（指数级增长）。",
    "link": "Adam 默认 betas=(0.9, 0.999) 就是两个 EMA 的系数；BatchNorm 的 `running_mean` 按 `momentum=0.1` 做 EMA 更新。"
  },
  "死神经元（dead neuron）": {
    "pron": "neu · ron，/ˈnʊrɑːn/，重音在 NEU，近似“NOO-让”；dead /ded/ 是短元音，近似“戴德”，别读成 deed。",
    "root": "neuron 来自希腊语 neuron“筋、神经”，和 neural（神经的）、neurology（神经学）同根。",
    "hook": "dead neuron 就是“躺平”的神经元：ReLU 输入一直为负，输出恒为 0、梯度恒为 0，参数再也不更新，跟死了一样。",
    "daily": "dead end（死胡同）；dead battery（没电的电池）。dead 常表示“不再起作用”。",
    "link": "`nn.LeakyReLU(0.01)` 给负半轴留一点斜率，就是为了避免死神经元；makemore 里 Karpathy 画 tanh 激活图检查饱和。"
  },
  "线性可分与 XOR 问题（linear separability）": {
    "pron": "sep · a · ra · bil · i · ty，/ˌsepərəˈbɪləti/，重音在 BIL，近似“塞-坡-若-BIL-了-踢”；XOR 读作 EX-or。",
    "root": "separate 来自拉丁语 separare：se- 分开 + parare 安排，加 -able（能）、-ity（名词）；XOR 是 exclusive or。",
    "hook": "能用一条 line 把两类 separate 开，就是 linear separability；XOR 四个点对角同类，一刀切不开，得加隐藏层和非线性。",
    "daily": "separate 形容词读 /ˈseprət/，动词读 /ˈsepəreɪt/：keep them separate（分开放）。",
    "link": "Python 的异或运算符是 `^`，`1 ^ 1 == 0`；Minsky 和 Papert 在《Perceptrons》里指出单层感知机学不会 XOR。"
  },
  "模型检查点（checkpoint）": {
    "pron": "check · point，/ˈtʃekpɔɪnt/，重音在 CHECK，近似“CHECK-泡因特”。",
    "root": "复合词：check（检查）+ point（点），原指路上的检查站、关卡。",
    "hook": "像游戏里的存档点：打到这里存一次，挂了就从最近的存档重来；训练崩了，也从最近的 checkpoint 接着训。",
    "daily": "security checkpoint（安检口）；border checkpoint（边境检查站）。",
    "link": "`torch.save(model.state_dict(), path)` 存、`torch.load` 读；Hugging Face 上下载的模型权重也叫 checkpoint，常缩写成 ckpt。"
  },
  "非线性（nonlinearity）": {
    "pron": "non · lin · e · ar · i · ty，/ˌnɑːnlɪniˈerəti/，重音在 AIR（-ar-），近似“闹-林-你-AIR-若-踢”。",
    "root": "non-（非）+ linear（线性的，来自拉丁语 linea“线”）+ -ity（名词后缀），和 line 同根。",
    "hook": "linear 就是像一根 line 一样直；nonlinearity 让它拐弯。没有 ReLU、tanh 这些拐点，叠多少层都只是一根直线。",
    "daily": "nonlinear narrative（非线性叙事）；linear thinking（直线式思维）。",
    "link": "PyTorch 文档把 `nn.ReLU`、`nn.Tanh` 归在 Non-linear Activations 一类；micrograd 的 `Neuron` 有个 `nonlin` 参数。"
  },
  "样本与标签（sample / label）": {
    "pron": "sam · ple，/ˈsæmpəl/，重音在 SAM，美音 a 读 /æ/；la · bel，/ˈleɪbəl/，重音在 LA，近似“LAY-波”，别读成“拉贝”。",
    "root": "sample 是 example 丢掉开头音节后的缩略形式，同源于拉丁语 exemplum；label 来自古法语，原指布条、小签。",
    "hook": "sample 就是 example，所以样本也叫 example；label 是贴在样本上的“答案签”，像商品上的价签。",
    "daily": "free sample（免费试用装）；label 作动词是“给人贴标签”：don't label me。",
    "link": "`F.cross_entropy(logits, targets)` 里的 targets 就是标签；语言模型的 label 是右移一位的输入。"
  },
  "拟合与欠拟合（fit / underfitting）": {
    "pron": "un · der · fit · ting，/ˌʌndərˈfɪtɪŋ/，重音在 FIT，近似“昂-der-FIT-挺”，美音 tt 轻弹，听起来像 FID-ing。",
    "root": "fit 原意“合身、适合”；under-（不足）+ fit + -ing，就是“合得不够”，对应 overfitting（over- 过头）。",
    "hook": "把模型当衣服：underfit 是衣服太小，连训练数据都套不住；overfit 是只合这一个人的身，换个人（新数据）就不合身。",
    "daily": "It fits me well（很合身）；keep fit（保持健康）。",
    "link": "scikit-learn 的训练方法就叫 `model.fit(X, y)`；按 def 判断，train 和 dev loss 都偏高就是欠拟合，该加大模型或多训。"
  },
  "归一化（normalization）": {
    "pron": "nor · mal · i · za · tion，/ˌnɔːrmələˈzeɪʃən/，重音在 ZAY，近似“诺-么-了-ZAY-深”。",
    "root": "norm 来自拉丁语 norma“木匠的直角尺”，引申为标准；-al 形容词，-ize“使成为”，-ation 名词。",
    "hook": "normalize 就是让它变 normal：拿一把统一的尺子，把大小不一的数都量到同一个刻度上。",
    "daily": "back to normal（恢复正常）；the new normal（新常态）。",
    "link": "`nn.LayerNorm`、`nn.BatchNorm1d` 里的 Norm 都是它；`F.normalize` 把向量除以它的范数，范数 norm 也是同一个词。"
  },
  "二分类与多分类（binary / multi-class classification）": {
    "pron": "bi · na · ry，/ˈbaɪnəri/，重音在 BI，近似“BYE-呢-瑞”；classification 重音在 KAY。",
    "root": "binary 来自拉丁语 bini“两个一组”，bi- 表示二，和 bicycle 同类；classify = class（类）+ -ify（使）。",
    "hook": "binary 就是二进制那个词，只有 0 和 1；multi-class 就是很多个 class，GPT-2 每一步在 50257 个里选一个。",
    "daily": "classified ads（分类广告）；a binary choice（非此即彼的选择）。",
    "link": "二分类用 `nn.BCEWithLogitsLoss`（BCE = binary cross entropy，配 sigmoid），多分类用 `nn.CrossEntropyLoss`。"
  },
  "收敛与发散（convergence / divergence）": {
    "pron": "con · ver · gence，/kənˈvɝːdʒəns/，重音在 VER，近似“肯-VER-俊斯”；divergence /daɪˈvɝːdʒəns/，重音同样在 VER。",
    "root": "都来自拉丁语 vergere“倾向、转向”：con- 一起，往同一点靠拢；di- 分开，往四处散。",
    "hook": "前缀一换意思就反：con 像 connect，loss 收拢到一个低值；di 像 divide，越走越散，最后冲成 NaN。",
    "daily": "diverge from the plan（偏离计划）；a convergence of views（看法趋于一致）。",
    "link": "KL divergence（KL 散度）也是这个词，衡量两个分布“分开”多远，PyTorch 里是 `F.kl_div`。"
  },
  "迭代（iteration）": {
    "pron": "it · er · a · tion，/ˌɪtəˈreɪʃən/，重音在 RAY，近似“一-特-RAY-深”。",
    "root": "来自拉丁语 iterum“再一次”，iterare 是“重复”；-ation 是名词后缀。",
    "hook": "iteration 就是 again and again：for 循环转一圈是一次 iteration，训练里每跑一个 minibatch、更新一次参数也是一圈。",
    "daily": "reiterate（再次重申）；产品“快速迭代”就是 rapid iteration。",
    "link": "Python 的 `iter()`、`next()`、iterator 同根；`for x, y in loader:` 每取一个 batch 就是一个 iteration。"
  },
  "词表（vocabulary）": {
    "pron": "vo · cab · u · lar · y，/voʊˈkæbjəleri/，重音在 CAB，近似“沃-CAB-优-累-瑞”。",
    "root": "来自拉丁语 vocabulum“名称、词”，源于 vocare“呼叫”，和 vocal（嗓音的）、advocate 同根。",
    "hook": "vocabulary 就是背单词时说的“词汇量”：模型的词表就是它认识的全部 token，每个 token 有一个编号。",
    "daily": "expand your vocabulary（扩大词汇量）；口语常缩写成 vocab。",
    "link": "代码里写 `vocab_size`：makemore 是 27，GPT-2 是 50257；`nn.Embedding(vocab_size, n_embd)` 的行数就是它。"
  },
  "语言模型（language model）": {
    "pron": "lan · guage，/ˈlæŋɡwɪdʒ/，重音在 LANG，近似“LANG-圭支”，gu 读 /ɡw/。",
    "root": "language 经古法语来自拉丁语 lingua“舌头、语言”，和 linguistics（语言学）、bilingual（双语的）同根。",
    "hook": "lingua 是舌头，语言就是“舌头说出来的”；language model 就是会接话的模型：给它前文，它猜下一个 token。",
    "daily": "body language（肢体语言）；watch your language（说话注意点）。",
    "link": "LLM 就是 large language model；Hugging Face 里 GPT 类模型用 `AutoModelForCausalLM`，末尾的 LM 就是 language model。"
  },
  "自回归（autoregressive）": {
    "pron": "au · to · re · gres · sive，/ˌɔːtoʊrɪˈɡresɪv/，重音在 GRES，近似“奥-头-瑞-GRES-sive”。",
    "root": "auto-（希腊语“自己”）+ regress（拉丁语 re- 往回 + gradi 走）+ -ive：用自己过去的值来预测自己。",
    "hook": "auto 像 automatic、autobiography 里的“自己”，regress 是“往回走”：模型每写一个 token，就回头把自己的输出吃进去，再写下一个。",
    "daily": "regress 日常是“倒退”，反义词 progress（进步），两者同一个 gradi 词根。",
    "link": "GPT 是 autoregressive 模型；推理的 decode 阶段就是这个循环，一步一个 token，所以需要 KV cache。"
  },
  "似然与负对数似然（likelihood / NLL）": {
    "pron": "like · li · hood，/ˈlaɪklihʊd/，重音在 LIKE，近似“LIKE-力-胡德”。",
    "root": "likely（很可能的）+ -hood（表示状态，同 childhood）；negative 是负，log 是 logarithm 的缩写。",
    "hook": "likelihood 就是“有多 likely”：模型认为这批正确答案出现的可能性。取 log、加负号，“越大越好”变成“越小越好”，正好当 loss。",
    "daily": "in all likelihood（十有八九）；the likelihood of rain（下雨的可能性）。",
    "link": "`F.nll_loss` 吃的是 log_softmax 的输出；`F.cross_entropy` 等于 `log_softmax` 加 `nll_loss` 两步合一。"
  },
  "embedding（嵌入）": {
    "pron": "em · bed · ding，/ɪmˈbedɪŋ/，重音在 BED，近似“因-BED-丁”。",
    "root": "em-（进入，in- 在 b 前变成 em-）+ bed（床、底座）+ -ing：把东西牢牢放进底座里，即“嵌入”。",
    "hook": "embed 就是塞进 bed 里：每个 token 被嵌进向量空间，住进自己的坐标，意思相近的住得近。",
    "daily": "embed a video（嵌入视频）；embedded system（嵌入式系统）。",
    "link": "`nn.Embedding(vocab_size, dim)` 本质是查找表，`emb(ids)` 按 ID 取行；RAG 里的 embedding 模型则把整段文本变成一个向量。"
  },
  "张量（tensor）": {
    "pron": "ten · sor，/ˈtensər/，重音在 TEN，近似“TEN-瑟”，结尾 -sor 弱读，不读“搜”。",
    "root": "来自拉丁语 tendere“拉伸”的过去分词 tensus 加 -or，和 tension（张力）、tense（绷紧的）同根；物理里用它描述受力时的应力。",
    "hook": "中文译得妙：张量的“张”就是 tension 的“张力”，ten-sor 和 ten-sion 开头一样。写代码时只需记住：多维数组。",
    "daily": "rising tensions（局势紧张升级）；tense muscles（绷紧的肌肉）。",
    "link": "`torch.tensor([1, 2])` 新建张量，`.shape`、`.dtype` 看形状和类型；TensorFlow 名字里也是它。"
  },
  "广播（broadcasting）": {
    "pron": "broad · cast · ing，/ˈbrɔːdkæstɪŋ/，重音在 BROAD，近似“BRAWD-卡斯-挺”，oa 读 /ɔː/。",
    "root": "broad（宽、广）+ cast（撒、扔）：原指把种子大把撒向四面八方，后来才指电台广播。",
    "hook": "中文“广播”正好是 broad + cast：一个值撒满整片区域。(3, 1) 的列向量撒满 (3, 4)，并不真的复制内存。",
    "daily": "live broadcast（现场直播）；broadcast 也指到处宣扬：don't broadcast it（别到处说）。",
    "link": "NumPy 和 PyTorch 规则相同：从最后一维对齐，大小为 1 的维度被拉伸；`torch.broadcast_to` 可以显式广播。"
  },
  "采样（sampling）": {
    "pron": "sam · pling，/ˈsæmplɪŋ/，重音在 SAM，近似“SAM-普令”，美音 a 读 /æ/。",
    "root": "sample（样本，example 的缩略形式）+ -ing：从总体里取一小部分来看，就是取样。",
    "hook": "像超市试吃：从一大锅里舀一勺。模型按概率从分布里“舀”一个 token，概率大的更容易被舀中，但不保证每次都是它。",
    "daily": "random sampling（随机抽样）；音乐里 sampling 指截取别人歌曲的片段再创作。",
    "link": "`torch.multinomial(probs, num_samples=1)` 按概率抽样；temperature、top_k、top_p 都在调采样，vLLM 把它们放在 `SamplingParams` 里。"
  },
  "困惑度（perplexity）": {
    "pron": "per · plex · i · ty，/pərˈpleksəti/，重音在 PLEX，近似“破-PLEX-了-踢”。",
    "root": "来自拉丁语 perplexus“缠在一起”：per- 彻底 + plexus 编织、缠绕，和 complex（复杂的）同根。",
    "hook": "perplexed 就是“一头雾水”：模型每一步在 N 个候选之间纠结，perplexity 大致就是这个 N；毫不纠结时是 1。",
    "daily": "a perplexed look（困惑的表情）；Perplexity 也是一家 AI 搜索公司的名字。",
    "link": "PPL = exp(平均 NLL)，代码里就是 `torch.exp(loss)`；评测语言模型常报 PPL，越低越好。"
  },
  "平滑（smoothing）": {
    "pron": "smooth · ing，/ˈsmuːðɪŋ/，重音在 SMOO，th 是浊音 /ð/，近似“斯木-zing”，不读“斯木斯”。",
    "root": "smooth 是古英语就有的本土词，意思是“平滑、不粗糙”；加 -ing 变成动作名词。",
    "hook": "smoothing 像熨衣服：给每个格子先加几个 fake count，把计数表里尖锐的 0 熨平，概率就不会是 0，loss 也不会无穷大。",
    "daily": "smoothie（奶昔，打得顺滑）；smooth sailing（一帆风顺）。",
    "link": "加一平滑叫 add-one 或 Laplace smoothing；`nn.CrossEntropyLoss(label_smoothing=0.1)` 是另一种平滑，把目标分布熨平一点。"
  },
  "对数概率（log probability / logprob）": {
    "pron": "prob · a · bil · i · ty，/ˌprɑːbəˈbɪləti/，重音在 BIL，近似“普饶-波-BIL-了-踢”。",
    "root": "log 是 logarithm 的缩写（希腊语 logos 比 + arithmos 数）；probability 来自拉丁语 probare“检验”，和 prove、probe 同根。",
    "hook": "logprob 就是 log(prob)：概率在 0 到 1 之间，取 log 后都 ≤ 0，越接近 0 越有把握；连乘变连加，不怕下溢。",
    "daily": "probably（大概）和 probability 同根：probably not（大概不会）。",
    "link": "`F.log_softmax` 直接输出 logprob；OpenAI API 和 vLLM 的 `logprobs` 参数返回每个 token 的对数概率。"
  },
  "预训练词向量（GloVe、word2vec）": {
    "pron": "GloVe 和 glove（手套）同音 /ɡlʌv/，近似“格拉夫”；word2vec 读作 word-to-vec；pretrained 重音在 TRAINED。",
    "root": "pre-（预先）+ trained；GloVe 是 Global Vectors 的缩写；word2vec 的 2 谐音 to，即 word to vector。",
    "hook": "pretrained 就是别人提前练好的“半成品”，拿来直接初始化 embedding 层；word2vec 的名字就是它干的事：把 word 变成 vec。",
    "daily": "pre- 很常见：preview（预览）、prepaid（预付的）。",
    "link": "king − man + woman ≈ queen 这个经典例子就来自 word2vec；现在的 LLM 不用它们，embedding 和整个模型一起从头训。"
  },
  "归约（reduction）：dim 与 keepdim": {
    "pron": "re · duc · tion，/rɪˈdʌkʃən/，重音在 DUC，近似“瑞-DUCK-深”。",
    "root": "来自拉丁语 reducere“带回来”：re- 往回 + ducere 引导，和 reduce、produce、introduce 同根。",
    "hook": "reduce 就是“减少”：sum、mean、max 把一整维“减”成一个数，维度少一个；keepdim=True 留一个大小为 1 的空位，好接着广播。",
    "daily": "reduce, reuse, recycle（环保三 R）；price reduction（降价）。",
    "link": "`x.sum(dim=1, keepdim=True)`；损失函数的 `reduction='mean'` 也是它；多卡推理里的 all-reduce、Python 的 `functools.reduce` 同义。"
  },
  "padding（填充）": {
    "pron": "pad · ding，/ˈpædɪŋ/，重音在 PAD，a 读 /æ/，近似“PAD-丁”，美音 dd 轻弹。",
    "root": "pad 指软垫、衬垫（如 shoulder pad 垫肩），padding 就是塞进去的填充物。",
    "hook": "像快递箱里塞的泡沫：张量必须是规整的长方形，短序列空出来的位置塞 pad token 凑齐，算注意力时再用 mask 当它不存在。",
    "daily": "shoulder pads（垫肩）；padding 也指文章里凑字数的废话。",
    "link": "`F.pad`、`nn.Embedding(..., padding_idx=0)`、`tokenizer.pad_token` 都是它；vLLM 把一批请求拼成一长串来算，省掉了 padding。"
  },
  "RNN（recurrent neural network，循环神经网络）": {
    "pron": "re · cur · rent，/rɪˈkɝːənt/，重音在 CUR，近似“瑞-KER-恩特”；neu · ral，/ˈnʊrəl/，近似“NOO-若”。",
    "root": "来自拉丁语 recurrere“跑回来”：re- 往回 + currere 跑，和 current（水流）、course 同根。",
    "hook": "recurrent 就是跑回来：每一步的隐藏状态又“跑回”网络喂给下一步，同一组权重一圈圈地用，中文“循环”正好对上。",
    "daily": "recurring payment（定期扣款）；a recurring dream（反复做的梦）。",
    "link": "PyTorch 有 `nn.RNN`、`nn.LSTM`、`nn.GRU`；Karpathy 的 min-char-rnn 用一百来行 NumPy 手写了一个 vanilla RNN。"
  },
  "隐藏状态（hidden state）": {
    "pron": "hid · den，/ˈhɪdən/，重音在 HID，第二音节几乎吞掉，近似“HID-n”；state /steɪt/。",
    "root": "hidden 是 hide（藏）的过去分词；state 来自拉丁语 status“站立的样子、状态”，和 status、statue 同根。",
    "hook": "hidden 是藏在中间的：既不是输入也不是输出；state 是此刻的状态，像 RNN 一路揣在兜里、随时改写的小笔记本。",
    "daily": "hidden fees（隐藏收费）；state of mind（心态）。",
    "link": "`nn.RNN` 返回 (output, h_n)，h_n 就是最后一步的 hidden state；Hugging Face 用 `output_hidden_states=True` 取出每层的隐藏向量。"
  },
  "BPTT（backpropagation through time，随时间反向传播）": {
    "pron": "back · prop · a · ga · tion，/ˌbækprɑːpəˈɡeɪʃən/，重音在 GAY，近似“拜克-普饶-坡-GAY-深”。",
    "root": "back（往回）+ propagation（传播，来自拉丁语 propagare“压条繁殖、扩展”）；through time 指沿着时间步。",
    "hook": "BPTT 就是 backprop 穿越 time：把 RNN 按时间摊开成很深的网络，梯度从最后一步一路往回走，走得越远连乘越多，越容易消失或爆炸。",
    "daily": "propaganda（宣传）也来自 propagare：把思想像植物一样繁殖、传播出去。",
    "link": "PyTorch 里展开后的计算图直接 `loss.backward()` 就行；min-char-rnn 的 `lossFun` 里是手写的 BPTT。"
  },
  "LSTM（long short-term memory）": {
    "pron": "读字母 L-S-T-M；term /tɝːm/，近似“特尔姆”；mem · o · ry，/ˈmeməri/，重音在 MEM。",
    "root": "断句是 long + short-term memory：short-term memory 是心理学的“短时记忆”，long 修饰它，意思是“能保持很久的短时记忆”。",
    "hook": "普通 RNN 的隐藏状态是一份很快就忘的短时记忆；LSTM 加一条靠加法更新的 cell state，让这份短时记忆撑得更 long。",
    "daily": "short-term memory（短期记忆）；in the long term（从长远看）。",
    "link": "`nn.LSTM` 返回 output 和 (h_n, c_n)，c 就是 cell state；1997 年由 Hochreiter 和 Schmidhuber 提出。"
  },
  "GRU（gated recurrent unit）": {
    "pron": "读字母 G-R-U；gat · ed，/ˈɡeɪtɪd/，重音在 GATE，近似“GAY-踢德”；recurrent 重音在 CUR。",
    "root": "gated（带门的，gate + -ed）+ recurrent（循环的）+ unit（单元）：一个带门控的循环单元。",
    "hook": "gate 就是门：GRU 只有 update 和 reset 两扇门，LSTM 有三扇，还多一条 cell state。少一扇门，参数就更少。",
    "daily": "boarding gate（登机口）；gated community（门禁小区）。",
    "link": "`nn.GRU` 用法和 `nn.LSTM` 一样，但只返回 h_n、没有 c_n；2014 年由 Cho 等人提出。"
  },
  "seq2seq（sequence-to-sequence）": {
    "pron": "口语常读 seek-to-seek；se · quence，/ˈsiːkwəns/，重音在 SE，近似“SEE-困斯”。",
    "root": "sequence 来自拉丁语 sequi“跟随”，和 consequence（后果）、sequel（续集）同根；中间的 2 谐音 to。",
    "hook": "sequence 就是“一个跟着一个”：seq2seq 吃进一串、吐出一串，编码器先把原句读完，解码器再一个词一个词地写。",
    "daily": "in sequence（按顺序）；sequel（续集）。",
    "link": "Sutskever 等人 2014 年用 LSTM 做 seq2seq 翻译；Hugging Face 的 `AutoModelForSeq2SeqLM` 对应 T5、BART 这类模型。"
  },
  "编码器与解码器（encoder / decoder）": {
    "pron": "en · cod · er，/ɪnˈkoʊdər/，重音在 CO，近似“因-KOH-der”；de · cod · er，/diːˈkoʊdər/，近似“迪-KOH-der”。",
    "root": "code（代码、密码）前加 en-（使进入）是编码，加 de-（去除、反向）是解码；-er 表示做这件事的东西。",
    "hook": "en- 是把意思“装进”编码，de- 是把编码“拆开”还原；编码器负责读懂输入，解码器负责写出输出。",
    "daily": "decode 口语也指看懂言外之意：decode his message（读懂他的意思）。",
    "link": "GPT 是 decoder-only，BERT 是 encoder-only，T5 两者都有；Python 的 `str.encode()` 和 `bytes.decode()` 也是这一对。"
  },
  "上下文向量（context vector）": {
    "pron": "con · text，/ˈkɑːntekst/，重音在 CON，近似“KAHN-太克斯特”；vec · tor，/ˈvektər/，重音在 VEC。",
    "root": "context 来自拉丁语 contexere“编织在一起”：con- 一起 + texere 织，和 text（文本）、textile（纺织品）同根。",
    "hook": "context 是把前后文织在一起的那张网；早期 seq2seq 要把整句织进一个 vector，句子一长网就兜不住，这就是 bottleneck。",
    "daily": "out of context（断章取义）；in this context（在这个背景下）。",
    "link": "Bahdanau 注意力就是为了解决这个瓶颈；今天说的 context window 也是同一个 context。"
  },
  "注意力（attention）": {
    "pron": "at · ten · tion，/əˈtenʃən/，重音在 TEN，近似“呃-TEN-深”。",
    "root": "来自拉丁语 attendere“把心思伸向”：ad-（向）+ tendere（伸、拉），和 attend、tend 同根，tensor 也出自 tendere。",
    "hook": "attention 就是把目光“伸向”某处：生成每一步，模型都把目光伸向输入里最相关的几个词，按权重把它们的向量加起来。",
    "daily": "pay attention（注意）；attention span（注意力持续时间）。",
    "link": "论文标题 Attention Is All You Need；PyTorch 有 `nn.MultiheadAttention` 和 `F.scaled_dot_product_attention`。"
  },
  "hidden size（隐藏层大小）": {
    "pron": "hid · den，/ˈhɪdən/，重音在 HID；size /saɪz/ 结尾是浊音 z，别读成 sice。",
    "root": "hidden layer（隐藏层）的 size：隐藏层夹在输入和输出中间、从外面看不到，所以叫 hidden。",
    "hook": "hidden size 就是隐藏向量有多“宽”：越大每一步能揣的信息越多；RNN 的隐藏到隐藏矩阵是 hidden × hidden，参数随它平方增长。",
    "daily": "one size fits all（均码、一刀切）；size up（打量、估量）。",
    "link": "`nn.LSTM(input_size, hidden_size)` 的参数就叫这个；Hugging Face config 里也叫 `hidden_size`，LLaMA-7B 是 4096。"
  },
  "多层 RNN（stacked RNN）": {
    "pron": "stacked /stækt/，单音节，-ed 读 /t/，近似“斯泰克特”，不读 stack-ed。",
    "root": "stack 来自古诺尔斯语 stakkr“干草垛”，引申为一堆、一摞；stacked 就是“一层层摞起来的”。",
    "hook": "stack 是摞盘子：下层每一步的输出当上层的输入，摞得越多越深；hidden size 变大则是把每个盘子做宽。",
    "daily": "a stack of books（一摞书）；How do they stack up?（两者比起来如何）。",
    "link": "`nn.LSTM(..., num_layers=2)` 就是两层 stacked LSTM；`torch.stack` 和数据结构里的栈也都是“摞起来”。"
  },
  "截断 BPTT 与 detach（truncated BPTT）": {
    "pron": "trun · cat · ed，/ˈtrʌŋkeɪtɪd/，重音在 TRUN，近似“TRUNG-凯-踢德”；de · tach，/dɪˈtætʃ/，重音在 TACH。",
    "root": "truncate 来自拉丁语 truncare“砍去枝干”，和 trunk（树干）同根；detach = de-（去掉）+ attach（连上）。",
    "hook": "truncate 是砍断：只往回算固定步数的梯度；detach 像把车厢摘钩，数值照样往后传，梯度的链子不再连回前面。",
    "daily": "detached house（独栋房子）；feel detached（感到疏离）。",
    "link": "代码就是 `h = h.detach()`；`torch.trunc` 截掉小数部分，tokenizer 的 `truncation=True` 截掉超长输入，都是 truncate。"
  },
  "注意力分数与注意力权重（attention score / attention weights）": {
    "pron": "weights /weɪts/，gh 不发音，近似“维茨”；a · lign · ment，/əˈlaɪnmənt/，重音在 LIGN，g 也不发音。",
    "root": "score 来自古诺尔斯语 skor“刻痕”，古人刻痕计数，后指得分；weight 和 weigh（称重）同源；alignment 是“对齐”。",
    "hook": "先 score 后 weight：score 是打出来的原始分，可正可负；softmax 一“称”，变成 0 到 1 之间、加起来等于 1 的 weights。",
    "daily": "keep score（记分）；pull your weight（尽自己那份力）。",
    "link": "Hugging Face 的 `output_attentions=True` 返回的就是 softmax 后的 attention weights，即早期论文里的 alignment。"
  },
  "Bahdanau 注意力与 Luong 注意力": {
    "pron": "Bahdanau 是白俄罗斯姓，近似“巴-达-瑙”；Luong 是越南姓，近似“卢-昂”快读；ad · di · tive，/ˈædətɪv/，重音在 AD。",
    "root": "两个名字都是第一作者的姓：Dzmitry Bahdanau（2014）和 Minh-Thang Luong（2015）。additive 来自 add，multiplicative 来自 multiply。",
    "hook": "按打分方式记：Bahdanau 是 additive，用一个小网络把 q、k 变换后相加、过 tanh 再打分；Luong 是 multiplicative，直接点积相乘。",
    "link": "Transformer 走的是乘法一路：缩放点积就是点积再除以 √d_k，原论文说乘法能用高度优化的矩阵乘，更快更省内存。"
  },
  "遗忘门、输入门、输出门（forget / input / output gate）": {
    "pron": "for · get，/fərˈɡet/，重音在 GET，近似“佛-GET”；gate /ɡeɪt/，近似“给特”。",
    "root": "forget = for-（离开、去掉）+ get（得到），字面是“丢掉已得到的”；gate 是古英语就有的词，意思是门、通道。",
    "hook": "三扇门管三件事：forget gate 管旧笔记擦掉多少，input gate 管新内容写进多少，output gate 管这一步念出来多少；开度都由 sigmoid 给出。",
    "daily": "forgive and forget（既往不咎）；gatekeeper（把关人）。",
    "link": "公式里写作 f_t、i_t、o_t；常见技巧是把 forget gate 的偏置初始化成 1，让它一开始倾向于“记住”。"
  },
  "自注意力（self-attention）": {
    "pron": "self /self/，近似“塞欧夫”；at · ten · tion，/əˈtenʃən/，重音在 TEN。",
    "root": "self-（自己）+ attention：Q、K、V 全部来自同一个序列，自己对自己做注意力。",
    "hook": "self 像 selfie，自己拍自己：句子里每个 token 回头看同一句的所有 token，把上下文吸进自己的向量。",
    "daily": "self-service（自助）；self-aware（有自我意识的）。",
    "link": "和 cross-attention 相对；`nn.MultiheadAttention` 调用时写 `mha(x, x, x)`，query、key、value 都是同一个 x，就是自注意力。"
  },
  "Q、K、V（query / key / value）": {
    "pron": "que · ry，/ˈkwɪri/，重音在 QUE，近似“QUEER-瑞”；val · ue，/ˈvæljuː/，重音在 VAL，近似“VAL-优”。",
    "root": "query 来自拉丁语 quaere“去问”（quaerere 寻求），和 question、quest 同根；value 来自拉丁语 valere“值得”。",
    "hook": "像查 Python dict：query 是你要问的，key 是每个条目的标签，value 是条目内容；q 和 k 越匹配，就取越多那个 v。",
    "daily": "query 日常指询问：any queries?（有疑问吗）；value for money（物有所值）。",
    "link": "代码里是 `q = x @ W_q` 这样的三次投影；KV cache 缓存的正是 K 和 V，前面 token 的 K、V 算出来后不再变。"
  },
  "缩放点积注意力（scaled dot-product attention）": {
    "pron": "scaled /skeɪld/，单音节；prod · uct，/ˈprɑːdʌkt/，重音在 PROD，近似“PRAH-达克特”。",
    "root": "scale 来自拉丁语 scala“梯子”，引申为刻度、比例；dot product 因写作 a · b 中间那个点得名。",
    "hook": "名字就是公式三步：dot product 算 QKᵀ，scaled 除以 √d_k，attention 做 softmax 再乘 V。不缩放，维度一大 softmax 就尖得没梯度。",
    "daily": "on a scale of 1 to 10（按 1 到 10 打分）；scale down（缩小规模）。",
    "link": "PyTorch 直接有 `F.scaled_dot_product_attention(q, k, v, is_causal=True)`，底层可以调 FlashAttention 内核。"
  },
  "因果掩码（causal mask）与 masked self-attention": {
    "pron": "cau · sal，/ˈkɔːzəl/，重音在 CAU，s 读 /z/，近似“CAW-则”。",
    "root": "causal = cause（原因）+ -al，意思是“因果的”；mask 是面具、遮罩。",
    "hook": "因果关系里原因在前、结果在后，未来影响不了过去：causal mask 给后面的 token 戴上面具，分数设成 −∞，每个位置只看自己和前面。",
    "daily": "cause and effect（因果）；casual 和 causal 只差字母顺序：casual Friday（便装日）。",
    "link": "用 `torch.tril(torch.ones(T, T))` 做下三角，再 `masked_fill(mask == 0, float('-inf'))`；`AutoModelForCausalLM` 的 Causal 也是它。"
  },
  "多头注意力（multi-head attention）": {
    "pron": "mul · ti，/ˈmʌlti/，重音在 MUL，美音也常读 /ˈmʌltaɪ/；head /hed/，近似“嘿德”。",
    "root": "multi- 来自拉丁语 multus“多”；head 是“头”，这里指一组独立的注意力计算。",
    "hook": "多个头就是多双眼睛：一个头盯语法，一个头盯指代，各看各的，最后拼起来再乘 W_O 汇总，像几位专家各自看完再合并意见。",
    "daily": "multitasking（一心多用）；heads up（提个醒）。",
    "link": "`nn.MultiheadAttention(embed_dim, num_heads)`；Hugging Face config 叫 `num_attention_heads`；GQA 让几个 query 头共用一组 K、V，省 KV cache。"
  },
  "输出矩阵 W_O（output projection）": {
    "pron": "pro · jec · tion，/prəˈdʒekʃən/，重音在 JEC，近似“破-JECK-深”。",
    "root": "来自拉丁语 proicere“向前扔”：pro-（向前）+ iacere（扔），和 projector（投影仪）、reject 同根。",
    "hook": "projector 把画面投到幕布上；output projection 把各头拼起来的结果投回 embedding 空间，好加到残差上。论文里的线性层常就叫 projection。",
    "daily": "projector（投影仪）；sales projections（销售预测）。",
    "link": "nanoGPT 里叫 `c_proj`，Hugging Face 的 LLaMA 实现叫 `o_proj`，和 `q_proj`、`k_proj`、`v_proj` 并列。"
  },
  "交叉注意力（cross-attention）": {
    "pron": "cross /krɔːs/，近似“克若斯”；at · ten · tion，/əˈtenʃən/，重音在 TEN。",
    "root": "cross 最终来自拉丁语 crux“十字架”，引申为交叉、跨越。",
    "hook": "cross 是跨过去：query 在解码器这边，key 和 value 在编码器那边，注意力跨了两个模块，像译员边写译文边回头看原文。",
    "daily": "cross the street（过马路）；crossover（跨界合作）。",
    "link": "原始 Transformer 解码器每层先做 self-attention 再做 cross-attention；Stable Diffusion 也用 cross-attention 让图像看文本提示。"
  },
  "位置编码（positional encoding）": {
    "pron": "po · si · tion · al，/pəˈzɪʃənəl/，重音在 ZI，近似“破-ZI-深-诺”；encoding 重音在 CO。",
    "root": "position 来自拉丁语 ponere“放置”的过去分词 positus，和 post、deposit 同根；-al 是形容词后缀。",
    "hook": "positional encoding 就是给每个 token 编座位号：注意力眼里大家挤成一团、分不清先后，加上座位号才知道顺序。",
    "daily": "in position（就位）；position 也指职位、立场。",
    "link": "原始 Transformer 用 sin/cos 编码，GPT-2 用可学习的位置向量（nanoGPT 里叫 `wpe`），LLaMA 改用 RoPE。"
  },
  "RoPE（rotary position embedding，旋转位置编码）": {
    "pron": "RoPE 读作 rope /roʊp/，和“绳子”同音；ro · ta · ry，/ˈroʊtəri/，重音在 RO，近似“ROH-特-瑞”。",
    "root": "rotary 来自拉丁语 rota“轮子”，和 rotate（旋转）、rotation 同根；RoPE 是 Rotary Position Embedding 的缩写。",
    "hook": "rota 是轮子：把 q、k 每两维当成平面上一根指针，位置越靠后转得越多；两根指针的夹角只看位置差，点积就只和相对距离有关。",
    "daily": "rotary engine（转子发动机）；rotate the tires（轮胎换位）。",
    "link": "出自苏剑林等人的 RoFormer 论文；LLaMA 的 config 里 `rope_theta` 是旋转的基频，调大它常用来扩展上下文长度。"
  },
  "残差连接（residual connection）": {
    "pron": "re · sid · u · al，/rɪˈzɪdʒuəl/，重音在 SID，s 读 /z/，近似“瑞-ZID-珠-欧”。",
    "root": "来自拉丁语 residuus“剩下的”：re-（回）+ sedere（坐），和 reside（居住）、residue（残渣）同根。",
    "hook": "residual 是“剩下的差额”：每层只学在 x 基础上补多少 f(x)，再加回去 x + f(x)。这条加法主干像高速公路，梯度一路畅通。",
    "daily": "residue（残留物）；residual income（被动收入）。",
    "link": "nanoGPT 写成 `x = x + self.attn(self.ln_1(x))`，这条主干也叫 residual stream；做法来自 2015 年何恺明等人的 ResNet。"
  },
  "LayerNorm（layer normalization）": {
    "pron": "lay · er，/ˈleɪər/，重音在 LAY；nor · mal · i · za · tion，/ˌnɔːrmələˈzeɪʃən/，重音在 ZAY。",
    "root": "layer（层）+ normalization（归一化）：在一层的全部特征上做归一化，也就是对每个 token 自己的向量算均值和方差。",
    "hook": "对比着记：BatchNorm 竖着在一批样本之间算，LayerNorm 横着在一个 token 的各维里算，所以不依赖 batch，单条请求也能用。",
    "daily": "layer cake（夹层蛋糕）；dress in layers（多穿几层）。",
    "link": "`nn.LayerNorm(n_embd)` 自带 γ、β（weight、bias）；nanoGPT 里叫 `ln_1`、`ln_2`、`ln_f`。"
  },
  "RMSNorm（root mean square normalization）": {
    "pron": "读字母 R-M-S 再加 norm；square /skwer/，近似“斯奎尔”；mean /miːn/。",
    "root": "root mean square 从后往前读就是算法：先 square（平方），再 mean（平均），最后 root（开根号）。",
    "hook": "x 每一维平方、取平均、开根号得到 RMS，再用 x 除以它、乘 γ。比 LayerNorm 少了“减均值”和 β，算得更省。",
    "daily": "root cause（根本原因）；mean 另有“刻薄”义：don't be mean（别这么刻薄）。",
    "link": "常写成 `x * torch.rsqrt(x.pow(2).mean(-1, keepdim=True) + eps)`，rsqrt 就是 1/√x；新版 PyTorch 也有 `nn.RMSNorm`。"
  },
  "FFN（feed-forward network，前馈网络）": {
    "pron": "读字母 F-F-N；feed-for · ward，/ˈfiːdˈfɔːrwərd/，两个词都重读，近似“FEED-FOR-沃德”。",
    "root": "feed（喂）+ forward（向前）：数据只往前喂、不绕回来，正好和 recurrent（循环）相对。",
    "hook": "前馈就是只进不退的流水线：每个 token 单独进去，先放大到 4 倍宽，过激活，再压回来。注意力负责 token 之间交流，FFN 负责各自思考。",
    "daily": "feedback（反馈）是往回喂；fast-forward（快进）。",
    "link": "nanoGPT 里叫 `MLP`，由 `c_fc` 和 `c_proj` 组成；LLaMA 的 FFN 是 SwiGLU，对应 `gate_proj`、`up_proj`、`down_proj`。"
  },
  "上下文长度（context length / context window）": {
    "pron": "length /leŋkθ/，ng 后常带个轻 k 音再接 th，近似“楞克-θ”。",
    "root": "length = long + -th（名词后缀，同 width、depth）；window 来自古诺尔斯语 vindauga“风眼”。",
    "hook": "context window 就是一扇窗：模型一次只能透过它看到 N 个 token，窗外的看不见；prompt 加生成的内容都得挤在这扇窗里。",
    "daily": "window of opportunity（机会窗口）；at length（终于、详尽地）。",
    "link": "Hugging Face config 里常叫 `max_position_embeddings`，nanoGPT 叫 `block_size`，vLLM 启动参数是 `--max-model-len`。"
  },
  "unembedding 与 lm_head（language model head）": {
    "pron": "lm_head 一般读作 L-M head；un · em · bed · ding，/ˌʌnɪmˈbedɪŋ/，重音在 BED。",
    "root": "lm 是 language model；head 指接在主干最后、负责具体任务的那一层；unembedding = un-（反向）+ embedding。",
    "hook": "embedding 把 token 变成向量，unembedding 反过来把向量变回每个 token 的分数，一进一出；head 像身体顶上的头，主干算完由它“开口”。",
    "link": "nanoGPT 里是 `self.lm_head = nn.Linear(n_embd, vocab_size, bias=False)`，输出形状为 (B, T, vocab_size) 的 logits。"
  },
  "权重共享（weight tying）": {
    "pron": "ty · ing，/ˈtaɪɪŋ/，重音在 TY，近似“TIE-ing”，就是 tie 的 -ing 形式，ie 变 y。",
    "root": "tie（绑、系）+ -ing；weight tying 就是把两处权重“绑”在一起，共用同一份参数。",
    "hook": "像系领带把两头系在一起：输入 embedding 和输出 lm_head 用同一个矩阵，改一个另一个跟着变，省下 vocab_size × n_embd 个参数。",
    "daily": "tie the knot（结婚）；It's a tie（打平了）。",
    "link": "nanoGPT 一行搞定：`self.transformer.wte.weight = self.lm_head.weight`；Hugging Face config 里是 `tie_word_embeddings`。"
  },
  "tokenizer（分词器）": {
    "pron": "to · ken · iz · er，/ˈtoʊkənaɪzər/，重音在 TO，近似“TOH-肯-奈-zer”。",
    "root": "token 来自古英语 tācen“记号、标志”，和 teach 是亲戚；-ize“使成为”，-er“做事者”：把文本变成 token 的工具。",
    "hook": "token 原意是代币、筹码：像游戏厅把钱换成一枚枚币，tokenizer 把文字换成一枚枚 token，每枚都有编号 ID。",
    "daily": "as a token of thanks（聊表谢意）；subway token（地铁代币）。",
    "link": "Hugging Face 用 `AutoTokenizer.from_pretrained(name)`，`encode` 和 `decode` 一来一回；OpenAI 的 `tiktoken` 也是 tokenizer。"
  },
  "BPE（byte pair encoding，字节对编码）": {
    "pron": "读字母 B-P-E；byte /baɪt/，和 bite 同音，近似“拜特”；en · cod · ing，/ɪnˈkoʊdɪŋ/，重音在 CO。",
    "root": "byte（字节）+ pair（一对）+ encoding（编码）：原是 Philip Gage 1994 年提出的压缩算法，把最常见的字节对换成一个新符号。",
    "hook": "名字就是做法：不断找出现最多的相邻 pair，merge 成一个新 token；t 和 h 常挨着就先合成 th，再和 e 合成 the。",
    "daily": "a pair of shoes（一双鞋）；pair up（结对）。",
    "link": "GPT-2 用 byte-level BPE，词表 50257；OpenAI 的 `tiktoken` 和 Karpathy 的 minbpe 都实现了它。"
  },
  "特殊 token（special token）": {
    "pron": "spe · cial，/ˈspeʃəl/，重音在 SPE，近似“SPEH-修”；to · ken，/ˈtoʊkən/，重音在 TO，近似“TOH-肯”。",
    "root": "special 来自拉丁语 specialis“特定种类的”，源于 species“种类、外观”，和 specific 同根。",
    "hook": "special token 像剧本里的舞台提示：不是台词，却告诉模型“到此结束”“轮到谁说话”。",
    "daily": "special offer（特价）；nothing special（没什么特别的）。",
    "link": "GPT-2 的 `<|endoftext|>` ID 是 50256；`tokenizer.special_tokens_map` 列出全部特殊 token，decode 时加 `skip_special_tokens=True` 去掉它们。"
  },
  "EOS 与 BOS（end / beginning of sequence）": {
    "pron": "读字母 E-O-S、B-O-S；se · quence，/ˈsiːkwəns/，重音在 SE，近似“SEE-困斯”。",
    "root": "EOS = end of sequence，BOS = beginning of sequence；有时写 SOS，即 start of sequence。",
    "hook": "B 是 Begin，E 是 End，像书的封面和封底：模型一写出 EOS 就是“全文完”，推理停止。makemore 用一个 . 兼当封面和封底。",
    "daily": "from beginning to end（从头到尾）；end of story（就这样，没什么可说了）。",
    "link": "Hugging Face 有 `tokenizer.eos_token_id`，`generate()` 生成出 EOS 就停；vLLM 的 `SamplingParams` 里有 `ignore_eos`。"
  },
  "对话模板（chat template）": {
    "pron": "tem · plate，/ˈtemplət/，重音在 TEM，近似“TEM-普勒特”，美音也有人读 /ˈtempleɪt/。",
    "root": "template 早期拼作 templet，指工匠的样板，后来受 plate（板）影响改了拼法；chat 是 chatter（闲聊）的缩略。",
    "hook": "template 就是填空样板：system、user、assistant 各有固定格子，按格子填好对话，最后空一格“轮到 assistant”，模型从那里接着写。",
    "daily": "resume template（简历模板）；let's chat（聊聊）。",
    "link": "Hugging Face 用 `tokenizer.apply_chat_template(messages, add_generation_prompt=True)`；vLLM 的 OpenAI 兼容接口会自动套用模板。"
  },
  "greedy decoding（贪心解码）": {
    "pron": "gree · dy，/ˈɡriːdi/，重音在 GREE，美音 d 轻弹，近似“GREE-迪”；de · cod · ing，/diːˈkoʊdɪŋ/，重音在 CO。",
    "root": "greedy = greed（贪婪）+ -y；decoding = de-（反向）+ code + -ing，从模型输出里“解”出文字。",
    "hook": "贪心就是只顾眼前：每步都抓概率最大的 token，不考虑以后，像下棋只看一步，可能错过整体更好的那句话。",
    "daily": "Don't be greedy（别太贪心）；greedy for money（贪财）。",
    "link": "就是对 logits 取 `argmax`；Hugging Face 里 `generate(do_sample=False)`，vLLM 里设 `temperature=0` 都等于贪心解码。"
  },
  "beam search（束搜索）": {
    "pron": "beam，/biːm/，单音节长元音，近似“BEEM（逼-姆）”，别读成 bin 或 bem；search /sɜːrtʃ/ 要卷舌。",
    "root": "beam 来自古英语 bēam，原指“树、木梁”，和德语 Baum（树）同源，后来引申为一道“光束”。",
    "hook": "手电筒的光束只照亮前方窄窄一条：每步只留宽度为 k 的一束候选往前照，beam width 就是光束宽度，k = 1 时退化成 greedy。",
    "daily": "laser beam（激光束）；balance beam（平衡木）；beam with joy（笑得满面放光）。",
    "link": "HuggingFace `model.generate(num_beams=4)` 就是 beam 宽度 4；翻译、摘要常用，开放式聊天一般改用采样。"
  },
  "temperature（温度）": {
    "pron": "tem · per · a · ture，/ˈtɛmpərətʃər/，重音在 TEM，口语常吞掉一个音节，近似“TEM-坡-若-cher”。",
    "root": "来自拉丁语 temperare“调和、使适度”，和 temper（脾气）、temperate（温和的）同根。",
    "hook": "temperare 就是“调火候”：T 小则分布尖、输出稳，T 大则分布平、输出野，T → 0 等于 greedy。",
    "daily": "room temperature（室温）；run a temperature（发烧）。",
    "link": "OpenAI API 和 vLLM 的 `SamplingParams` 都有 `temperature` 参数；实现就是 `softmax(logits / T)`。"
  },
  "top-k 采样（top-k sampling）": {
    "pron": "sam · pling，/ˈsæmplɪŋ/，重音在 SAM，a 是张大嘴的 /æ/，近似“SAM-噗林”；top-k 读 top-kay。",
    "root": "sample 是 example（样例）的缩略变体，经古法语 essample 来自拉丁语 exemplum；-ing 把动作名词化。",
    "hook": "sample 就是抽一个样例：top-k 只在排行榜前 k 名里按概率抽奖，长尾里的离谱词连抽奖资格都没有。",
    "daily": "free sample（免费小样、试吃）；blood sample（血样）。",
    "link": "HF `generate(do_sample=True, top_k=50)`；`torch.topk(logits, k)` 先取出前 k 大再采样。"
  },
  "top-p 采样（nucleus sampling）": {
    "pron": "nu · cle · us，/ˈnuːkliəs/，重音在 NU，近似“NOO-克利-厄斯”；复数 nuclei /ˈnuːkliaɪ/。",
    "root": "拉丁语 nucleus“果仁、核心”，是 nux（坚果）的指小形式，原义“小坚果里的仁”。",
    "hook": "只取“果核”：按概率从高到低累加到 p 的那一小撮词就是 nucleus，只在核里采样；nuclear（核的）同根。",
    "daily": "the nucleus of the team（团队的骨干核心）；nuclear family（核心家庭）。",
    "link": "参数名叫 `top_p`（如 0.9），HF、vLLM、OpenAI API 通用；出自论文 The Curious Case of Neural Text Degeneration。"
  },
  "重复惩罚（repetition penalty）": {
    "pron": "rep · e · ti · tion，/ˌrɛpəˈtɪʃən/，重音在 TISH，近似“瑞-pe-TISH-恩”；penalty /ˈpɛnəlti/ 重音在 PEN。",
    "root": "repetition 来自拉丁语 repetere：re- 再 + petere 寻求；penalty 来自拉丁语 poena“惩罚”，和 pain、punish 同源。",
    "hook": "penalty 就是足球里的“罚”：同一个词每多说一遍（repeat）就被罚掉一点分，车轱辘话自然少了。",
    "daily": "penalty kick（点球）；death penalty（死刑）。",
    "link": "HF 参数 `repetition_penalty`、`no_repeat_ngram_size`；OpenAI 对应 `presence_penalty`、`frequency_penalty`。"
  },
  "预训练（pretraining）": {
    "pron": "pre · train · ing，/priˈtreɪnɪŋ/，重音在 TRAIN，近似“扑瑞-TREY-宁”。",
    "root": "pre- 是拉丁前缀“在…之前”；train 来自古法语 trainer“拖、拉”，最早指把枝条拉成想要的形状，后来才有“训练”义。",
    "hook": "中文“预”正对 pre-：正式干活前先在海量文本上打底子，之后再 fine-tune。GPT 的 P 就是 Pre-trained。",
    "daily": "preview（预览）、prepaid（预付）、pre-order（预订）里的 pre- 都是“预”。",
    "link": "GPT = Generative Pre-trained Transformer；目标就是“预测下一个 token”，产出 base model，是最贵的一步。"
  },
  "基础模型（base model）": {
    "pron": "base，/beɪs/，结尾是清音 /s/ 不是 /z/，近似“贝斯”。",
    "root": "base 经拉丁语来自希腊语 basis“脚步、立足点”，和 basic、basis 同根。",
    "hook": "base 是地基：预训练打好了地基还没装修（SFT、RLHF），所以只会顺着往下续写，不会好好回答问题。",
    "daily": "base camp（大本营）；touch base（碰个头、联系一下）。",
    "link": "HuggingFace 上同一模型常有两版权重：`Meta-Llama-3-8B` 是 base，`Meta-Llama-3-8B-Instruct` 是指令版。"
  },
  "指令微调（SFT，supervised fine-tuning）": {
    "pron": "su · per · vised，/ˈsuːpərvaɪzd/，重音在 SOO，近似“SOO-坡-外z-d”。",
    "root": "supervise = super- 在上方 + vis 看（vision、visible），“从上面看着”；fine-tune 原指把乐器的音调细细调准。",
    "hook": "supervisor 是盯着你干活的导师：SFT 有人写好“指令 → 好回答”的标准答案盯着模型学；fine-tune 是把能响的琴再调准。",
    "daily": "PhD supervisor（博士导师）；fine-tune the plan（微调计划）。",
    "link": "Hugging Face TRL 库有 `SFTTrainer`；损失还是普通的下一个 token 交叉熵，只是数据换成了指令样本。"
  },
  "RLHF（reinforcement learning from human feedback）": {
    "pron": "re · in · force · ment，/ˌriːɪnˈfɔːrsmənt/，重音在 FORCE，近似“瑞-in-FORCE-门特”；RLHF 逐字母读。",
    "root": "R 是 reinforcement（re- 再 + in- 使 + force 力：再加一把力），L 是 learning，H 是 human，F 是 feedback（喂回去）。",
    "hook": "训狗时做对了就给零食，叫 positive reinforcement（正强化）；RLHF 把人类的打分“喂回去”，给好回答一遍遍加力。",
    "daily": "send in reinforcements（派援兵）。",
    "link": "经典流程：SFT → 用人类排序训练 reward model → 用 PPO 优化语言模型，InstructGPT 就是这么做的。"
  },
  "长度归一化（length normalization / length penalty）": {
    "pron": "nor · mal · i · za · tion，/ˌnɔːrmələˈzeɪʃən/，重音在 ZAY，近似“诺-么-了-ZAY-神”。",
    "root": "拉丁语 norma 是木匠的直角尺，normal 本义“合乎直角尺、标准的”；-ize 使…化，-ation 名词化；penalty 是“罚”。",
    "hook": "换一把标准尺再比：整句 log 概率除以长度的 α 次方，长句不再因为连乘项多而吃亏，短句不再白占便宜。",
    "daily": "back to normal（恢复正常）；the new normal（新常态）。",
    "link": "HF `generate` 的 `length_penalty` 就是这个 α，只在 beam search 时生效，大于 0 偏向长句。"
  },
  "重排序（re-ranking）": {
    "pron": "re · rank · ing，/riˈræŋkɪŋ/，重音在 RANK，a 是 /æ/，近似“瑞-RANK-ing”。",
    "root": "re- 再 + rank 排名、等级（来自古法语 ranc“一排、行列”）+ -ing 名词化：再排一次名。",
    "hook": "选秀先海选（beam search 出 n-best 列表），再请专业评委按另一套标准“重新排名”，挑出整句最好的那个。",
    "daily": "rank and file（普通成员、基层）；high-ranking official（高级官员）。",
    "link": "RAG 里的 reranker 是同一思路：先粗检索一批，再用 cross-encoder 精排；这里排的是整句候选。"
  },
  "奖励模型（reward model）": {
    "pron": "re · ward，/rɪˈwɔːrd/，重音在 WARD，近似“瑞-WORD”。",
    "root": "来自古北部法语 rewarder“注视、关照”，和 regard（看待）是同一个词的两种拼法，后来才有“回报”义。",
    "hook": "reward 和 regard 是双胞胎：先“看”你的回答，再给“回报”。奖励模型就是那个看完就打分的评委。",
    "daily": "high risk, high reward（高风险高回报）；offer a reward（悬赏）。",
    "link": "RLHF 的第二步训练它，TRL 有 `RewardTrainer`；best-of-N 就是生成 N 个回答，让它挑最高分。"
  },
  "对比解码（contrastive decoding）": {
    "pron": "con · tras · tive，/kənˈtræstɪv/，重音在 TRAS，近似“肯-TRAS-踢夫”；de · cod · ing /diˈkoʊdɪŋ/，重音在 CODE。",
    "root": "contrast 来自拉丁语 contra-“相对”+ stare“站”，面对面站着才看出差别；-ive 是形容词后缀；decode = de- 解开 + code。",
    "hook": "让大小两个模型面对面站着比：两者都爱说的空话、重复被 log p_大 − log p_小 抵消，只剩大模型独有的好词。",
    "daily": "in contrast（相比之下）；contrast ratio（屏幕对比度）。",
    "link": "别和 contrastive learning（对比学习，如 CLIP）混淆：那个是训练时拉近正样本、推开负样本。"
  },
  "unlikelihood 训练（unlikelihood training）": {
    "pron": "un · like · li · hood，/ʌnˈlaɪklihʊd/，重音在 LIKE，近似“昂-LIKE-里-胡d”。",
    "root": "un- 否定 + likely 可能的 + -hood 名词后缀（childhood、neighborhood）；likelihood 就是统计里的“似然”。",
    "hook": "普通训练是最大化 likelihood，让对的词更可能；un-likelihood 反着来，把不该出现的词压成“不太可能”。",
    "daily": "in all likelihood（十有八九）。",
    "link": "最大似然就是最小化 `F.cross_entropy`；unlikelihood 再加一项 −log(1 − p)，专门压低前文已出现过的词。"
  },
  "typical sampling（典型采样）": {
    "pron": "typ · i · cal，/ˈtɪpɪkəl/，重音在 TIP，y 读短 /ɪ/，近似“TIP-pi-扣”，别读成“太-pi-扣”。",
    "root": "type 来自希腊语 typos“敲出的印痕、模子”；typical 就是“合乎模子的、有代表性的”。",
    "hook": "typical 就是“和平均水平差不多”：意外程度 −log p 最接近熵（平均意外）的词才典型，太好猜和太离谱的都不算。",
    "daily": "a typical day（平常的一天）；That's so typical of him!（他就这德行！）",
    "link": "HF 参数 `typical_p`（如 0.95）；熵 H = −Σ p log p，就是“平均意外程度”。"
  },
  "min-p 采样（min-p sampling）": {
    "pron": "min-p 读 /ˈmɪn piː/，近似“MIN-pee”；min 是 minimum /ˈmɪnəməm/ 的缩写，重音在 MIN。",
    "root": "min 来自拉丁语 minimus“最小的”，和 minor、minus 同根；p 是 probability（概率）。",
    "hook": "门槛跟着最高分浮动：最高概率 0.8、min_p = 0.1，门槛就是 0.08；最高只有 0.2 时，门槛降到 0.02。",
    "daily": "minimum wage（最低工资）；keep it to a minimum（尽量少）。",
    "link": "vLLM `SamplingParams(min_p=0.05)`，HF `generate` 也有 `min_p` 参数。"
  },
  "推理（inference）": {
    "pron": "in · fer · ence，/ˈɪnfərəns/，重音在 IN，近似“IN-佛-任斯”；动词 infer /ɪnˈfɜːr/ 重音挪到 FER。",
    "root": "拉丁语 inferre“带进来、得出”：in- 进 + ferre 带、搬（transfer、refer 同根），-ence 是名词后缀。",
    "hook": "把输入“带进”模型、“得出”答案。注意中文“推理”也指 reasoning（思考），推理平台说的是 inference。",
    "daily": "draw an inference（得出推论）。",
    "link": "PyTorch 推理时包在 `torch.inference_mode()` 或 `torch.no_grad()` 里，关掉梯度、只做前向。"
  },
  "KV cache（key-value cache）": {
    "pron": "cache，/kæʃ/，和 cash（现金）同音，近似“卡什”，不要读成“卡切”；KV 读 kay-vee。",
    "root": "K 是 key（键），V 是 value（值），和 Python dict 的键值同一说法；cache 来自法语 cacher“藏起来”。",
    "hook": "cache 就是 cash：把算过的 K、V 像现金一样存着，下次直接花，不用为前文重新挣一遍。",
    "daily": "clear the browser cache（清浏览器缓存）；a weapons cache（武器藏匿点）。",
    "link": "HF 里 `use_cache=True` 会返回 `past_key_values`；每 token 占用 = 层数 × 2 × K 维度 × 字节数。"
  },
  "TTFT（time to first token，首 token 延迟）": {
    "pron": "四个字母逐个读 T-T-F-T；全称都是简单词，注意 first /fɜːrst/ 要卷舌，token /ˈtoʊkən/ 重音在 TO。",
    "root": "字面就是 time（时间）to（直到）first token（第一个 token）：从请求到达到吐出第一个 token 的时间。",
    "hook": "聊天框里光标一直闪、迟迟不出字的那段空白就是 TTFT；它主要花在排队和 prefill 上。",
    "link": "vLLM 的压测脚本会报 Mean、Median、P99 TTFT；长 prompt 会拉高它，前缀缓存能压低它。"
  },
  "TPOT 与 ITL（time per output token / inter-token latency）": {
    "pron": "la · ten · cy，/ˈleɪtənsi/，重音在 LAY，近似“LAY-疼-see”；in · ter /ˈɪntər/；TPOT、ITL 都逐字母读。",
    "root": "inter- 是拉丁前缀“在…之间”（internet、interval）；latency 来自拉丁语 latere“潜藏”，原义“潜伏状态”，引申为延迟。",
    "hook": "inter-token 就是“两个 token 之间”的空隙：ITL 是每一下的间隔，TPOT 是平均每个输出 token 花多久，就是用户看到的打字速度。",
    "daily": "low latency（低延迟）；latency-sensitive（对延迟敏感的）。",
    "link": "vLLM 压测同时报 TPOT 和 ITL，两者主要由 decode 决定；MLA 里的 latent 和 latency 同根。"
  },
  "吞吐（throughput）": {
    "pron": "through · put，/ˈθruːpʊt/，重音在 THROUGH，th 要咬舌 /θ/，近似“THROO-普特”。",
    "root": "复合词：through（穿过）+ put（放），和 input、output 同一构词，指单位时间“穿过”系统的量。",
    "hook": "水管看两件事：水多快流到是 latency，每秒流过多少是 throughput；batch 开大就像把水管加粗。",
    "daily": "passenger throughput（客流吞吐量），机场、港口、工厂都这么说。",
    "link": "单位常用 tokens/s 或 requests/s；压测时画 throughput 和 latency 的曲线，找满足延迟要求时吞吐最高的点。"
  },
  "FLOPs（floating point operations）": {
    "pron": "flops，/flɑːps/，单音节，近似“弗拉普斯”，和 flop（失败、扑通倒下）同音；floating /ˈfloʊtɪŋ/。",
    "root": "FLOP 取 FLoating-point OPeration 的字母：FL 来自 floating（浮动的），OP 来自 operation；小写 s 是复数。",
    "hook": "小数点会“漂”：1.5e3、1.5e-3 小数点浮来浮去，所以叫 floating point。小写 s 是“很多次”，大写 S 是“每秒”。",
    "daily": "The movie was a flop.（电影扑街了。）；flip-flops（人字拖）。",
    "link": "前向每 token 约 2 × 参数量 FLOPs；GPU 规格表上的 TFLOPS 是大写 S，指每秒万亿次。"
  },
  "HBM 与显存带宽（memory bandwidth）": {
    "pron": "band · width，/ˈbændwɪdθ/，重音在 BAND，结尾 th 咬舌，近似“BAND-维兹”；HBM 逐字母读。",
    "root": "HBM = high-bandwidth memory；bandwidth = band（频带）+ width（宽度），原指信号占的频率范围，后指每秒能传多少数据。",
    "hook": "带宽就是路有多宽：HBM 是把内存芯片层层堆叠、贴着 GPU 修的超宽马路；decode 每步都要把权重整个拉一遍，路宽决定速度。",
    "daily": "I don't have the bandwidth for that.（我没精力管这事。）",
    "link": "batch 很小时粗估 decode 上限：每秒 token 数约等于带宽 ÷ 权重字节数，H100 带宽约 3.35 TB/s。"
  },
  "算术强度（arithmetic intensity）": {
    "pron": "a · rith · me · tic，/əˈrɪθmətɪk/，重音在 RITH，近似“厄-RITH-么-tic”；作形容词常读 /ˌærɪθˈmɛtɪk/，重音挪到 MET。",
    "root": "arithmetic 来自希腊语 arithmos“数”，即“数数的技艺”；intensity 来自拉丁语 intendere“拉紧”，和 tension 同根。",
    "hook": "搬一箱砖能砌多少墙：每搬 1 字节做的运算越多，活儿越“密”；高于临界值（H100 约 295）就是 compute-bound。",
    "daily": "HIIT（high-intensity interval training，高强度间歇训练）。",
    "link": "batch = 1 的 decode，BF16 每个权重 2 字节只做 2 次运算，强度约 1，远低于 295，所以带宽受限。"
  },
  "roofline 模型": {
    "pron": "roof · line，/ˈruːflaɪn/，重音在 ROOF，近似“ROOF-莱恩”。",
    "root": "复合词：roof（屋顶）+ line（线），因为画出来的图像一道斜坡接一段平顶的屋檐。",
    "hook": "左边斜坡是带宽 × 强度（memory-bound），右边平顶是算力上限（compute-bound），两线交点叫 ridge point（屋脊点）。",
    "daily": "hit the roof（大发雷霆；价格涨到顶）；a roof over your head（有个安身之处）。",
    "link": "屋脊点横坐标 = 峰值算力 ÷ 带宽，H100 约 295 FLOPs/byte，也就是区分算力受限和带宽受限的临界算术强度。"
  },
  "算力受限与带宽受限（compute-bound / memory-bound）": {
    "pron": "com · pute，/kəmˈpjuːt/，重音在 PYOOT，近似“肯-PYOOT”；bound /baʊnd/，近似“棒d”。",
    "root": "bound 是 bind（捆绑）的过去分词，X-bound 即“被 X 绑住”；compute 来自拉丁语 com- 一起 + putare 计算。",
    "hook": "看是谁拴住了你：compute-bound 被算力拴住，memory-bound 被搬数据拴住；prefill 是前者，小 batch 的 decode 是后者。",
    "daily": "snowbound（被大雪困住）；housebound（困在家里出不去）。",
    "link": "后端熟悉的 CPU-bound、I/O-bound 是同一构词；用 roofline 一画就知道落在哪一边。"
  },
  "MFU（model FLOPs utilization）": {
    "pron": "u · ti · li · za · tion，/ˌjuːtələˈzeɪʃən/，重音在 ZAY，近似“优-te-了-ZAY-神”；MFU 逐字母读。",
    "root": "M 是 model，F 是 FLOPs，U 是 utilization（拉丁语 uti“使用”，和 use、utility 同根）。",
    "hook": "只算模型“本该做”的运算：重算、padding 这类白干的都不算，像出勤率只数干正事的时间，所以叫 model FLOPs。",
    "daily": "capacity utilization（产能利用率）；public utilities（水电煤等公用事业）。",
    "link": "PaLM 论文提出的指标；训练时常用 6 × 参数量 × 每秒 token 数 ÷ 峰值 FLOPS 来估算。"
  },
  "精度：FP32、FP16、BF16": {
    "pron": "pre · ci · sion，/prɪˈsɪʒən/，重音在 SIZH，中间是 /ʒ/ 不是 /s/，近似“扑瑞-SIZH-恩”。",
    "root": "来自拉丁语 praecidere“切掉前端”：prae- 前 + caedere 切（decide、concise 同根）；BF 是 brain floating point，出自 Google Brain。",
    "hook": "precise 就是“切得齐”：FP32 尾数 23 位切得最细；BF16 尾数只有 7 位，但指数 8 位和 FP32 一样，范围大、不易溢出。",
    "daily": "precision engineering（精密工程）。",
    "link": "PyTorch 里是 `torch.float32`、`torch.float16`、`torch.bfloat16`；70B 模型的 BF16 权重约 140 GB。"
  },
  "MQA 与 GQA（multi-query / grouped-query attention）": {
    "pron": "que · ry，/ˈkwɪri/，重音在 QUE，近似“QUI-瑞”，不是“快瑞”；MQA、GQA 逐字母读。",
    "root": "multi- 是拉丁语“多”；query 来自拉丁语 quaerere“问、寻求”（question、quest 同根）；grouped 是“分组的”。",
    "hook": "一群提问者（query 头）共用参考书（K、V）：MQA 全班共用一本，GQA 每组一本，书少了 KV cache 就小了。",
    "daily": "SQL query（数据库查询）；a quick query（问个小问题）。",
    "link": "HF 配置里 `num_key_value_heads` 小于 `num_attention_heads` 就是 GQA，等于 1 就是 MQA。"
  },
  "MLA（multi-head latent attention）": {
    "pron": "la · tent，/ˈleɪtənt/，重音在 LAY，近似“LAY-疼特”；MLA 逐字母读。",
    "root": "M 是 multi-head（多头），L 是 latent（拉丁语 latere“潜藏”，潜在的），A 是 attention（ad- 朝向 + tendere 伸，“把心伸过去”）。",
    "hook": "latent 就是“藏起来的”：K、V 被压成一个很短的潜在向量潜伏在 cache 里，用时再还原；和 latency（延迟）同根。",
    "daily": "latent talent（潜在的天赋）；a latent infection（潜伏感染）。",
    "link": "DeepSeek-V2、V3 用 MLA，KV cache 比 GQA 还小；Stable Diffusion 的 latent space（潜空间）也是这个词。"
  },
  "ISL 与 OSL（input / output sequence length）": {
    "pron": "se · quence，/ˈsiːkwəns/，重音在 SEE，近似“SEE-快斯”；length /lɛŋkθ/ 结尾咬舌；ISL、OSL 逐字母读。",
    "root": "I 是 input，O 是 output，S 是 sequence（拉丁语 sequi“跟随”，一个接一个），L 是 length（long 的名词形式）。",
    "hook": "sequence 是一个跟着一个：sequel（续集）、consecutive（连续的）同根。ISL 决定 prefill 有多重，OSL 决定 decode 走几步。",
    "daily": "sequel（续集）；in sequence（按顺序）。",
    "link": "压测常写成 ISL/OSL = 1024/128；vLLM 压测脚本的 `--random-input-len`、`--random-output-len` 设的就是它们。"
  },
  "端到端延迟（E2E latency）": {
    "pron": "E2E 读作 E-to-E /ˌiː tə ˈiː/，2 借 two 和 to 同音；la · ten · cy /ˈleɪtənsi/，重音在 LAY。",
    "root": "E2E 即 end-to-end，从一端到另一端；数字 2 代替 to，和 P2P、B2B 一样；latency 来自拉丁语 latere“潜藏”。",
    "hook": "从头到尾掐一次表：从发出请求到收完最后一个 token，约等于 TTFT + TPOT × (输出 token 数 − 1)。",
    "daily": "end-to-end encryption（端到端加密）；end-to-end testing（端到端测试）。",
    "link": "聊天场景更看 TTFT 和 TPOT，离线批处理更看 E2E；vLLM 压测脚本也会报 E2E latency。"
  },
  "推理引擎（inference engine）": {
    "pron": "en · gine，/ˈɛndʒɪn/，重音在 EN，近似“EN-进”；inference 重音在 IN。",
    "root": "engine 来自拉丁语 ingenium“天赋、巧思”，和 ingenious（巧妙的）、engineer 同根，最早指巧妙的机关。",
    "hook": "engine 是“巧机关”：vLLM、SGLang 把请求调度、批处理、KV cache 显存、GPU kernel 巧妙拼在一起，让 GPU 一刻不停地转。",
    "daily": "search engine（搜索引擎）；fire engine（消防车）。",
    "link": "vLLM 用 `from vllm import LLM` 做离线推理，用 `vllm serve` 起在线服务；TensorRT-LLM、SGLang 是同类。"
  },
  "static batching（静态批处理）": {
    "pron": "stat · ic，/ˈstætɪk/，重音在 STAT，a 是 /æ/，近似“STAT-ick”；batch /bætʃ/，近似“拜赤”。",
    "root": "static 来自希腊语 statikos“使站住的”，和 stand、state 同源；batch 原指“一炉烤的量”，和 bake 同源。",
    "hook": "一炉面包要等最慢那块烤熟才能整炉出炉，炉门一关中途不动就是 static；先烤好的只能在炉里干等。",
    "daily": "a batch of cookies（一炉饼干）；static electricity（静电）。",
    "link": "后端的批量写库、攒批发 Kafka 也叫 batch；推理引擎里它已被 continuous batching 取代。"
  },
  "continuous batching（连续批处理）": {
    "pron": "con · tin · u · ous，/kənˈtɪnjuəs/，重音在 TIN，近似“肯-TIN-纽-厄斯”。",
    "root": "拉丁语 continuus“连在一起的”，来自 continere：con- 一起 + tenere 握住（contain、tenant 同根）。",
    "hook": "像回转寿司：传送带一直转，吃完的盘子马上撤、新盘子马上补，不用等整桌吃完；每生成一步就重新组一次 batch。",
    "daily": "continuous improvement（持续改进）。",
    "link": "CI/CD 里的 C 就是 continuous；Orca 论文叫 iteration-level scheduling，vLLM、SGLang 默认都这样调度。"
  },
  "chunked prefill（分块 prefill）": {
    "pron": "chunked，/tʃʌŋkt/，单音节，近似“昌k特”，-ed 读 /t/；pre · fill /ˈpriːfɪl/，重音在 PRE。",
    "root": "chunk 是 chuck（一截木头、一块肉）的变体，指“一大块”；prefill = pre- 预先 + fill 填，先把 prompt 的 KV cache 填好。",
    "hook": "一大块牛排切成小块，和别人的 decode 小菜拼在同一盘里上桌，谁都不用干等那块大牛排煎完。",
    "daily": "a chunk of time（一大段时间）；chunky（粗粗胖胖的）。",
    "link": "vLLM 的开关是 `--enable-chunked-prefill`；RAG 里把文档切块叫 chunking，同一个词。"
  },
  "内部碎片与外部碎片（internal / external fragmentation）": {
    "pron": "frag · men · ta · tion，/ˌfræɡmənˈteɪʃən/，重音在 TAY，近似“弗rag-门-TAY-神”；internal /ɪnˈtɜːrnəl/ 重音在 TER。",
    "root": "fragment 来自拉丁语 frangere“打碎”（fracture、fragile、fraction 同根）；internal、external 即“里面的”“外面的”。",
    "hook": "fragile 是“易碎”：内部碎片是分到手却坐不满的座位，外部碎片是空座零零散散、凑不出一排连座。",
    "daily": "Fragile, handle with care.（易碎，小心轻放。）",
    "link": "操作系统课里的同一对概念；vLLM 的 PagedAttention 把 KV cache 切成小 block 分页管理，就是为了消灭它们。"
  },
  "抢占（preemption）：swap 与 recompute": {
    "pron": "pre · emp · tion，/priˈɛmpʃən/，重音在 EMP，近似“扑瑞-EMP-神”。",
    "root": "拉丁语 prae- 在前 + emere 买：原指“优先购买权”，引申为“抢先占有”。",
    "hook": "pre-empt = 抢先买下：显存不够时有人先占住，被挤掉的请求要么 swap 到 CPU 内存，要么丢掉之后 recompute。",
    "daily": "a pre-emptive strike（先发制人的打击）。",
    "link": "操作系统的抢占式调度叫 preemptive scheduling；K8s 按 PriorityClass 驱逐低优先级 Pod 也叫 preemption。"
  },
  "前缀缓存（prefix caching）": {
    "pron": "pre · fix，/ˈpriːfɪks/，名词重音在 PRE，近似“PREE-fix”；caching /ˈkæʃɪŋ/，和 cashing 同音。",
    "root": "拉丁语 praefigere“钉在前面”：prae- 前 + figere 钉住、固定（fix 同根），语法里就是“前缀”。",
    "hook": "很多请求开头都钉着同一段 system prompt：这段前缀的 KV cache 算一次、大家共用，跳过重复的 prefill。",
    "link": "vLLM `--enable-prefix-caching`，SGLang 用 RadixAttention（基数树）管理前缀；Python 有 `os.path.commonprefix`。"
  },
  "cache-aware 路由（cache-aware routing）": {
    "pron": "a · ware，/əˈwɛr/，重音在 WARE，近似“厄-WARE”；routing 美式读 /ˈraʊtɪŋ/，近似“RAO-ting”。",
    "root": "aware 来自古英语 gewær“警觉的”，和 beware（当心）同源；route 来自拉丁语 rupta via“开辟出的路”。",
    "hook": "X-aware 就是“心里有数 X”：知道哪个副本已经缓存了这段前缀，就把请求派给它，像外卖派单给已经备好料的店。",
    "daily": "Are you aware of the risk?（你知道有风险吗？）；router 美式也读 RAO-ter。",
    "link": "llm-d、SGLang router 都做这件事，目标是提高前缀缓存命中率、压低 TTFT。"
  },
  "量化（quantization）": {
    "pron": "quan · ti · za · tion，/ˌkwɑːntəˈzeɪʃən/，重音在 ZAY，近似“宽-te-ZAY-神”。",
    "root": "拉丁语 quantus“多少”，quantum 指“一份量”；-ize 使…化：quantize 就是“变成一份一份的离散量”。",
    "hook": "quantum（量子）就是只能一份一份取：量化把连续的浮点数压到 INT8 的 256 级或 INT4 的 16 级台阶上，像把斜坡改成楼梯。",
    "daily": "quantity（数量）；a quantum leap（巨大飞跃）。",
    "link": "PyTorch 有 `torch.ao.quantization`；vLLM 用 `--quantization` 加载 AWQ、GPTQ、FP8 等量化权重。"
  },
  "GPTQ 与 AWQ（activation-aware weight quantization）": {
    "pron": "ac · ti · va · tion，/ˌæktəˈveɪʃən/，重音在 VAY，近似“艾克-te-VAY-神”；AWQ、GPTQ 都逐字母读。",
    "root": "A 是 activation（激活值），W 是 weight（权重），Q 是 quantization；activation-aware 即“看着激活值来量化”。GPTQ 是 GPT + Q。",
    "hook": "激活值大的通道最“吃重”：AWQ 先看谁在用力，把这少数重要权重放大保护起来再量化，像搬家先把易碎品包好。",
    "daily": "account activation（账号激活）；be aware of（意识到）。",
    "link": "HF 上常见带 `-AWQ`、`-GPTQ` 后缀的模型；vLLM 启动时加 `--quantization awq` 即可。"
  },
  "投机解码（speculative decoding）": {
    "pron": "spec · u · la · tive，/ˈspɛkjələtɪv/，重音在 SPEC，近似“SPEC-优-了-踢夫”。",
    "root": "拉丁语 speculari“瞭望、观察”，来自 specere“看”（spectator、inspect 同根），引申为“推测”和“投机”。",
    "hook": "先瞄一眼就下注：小草稿模型先猜几个 token，大模型一次前向核对，猜对的全收；CPU 的 speculative execution（推测执行）同理。",
    "daily": "speculate on stocks（炒股投机）；pure speculation（纯属猜测）。",
    "link": "HF `generate(assistant_model=draft)` 就是投机解码；vLLM 也支持 EAGLE、n-gram 等草稿方式。"
  },
  "张量并行（tensor parallelism，TP）": {
    "pron": "ten · sor，/ˈtɛnsər/，重音在 TEN；par · al · lel · ism，/ˈpærəlɛlɪzəm/，重音在 PAR，近似“PAR-若-lel-伊-zm”。",
    "root": "tensor 来自拉丁语 tendere“拉伸”，原指“张肌”；parallel 来自希腊语 para-“并排”+ allelon“彼此”。",
    "hook": "中文“张量”的“张”正对 tensor 的“拉伸”；parallel 是并排的 ∥：大矩阵切开，几张卡并排各算一块，再 all-reduce 合起来。",
    "daily": "parallel parking（侧方停车）。",
    "link": "vLLM `--tensor-parallel-size 8`；Megatron-LM 先按列切、再按行切，一个 MLP 只需一次 all-reduce。"
  },
  "流水线并行（pipeline parallelism，PP）": {
    "pron": "pipe · line，/ˈpaɪplaɪn/，重音在 PIPE，近似“PIPE-莱恩”；parallelism 重音在 PAR。",
    "root": "复合词：pipe（管道）+ line（线路），原指输油管线，后来泛指一道道工序依次往下传。",
    "hook": "工厂流水线：第 1 张卡做前几层，交给第 2 张卡做后几层……下游等上游时的空转叫 bubble（气泡）。",
    "daily": "in the pipeline（正在筹备中）；sales pipeline（销售漏斗）。",
    "link": "CI/CD pipeline 是同一个词；vLLM 用 `--pipeline-parallel-size` 跨机按层切。HF 的 `pipeline()` 是推理便捷接口，别混。"
  },
  "MoE（mixture of experts，混合专家）": {
    "pron": "mix · ture，/ˈmɪkstʃər/，重音在 MIX，近似“MIX-cher”；expert /ˈɛkspɜːrt/ 重音在 EX；MoE 逐字母读。",
    "root": "mixture 来自拉丁语 miscere“混合”（mix、miscellaneous 同根）；expert 来自拉丁语 expertus“试过的、有经验的”。",
    "hook": "医院的专家门诊：分诊台（router）只给你挂 2 个专家号；医院专家很多（总参数大），每个病人只见少数几位（计算量小）。",
    "daily": "a mixture of joy and sadness（悲喜交加）。",
    "link": "Mixtral 8x7B 每个 token 走 8 个专家里的 2 个；HF 配置里 `num_experts_per_tok` 就是这个 top-k。"
  },
  "专家并行（expert parallelism，EP）": {
    "pron": "ex · pert，/ˈɛkspɜːrt/，重音在 EX，近似“EX-坡特”；parallelism 重音在 PAR。",
    "root": "expert 是拉丁语 experiri“尝试”的过去分词 expertus，“试过很多次的人”，和 experience、experiment 同根。",
    "hook": "专家分诊室坐诊：每张卡是一间诊室，token 按路由结果去对应诊室“看病”再回来，这一来一回就是 all-to-all 通信。",
    "daily": "expert witness（专家证人）；expertise（专业技能）。",
    "link": "DeepSeek-V3 的线上部署就用了大规模 EP；vLLM 有 `--enable-expert-parallel` 开关。"
  },
  "PD 分离（prefill / decode disaggregation）": {
    "pron": "dis · ag · gre · ga · tion，/dɪsˌæɡrəˈɡeɪʃən/，重音在 GAY，近似“迪斯-艾格-若-GAY-神”。",
    "root": "dis- 拆开 + aggregate 聚集（拉丁语 ad- + grex“羊群”，把羊赶成一群）：disaggregation 就是“把一群拆开”。",
    "hook": "grex 是羊群：原本 prefill 和 decode 挤在一个羊圈里互相踩，分开圈养后各自扩缩；gregarious（合群的）同根。",
    "daily": "in aggregate（总体来看）；aggregate score（总分）。",
    "link": "代表系统有 DistServe、Mooncake；prefill 节点算好的 KV cache 要经高速网络（如 RDMA）传给 decode 节点。"
  },
  "SLO（service level objective，服务水平目标）": {
    "pron": "ob · jec · tive，/əbˈdʒɛktɪv/，重音在 JEC，近似“厄b-JEC-踢夫”；SLO 逐字母读。",
    "root": "objective 来自拉丁语 ob-“朝向”+ jacere“扔”（project、reject 同根）：扔到前面要瞄准的东西，就是目标。",
    "hook": "先往前扔个靶子（ob-ject），服务朝靶心打：“P99 TTFT 小于 1 秒”就是靶子。SLI 是实测指标，SLA 是写进合同、违约要赔的协议。",
    "daily": "achieve our objectives（实现目标）；try to be objective（尽量客观）。",
    "link": "Google SRE 那套 SLI、SLO、SLA；推理里的 goodput 指满足 SLO 的那部分吞吐。"
  },
  "P50 与 P99（percentile，分位数）": {
    "pron": "per · cen · tile，/pərˈsɛntaɪl/，重音在 SEN，结尾像 tile（瓷砖），近似“坡-SEN-太欧”。",
    "root": "per- 每 + cent 百（century 同根），仿照 quartile（四分位数）构成：“按百分来排位”。",
    "hook": "percent 是“百分之几”，percentile 是“排在百分之几的位置”：100 个请求从快到慢排好，第 99 个有多慢就是 P99。",
    "daily": "scored in the 90th percentile（成绩超过 90% 的人）。",
    "link": "`numpy.percentile(latencies, 99)` 或 `torch.quantile`；P99 就是尾延迟（tail latency）。"
  },
  "队列深度与 KV 利用率（queue depth / KV cache utilization）": {
    "pron": "queue，/kjuː/，读音和字母 Q 一样，后面几个字母只是拼写；depth /dɛpθ/，结尾咬舌，近似“得普斯”。",
    "root": "queue 来自法语 queue“尾巴”（拉丁语 cauda）：排队就是一条长尾巴；depth 是 deep 的名词形式，像 long 变 length。",
    "hook": "尾巴越拖越长（depth 越深）说明处理不过来；KV 利用率就是停车场还剩几个车位，两者一起看才知道还能不能接客。",
    "daily": "jump the queue（插队，英式说法）；美式更常说 wait in line（排队）。",
    "link": "vLLM 的 Prometheus 指标 `vllm:num_requests_waiting` 就是队列深度；Python 有 `queue.Queue`。"
  },
  "冷启动（cold start）": {
    "pron": "cold /koʊld/ 结尾的 l、d 都要出来，别读成 code /koʊd/；start /stɑːrt/ 要卷舌。",
    "root": "复合词：cold（冷的）+ start（启动），原指发动机在冷车状态下点火。",
    "hook": "冬天冷车要先热车：新副本要拉镜像、把几十上百 GB 权重灌进显存才算“热”了，往往要几分钟，所以扩容要提前。",
    "daily": "cold call（陌生推销电话）；get cold feet（临阵退缩）。",
    "link": "和 Serverless、Lambda 的冷启动是同一个词；常见缓解：预拉镜像、权重放本地 NVMe、保留温备副本。"
  },
  "LoRA（low-rank adaptation）": {
    "pron": "LoRA 读作 /ˈlɔːrə/，像人名 Laura，重音在 LO，近似“LO-若”。",
    "root": "Lo 是 low（低），R 是 rank（秩），A 是 adaptation（拉丁语 ad- 向 + aptare 使合适，“调到合适”）。",
    "hook": "低秩就是用两个瘦矩阵 B × A 拼出增量 ΔW：原权重冻住不动，只加一个小外挂来“改装”（adapt）模型。",
    "daily": "adapt to a new job（适应新工作）；power adapter（电源适配器）。",
    "link": "HF `peft` 库的 `LoraConfig(r=8)`；vLLM 加 `--enable-lora`，一份基础模型能同时挂多个适配器。"
  },
  "推理网关（inference gateway）：llm-d、NVIDIA Dynamo 等": {
    "pron": "gate · way，/ˈɡeɪtweɪ/，重音在 GATE，近似“GATE-威”；Dynamo /ˈdaɪnəmoʊ/，重音在 DY。",
    "root": "复合词：gate（大门）+ way（路），进城必经的门道；Dynamo 原义发电机，来自希腊语 dynamis“力量”（dynamic 同根）。",
    "hook": "城门口的指路人：先看清每个副本排了多少人、缓存了哪些前缀，再给请求指路，比普通负载均衡更懂推理。",
    "daily": "a gateway to success（通往成功之门）；payment gateway（支付网关）。",
    "link": "K8s 的 Gateway API Inference Extension 在网关层加入推理感知路由，llm-d 就基于它；NVIDIA Dynamo 是另一套方案。"
  },
  "OpenAI 兼容 API（OpenAI-compatible API）": {
    "pron": "com · pat · i · ble，/kəmˈpætəbəl/，重音在 PAT，近似“肯-PAT-te-波”。",
    "root": "com- 一起 + 拉丁语 pati“承受”（patient、passion 同根）：“能在一起相处”，引申为兼容。",
    "hook": "能“和平共处”就是兼容：把客户端的 base_url 换成你的 vLLM 地址，业务代码一行不改照样跑。",
    "daily": "We're just not compatible.（我们俩合不来。）；backward compatible（向后兼容）。",
    "link": "接口是 `/v1/chat/completions`；`OpenAI(base_url='http://localhost:8000/v1')` 指向 `vllm serve` 就能用。"
  },
  "SSE 流式输出（Server-Sent Events）": {
    "pron": "SSE 逐字母读；sent /sɛnt/ 和 cent 同音；events /ɪˈvɛnts/，重音在 VENTS，近似“伊-VENTS”。",
    "root": "server（服务器）+ sent（被发送的）+ events（事件）：服务器发来的事件；event 来自拉丁语 evenire“出来、发生”。",
    "hook": "像服务器给你连续发短信：一个 HTTP 响应一直不关，每来一批 token 推一行 `data: ...`，最后推 `data: [DONE]`。",
    "daily": "Sent from my iPhone（发自我的 iPhone）；current events（时事）。",
    "link": "OpenAI 接口传 `stream=True` 就走 SSE，响应头是 `text/event-stream`；它是单向推送，双向要用 WebSocket。"
  },
  "按 token 限流（token-based rate limiting）": {
    "pron": "to · ken，/ˈtoʊkən/，重音在 TO，近似“TOH-肯”；lim · it · ing /ˈlɪmɪtɪŋ/，重音在 LIM。",
    "root": "token 来自古英语 tācen“记号、凭证”，和 teach、德语 Zeichen 同源；limit 来自拉丁语 limes“边界”。",
    "hook": "token 本义是“筹码”：游戏厅投一枚币玩一次；按 token 限流就是每分钟只发这么多筹码，长请求花得多。",
    "daily": "a token of appreciation（一点心意）；by the same token（同理）。",
    "link": "OpenAI 的限额分 RPM（每分钟请求数）和 TPM（每分钟 token 数）；后端熟悉的令牌桶 token bucket 正好按 token 扣。"
  },
  "eval（evaluation，评测）": {
    "pron": "e · val · u · a · tion，/ɪˌvæljuˈeɪʃən/，重音在 AY，近似“伊-val-优-AY-神”；简写 eval 常读 /ˈiːvæl/。",
    "root": "e- 出 + value 价值（拉丁语 valere“有力、值钱”）+ -ation 名词化：把价值“评”出来。",
    "hook": "e-VALUE-ation 就是给输出估个价：量化前后各跑一遍同一套题，看答对率掉没掉。",
    "daily": "performance evaluation（绩效考核）；evaluate the risk（评估风险）。",
    "link": "PyTorch 的 `model.eval()` 切到评估模式（关掉 dropout）；Python 内置 `eval()` 是执行字符串表达式，别混。"
  },
  "RAG（retrieval-augmented generation，检索增强生成）": {
    "pron": "re · trie · val，/rɪˈtriːvəl/，重音在 TREE，近似“瑞-TREE-窝”；augmented /ɔːɡˈmɛntɪd/ 重音在 MEN；RAG 读作单词 rag。",
    "root": "retrieve 来自古法语 retrover“再找到”（re- + trouver 找到）；augment 来自拉丁语 augere“增加”（auction、author 同根）。",
    "hook": "retriever 是寻回犬，专门把东西叼回来：先把相关文档“叼回来”塞进 prompt，再生成答案，相当于开卷考试。",
    "daily": "golden retriever（金毛寻回犬）；augmented reality（AR，增强现实）。",
    "link": "典型链路：文档 chunking → embedding → 向量检索 → rerank → 拼进 prompt。"
  },
  "RSP（Responsible Scaling Policy）": {
    "pron": "re · spon · si · ble，/rɪˈspɑːnsəbəl/，重音在 SPON，近似“瑞-SPON-色-波”；RSP 逐字母读。",
    "root": "R = responsible（拉丁语 respondere“回应”），S = scaling（scale 源自拉丁语 scala“梯子”），P = policy（源自希腊语 polis“城邦”）。",
    "hook": "模型能力每往上爬一级梯子（scale），就得拿出对应等级的安全措施来“交代”（respond），这些等级叫 ASL。",
    "daily": "Who's responsible for this?（这事谁负责？）；privacy policy（隐私政策）。",
    "link": "ASL 即 AI Safety Level，仿照生物实验室的 BSL（生物安全等级）命名；面试 Anthropic 时常会聊到。"
  }
};
