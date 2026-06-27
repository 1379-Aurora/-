/* ========== 导航切换 ========== */
function switchTab(tab) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + tab).classList.add('active');
  document.querySelector('[data-tab="' + tab + '"]').classList.add('active');
}

function switchReadingTab(sub) {
  document.querySelectorAll('#page-reading .sub-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#page-reading .sub-page').forEach(p => p.classList.remove('active'));
  document.querySelector('[data-subtab="' + sub + '"]').classList.add('active');
  document.getElementById('sub-' + sub).classList.add('active');
  if (sub === 'prediction' && !document.getElementById('prediction-list').children.length) loadPredictions();
  if (sub === 'practice' && !document.getElementById('practice-article').innerHTML.trim()) loadPractice();
}

function switchWritingTab(sub) {
  document.querySelectorAll('#page-writing .sub-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#page-writing .sub-page').forEach(p => p.classList.remove('active'));
  document.querySelector('[data-subtab="' + sub + '"]').classList.add('active');
  document.getElementById('sub-' + sub).classList.add('active');
}

/* ========== 词汇数据 ========== */
const VOCAB_TOPICS = ['finance', 'tech', 'environment', 'society', 'politics', 'health', 'education'];
const TOPIC_LABELS={finance:"金融经济",tech:"科技网络",environment:"生态环境",society:"社会文化",politics:"政治法律",health:"医学健康",education:"教育学术",arts:"艺术传媒",psychology:"心理行为",business:"商业管理",history:"历史人文"};

const VOCAB_DATA = {
  finance: [
    { word:"economy", meaning:"经济", example:"The global {word} is recovering slowly." },
    { word:"inflation", meaning:"通货膨胀", example:"High {word} erodes purchasing power." },
    { word:"recession", meaning:"经济衰退", example:"The country fell into a severe {word}." },
    { word:"stakeholder", meaning:"利益相关者", example:"All {word}s must be considered in decision-making." },
    { word:"dividend", meaning:"股息；红利", example:"Shareholders received a generous {word}." },
    { word:"monetary", meaning:"货币的", example:"The central bank tightened {word} policy." },
    { word:"budget", meaning:"预算", example:"The government announced a balanced {word}." },
    { word:"asset", meaning:"资产", example:"Real estate is a valuable {word}." },
    { word:"liability", meaning:"负债；责任", example:"The company reduced its {word}s." },
    { word:"investment", meaning:"投资", example:"Foreign {word} has increased significantly." },
    { word:"revenue", meaning:"收入", example:"Tax {word} fell short of expectations." },
    { word:"subsidy", meaning:"补贴", example:"Farmers rely on government {word}s." },
    { word:"tariff", meaning:"关税", example:"The new {word} affected trade balances." },
    { word:"entrepreneur", meaning:"企业家", example:"Young {word}s are driving innovation." },
    { word:"fluctuation", meaning:"波动", example:"Price {word}s create uncertainty." },
    { word:"depreciation", meaning:"贬值", example:"Currency {word} boosted exports." },
    { word:"merger", meaning:"合并", example:"The {word} created a market giant." },
    { word:"collateral", meaning:"抵押品", example:"The loan was secured by {word}." },
    { word:"interest", meaning:"利息；兴趣", example:"{word} rates were cut to stimulate growth." },
    { word:"equity", meaning:"股权；公平", example:"The firm raised capital through {word} financing." },
    { word:"deficit", meaning:"赤字", example:"The trade {word} widened last year." },
    { word:"leverage", meaning:"杠杆；利用", example:"Excessive {word} led to the crisis." },
    { word:"disposable", meaning:"可支配的", example:"{word} income rose modestly." },
    { word:"consolidate", meaning:"巩固；合并", example:"The industry began to {word}." },
    { word:"default", meaning:"违约", example:"The company {word}ed on its debt." },
    { word:"fiscal", meaning:"财政的", example:"{word} policy was expansionary." },
    { word:"surplus", meaning:"盈余", example:"The country ran a trade {word}." },
    { word:"incentive", meaning:"激励", example:"Tax {word}s encourage investment." },
    { word:"devalue", meaning:"贬值", example:"The currency was {word}ed." },
    { word:"accumulate", meaning:"积累", example:"Wealth tends to {word}." },
    { word:"speculate", meaning:"投机", example:"Investors began to {word}." },
    { word:"portfolio", meaning:"投资组合", example:"Diversify your {word}." },
    { word:"macroeconomic", meaning:"宏观经济的", example:"{word} indicators are mixed." },
    { word:"austerity", meaning:"紧缩", example:"{word} measures were unpopular." },
    { word:"bailout", meaning:"救助", example:"The bank received a government {word}." },
    { word:"commodity", meaning:"商品；大宗商品", example:"Oil {word} prices fell." },
    { word:"creditor", meaning:"债权人", example:"{word}s demanded repayment." },
    { word:"debtor", meaning:"债务人", example:"The {word} nation struggled." },
    { word:"deregulation", meaning:"放松管制", example:"Financial {word} contributed to the crisis." },
    { word:"liquidate", meaning:"清算", example:"The firm was forced to {word}." },
    { word:"monopoly", meaning:"垄断", example:"The company had a {word}." },
    { word:"oligopoly", meaning:"寡头垄断", example:"The market was an {word}." },
    { word:"privatization", meaning:"私有化", example:"The {word} of state assets began." },
    { word:"quantitative", meaning:"定量的", example:"{word} easing was implemented." },
    { word:"solvent", meaning:"有偿付能力的", example:"The company remained {word}." },
    { word:"underwrite", meaning:"承销；承保", example:"The bank {word} the issuance." },
    { word:"yield", meaning:"收益；产出", example:"Bond {word}s declined." },
    { word:"appreciate", meaning:"升值；欣赏", example:"The currency {word}d." },
    { word:"cartel", meaning:"卡特尔", example:"The {word} controlled prices." },
    { word:"dividend", meaning:"分红", example:"The {word} was cut." }
  ],
  tech: [
    { word:"algorithm", meaning:"算法", example:"The search {word} was updated." },
    { word:"artificial", meaning:"人工的", example:"{word} intelligence is transforming industries." },
    { word:"innovation", meaning:"创新", example:"Technological {word} drives productivity." },
    { word:"cybersecurity", meaning:"网络安全", example:"{word} threats are growing." },
    { word:"blockchain", meaning:"区块链", example:"{word} technology ensures transparency." },
    { word:"automation", meaning:"自动化", example:"{word} displaced many factory workers." },
    { word:"encryption", meaning:"加密", example:"Data {word} protects user privacy." },
    { word:"infrastructure", meaning:"基础设施", example:"Digital {word} needs massive investment." },
    { word:"surveillance", meaning:"监控", example:"Mass {word} raised privacy concerns." },
    { word:"disruptive", meaning:"颠覆性的", example:"{word} technologies reshape markets." },
    { word:"patent", meaning:"专利", example:"The company filed a {word} for its invention." },
    { word:"semiconductor", meaning:"半导体", example:"{word} shortages affected global supply chains." },
    { word:"protocol", meaning:"协议", example:"The communication {word} was standardized." },
    { word:"compute", meaning:"计算", example:"Cloud {word} enables large-scale processing." },
    { word:"repository", meaning:"仓库；存储库", example:"The code is hosted on a shared {word}." },
    { word:"quantum", meaning:"量子", example:"{word} computing is advancing." },
    { word:"bandwidth", meaning:"带宽", example:"High {word} enables streaming." },
    { word:"neural", meaning:"神经的", example:"{word} networks mimic the brain." },
    { word:"autonomous", meaning:"自主的", example:"{word} vehicles are being tested." },
    { word:"biometric", meaning:"生物识别的", example:"{word} authentication is secure." },
    { word:"cache", meaning:"缓存", example:"Data is stored in {word}." },
    { word:"cloud", meaning:"云", example:"The {word} provides scalable storage." },
    { word:"digitalization", meaning:"数字化", example:"{word} is transforming industries." },
    { word:"encrypt", meaning:"加密", example:"Messages are {word}ed." },
    { word:"firewall", meaning:"防火墙", example:"The {word} blocked the attack." },
    { word:"genome", meaning:"基因组", example:"The human {word} was sequenced." },
    { word:"interface", meaning:"界面；接口", example:"The user {word} is intuitive." },
    { word:"malware", meaning:"恶意软件", example:"{word} infected the system." },
    { word:"nanotechnology", meaning:"纳米技术", example:"{word} enables precise drug delivery." },
    { word:"node", meaning:"节点", example:"Each {word} in the network communicates." },
    { word:"optimize", meaning:"优化", example:"The code was {word}ed." },
    { word:"phishing", meaning:"网络钓鱼", example:"{word} attacks target personal data." },
    { word:"prototype", meaning:"原型", example:"A {word} was developed." },
    { word:"scalable", meaning:"可扩展的", example:"The architecture is {word}." },
    { word:"server", meaning:"服务器", example:"The {word} crashed." },
    { word:"simulation", meaning:"模拟", example:"The {word} predicted outcomes." },
    { word:"synchronize", meaning:"同步", example:"Data {word}s across devices." },
    { word:"telecommunication", meaning:"电信", example:"{word} networks were upgraded." },
    { word:"ubiquitous", meaning:"无处不在的", example:"Smartphones are {word}." },
    { word:"virtual", meaning:"虚拟的", example:"{word} reality is immersive." }
  ],
  environment: [
    { word:"sustainability", meaning:"可持续性", example:"Corporate {word} is increasingly important." },
    { word:"carbon", meaning:"碳", example:"The country pledged to reduce {word} emissions." },
    { word:"biodiversity", meaning:"生物多样性", example:"Deforestation threatens {word}." },
    { word:"ecosystem", meaning:"生态系统", example:"The coastal {word} is fragile." },
    { word:"renewable", meaning:"可再生的", example:"{word} energy sources are expanding." },
    { word:"conservation", meaning:"保护", example:"Wildlife {word} efforts have intensified." },
    { word:"pollutant", meaning:"污染物", example:"Industrial {word}s contaminate rivers." },
    { word:"climate", meaning:"气候", example:"{word} change poses a global threat." },
    { word:"deforestation", meaning:"森林砍伐", example:"Amazon {word} reached a record high." },
    { word:"emission", meaning:"排放", example:"Vehicle {word}s are strictly regulated." },
    { word:"mitigation", meaning:"缓解", example:"Disaster {word} strategies saved lives." },
    { word:"anthropogenic", meaning:"人为的", example:"{word} activities drive global warming." },
    { word:"biodegradable", meaning:"可生物降解的", example:"{word} packaging reduces waste." },
    { word:"conservationist", meaning:"环保主义者", example:"{word}s advocate for protected areas." },
    { word:"ecological", meaning:"生态的", example:"The {word} footprint was measured." },
    { word:"greenhouse", meaning:"温室", example:"{word} gas concentrations are rising." },
    { word:"ozone", meaning:"臭氧", example:"The {word} layer is recovering." },
    { word:"acid", meaning:"酸的", example:"{word} rain damages forests." },
    { word:"fossil", meaning:"化石的", example:"{word} fuels are being phased out." },
    { word:"glacier", meaning:"冰川", example:"{word}s are melting rapidly." },
    { word:"habitat", meaning:"栖息地", example:"Wildlife {word} is being destroyed." },
    { word:"incineration", meaning:"焚烧", example:"Waste {word} generates energy." },
    { word:"landfill", meaning:"垃圾填埋场", example:"The {word} is nearly full." },
    { word:"photosynthesis", meaning:"光合作用", example:"{word} converts CO2 to oxygen." },
    { word:"pollination", meaning:"授粉", example:"Bees are vital for {word}." },
    { word:"radiation", meaning:"辐射", example:"Solar {word} powers the earth." },
    { word:"reforestation", meaning:"重新造林", example:"{word} projects are underway." },
    { word:"smog", meaning:"烟雾", example:"{word} blanketed the city." },
    { word:"toxic", meaning:"有毒的", example:"{word} waste must be disposed of safely." },
    { word:"watershed", meaning:"流域；分水岭", example:"The {word} provides drinking water." },
    { word:"desertification", meaning:"荒漠化", example:"{word} threatens farmland." },
    { word:"endangered", meaning:"濒危的", example:"The species is {word}." },
    { word:"extinction", meaning:"灭绝", example:"The species faced {word}." },
    { word:"methane", meaning:"甲烷", example:"{word} is a potent greenhouse gas." },
    { word:"solar", meaning:"太阳的", example:"{word} panels generate electricity." },
    { word:"turbine", meaning:"涡轮机", example:"Wind {word}s produce energy." },
    { word:"geothermal", meaning:"地热的", example:"{word} energy is reliable." },
    { word:"hydroelectric", meaning:"水力发电", example:"The {word} dam generates power." },
    { word:"compost", meaning:"堆肥", example:"Kitchen waste can be {word}ed." },
    { word:"coral", meaning:"珊瑚", example:"{word} reefs are bleaching." }
  ],
  society: [
    { word:"inequality", meaning:"不平等", example:"Income {word} continues to widen." },
    { word:"urbanization", meaning:"城市化", example:"Rapid {word} strains infrastructure." },
    { word:"demographic", meaning:"人口统计的", example:"{word} shifts affect the labor market." },
    { word:"migration", meaning:"移民", example:"Mass {word} changed the cultural landscape." },
    { word:"integration", meaning:"融合", example:"Social {word} remains a challenge." },
    { word:"discrimination", meaning:"歧视", example:"Laws prohibit racial {word}." },
    { word:"welfare", meaning:"福利", example:"The {word} system needs reform." },
    { word:"poverty", meaning:"贫困", example:"Extreme {word} has declined globally." },
    { word:"multicultural", meaning:"多元文化的", example:"{word} societies enrich urban life." },
    { word:"subsistence", meaning:"生存", example:"Many farmers live at {word} level." },
    { word:"stratification", meaning:"分层", example:"Social {word} is deeply entrenched." },
    { word:"assimilation", meaning:"同化", example:"Cultural {word} is not always desirable." },
    { word:"consumption", meaning:"消费", example:"Household {word} drives the economy." },
    { word:"demographics", meaning:"人口特征", example:"Changing {word}s reshape demand." },
    { word:"alienation", meaning:"异化；疏离", example:"Urban life can cause social {word}." },
    { word:"gentrification", meaning:"士绅化", example:"{word} displaces longtime residents." },
    { word:"marginalize", meaning:"边缘化", example:"Minority groups were {word}d." },
    { word:"mobility", meaning:"流动性", example:"Social {word} has stagnated." },
    { word:"normative", meaning:"规范的", example:"{word} expectations shape behavior." },
    { word:"populism", meaning:"民粹主义", example:"{word} is on the rise." },
    { word:"segregation", meaning:"隔离", example:"Racial {word} persists." },
    { word:"solidarity", meaning:"团结", example:"Workers showed {word}." },
    { word:"stereotype", meaning:"刻板印象", example:"{word}s are hard to break." },
    { word:"xenophobia", meaning:"仇外心理", example:"{word} fuels discrimination." },
    { word:"census", meaning:"人口普查", example:"The {word} is conducted every ten years." },
    { word:"cohesion", meaning:"凝聚力", example:"Social {word} strengthens communities." },
    { word:"exclusion", meaning:"排斥", example:"Social {word} has many forms." },
    { word:"household", meaning:"家庭；住户", example:"Average {word} income rose." },
    { word:"infant", meaning:"婴儿", example:"{word} mortality has declined." },
    { word:"metropolitan", meaning:"大都市的", example:"The {word} area grew rapidly." },
    { word:"patriarchy", meaning:"父权制", example:"{word} norms are being challenged." },
    { word:"radical", meaning:"激进的", example:"{word} reforms were proposed." },
    { word:"refugee", meaning:"难民", example:"{word} camps were established." },
    { word:"secular", meaning:"世俗的", example:"{word} societies are diverse." },
    { word:"socioeconomic", meaning:"社会经济的", example:"{word} status affects health." }
  ],
  politics: [
    { word:"legislation", meaning:"立法", example:"New {word} was passed by Congress." },
    { word:"jurisdiction", meaning:"管辖权", example:"The court has {word} over this case." },
    { word:"ratify", meaning:"批准", example:"The treaty was {word}ied by all parties." },
    { word:"sovereignty", meaning:"主权", example:"Nations defend their {word} fiercely." },
    { word:"amendment", meaning:"修正案", example:"The constitutional {word} was adopted." },
    { word:"bureaucracy", meaning:"官僚机构", example:"The {word} slowed down the process." },
    { word:"sanction", meaning:"制裁", example:"Economic {word}s were imposed." },
    { word:"impeachment", meaning:"弹劾", example:"The {word} trial dominated the news." },
    { word:"diplomacy", meaning:"外交", example:"International {word} is key to peace." },
    { word:"lobby", meaning:"游说", example:"Interest groups {word} for favorable policies." },
    { word:"referendum", meaning:"公投", example:"The {word} resulted in a narrow victory." },
    { word:"coalition", meaning:"联盟", example:"A {word} government was formed." },
    { word:"mandate", meaning:"授权", example:"The election gave them a clear {word}." },
    { word:"constitutional", meaning:"宪法的", example:"The {word} challenge failed." },
    { word:"veto", meaning:"否决", example:"The president exercised his {word} power." },
    { word:"bipartisan", meaning:"两党的", example:"{word} support was secured." },
    { word:"census", meaning:"人口普查", example:"The {word} determines representation." },
    { word:"constituency", meaning:"选区", example:"The {word} voted overwhelmingly." },
    { word:"demagogue", meaning:"煽动者", example:"The {word} rallied the crowd." },
    { word:"embassy", meaning:"大使馆", example:"The {word} was evacuated." },
    { word:"extradition", meaning:"引渡", example:"The {word} request was denied." },
    { word:"federal", meaning:"联邦的", example:"{word} authorities intervened." },
    { word:"franchise", meaning:"选举权", example:"The {word} was expanded." },
    { word:"gerrymander", meaning:"选区操纵", example:"The district was {word}ed." },
    { word:"hegemony", meaning:"霸权", example:"The nation's {word} is declining." },
    { word:"ideology", meaning:"意识形态", example:"The {word} divided the party." },
    { word:"incumbent", meaning:"现任者", example:"The {word} was re-elected." },
    { word:"liberal", meaning:"自由的；自由派", example:"{word} policies were adopted." },
    { word:"municipal", meaning:"市政的", example:"{word} elections were held." },
    { word:"nationalism", meaning:"民族主义", example:"Rising {word} concerns neighbors." },
    { word:"parliament", meaning:"议会", example:"The {word} debated the bill." },
    { word:"politburo", meaning:"政治局", example:"The {word} made the decision." },
    { word:"propaganda", meaning:"宣传", example:"The {word} campaign was effective." },
    { word:"ratify", meaning:"批准", example:"The agreement was {word}ied." },
    { word:"suffrage", meaning:"选举权", example:"Women's {word} was achieved." },
    { word:"tariff", meaning:"关税", example:"{word} barriers were raised." },
    { word:"totalitarian", meaning:"极权主义的", example:"The {word} regime fell." },
    { word:"treaty", meaning:"条约", example:"The peace {word} was signed." }
  ],
  health: [
    { word:"pandemic", meaning:"大流行病", example:"The {word} disrupted global systems." },
    { word:"vaccination", meaning:"疫苗接种", example:"Mass {word} campaigns were launched." },
    { word:"epidemiology", meaning:"流行病学", example:"{word} studies track disease spread." },
    { word:"mortality", meaning:"死亡率", example:"Infant {word} rates have dropped." },
    { word:"immunity", meaning:"免疫力", example:"Herd {word} protects the vulnerable." },
    { word:"chronic", meaning:"慢性的", example:"{word} diseases are the leading cause of death." },
    { word:"diagnosis", meaning:"诊断", example:"Early {word} improves outcomes." },
    { word:"therapy", meaning:"治疗", example:"Gene {word} showed promising results." },
    { word:"prevalence", meaning:"流行率", example:"The {word} of obesity is rising." },
    { word:"symptom", meaning:"症状", example:"Common {word}s include fever and cough." },
    { word:"antibiotic", meaning:"抗生素", example:"Overuse of {word}s leads to resistance." },
    { word:"clinical", meaning:"临床的", example:"The drug is in {word} trials." },
    { word:"pathogen", meaning:"病原体", example:"The {word} was identified through sequencing." },
    { word:"quarantine", meaning:"隔离", example:"Strict {word} measures were enforced." },
    { word:"regenerative", meaning:"再生的", example:"{word} medicine repairs damaged tissues." },
    { word:"contagious", meaning:"传染性的", example:"The disease is highly {word}." },
    { word:"diagnose", meaning:"诊断", example:"The patient was {word}d early." },
    { word:"epidemic", meaning:"流行病", example:"The {word} spread rapidly." },
    { word:"genetic", meaning:"遗传的", example:"{word} factors influence health." },
    { word:"hormone", meaning:"激素", example:"{word} levels fluctuate." },
    { word:"infectious", meaning:"传染性的", example:"{word} diseases require isolation." },
    { word:"malnutrition", meaning:"营养不良", example:"{word} affects child development." },
    { word:"neurological", meaning:"神经系统的", example:"{word} disorders are complex." },
    { word:"obesity", meaning:"肥胖", example:"{word} rates have tripled." },
    { word:"placebo", meaning:"安慰剂", example:"The {word} group showed improvement." },
    { word:"prognosis", meaning:"预后", example:"The {word} was cautiously optimistic." },
    { word:"psychiatry", meaning:"精神病学", example:"{word} has advanced significantly." },
    { word:"rehabilitation", meaning:"康复", example:"{word} programs aid recovery." },
    { word:"remission", meaning:"缓解期", example:"The cancer is in {word}." },
    { word:"screening", meaning:"筛查", example:"Cancer {word} saves lives." },
    { word:"surgery", meaning:"外科手术", example:"The {word} was successful." },
    { word:"transplant", meaning:"移植", example:"Organ {word} saved his life." },
    { word:"tumor", meaning:"肿瘤", example:"The {word} was benign." },
    { word:"virus", meaning:"病毒", example:"The {word} mutates rapidly." },
    { word:"wellness", meaning:"健康", example:"Corporate {word} programs are popular." },
    { word:"zoonotic", meaning:"动物传染的", example:"{word} diseases jump species." }
  ],
  education: [
    { word:"curriculum", meaning:"课程", example:"The {word} was redesigned for modern needs." },
    { word:"pedagogy", meaning:"教学法", example:"Innovative {word} improves outcomes." },
    { word:"literacy", meaning:"读写能力", example:"Adult {word} programs are essential." },
    { word:"enrollment", meaning:"入学", example:"College {word} rates continue to rise." },
    { word:"assessment", meaning:"评估", example:"Standardized {word}s measure progress." },
    { word:"tuition", meaning:"学费", example:"{word} fees have increased substantially." },
    { word:"scholarship", meaning:"奖学金", example:"She received a full {word}." },
    { word:"cognitive", meaning:"认知的", example:"{word} development peaks in early childhood." },
    { word:"discipline", meaning:"学科；纪律", example:"The {word} covers a broad range of topics." },
    { word:"vocational", meaning:"职业的", example:"{word} training prepares students for work." },
    { word:"curricular", meaning:"课程的", example:"Extra{word} activities enrich learning." },
    { word:"competency", meaning:"能力", example:"Core {word}ies are assessed in exams." },
    { word:"retention", meaning:"保持；留级率", example:"Student {word} is a key metric." },
    { word:"pedagogical", meaning:"教育学上的", example:"New {word} approaches were adopted." },
    { word:"intrinsic", meaning:"内在的", example:"{word} motivation drives deep learning." },
    { word:"accreditation", meaning:"认证", example:"The school earned {word}." },
    { word:"apprenticeship", meaning:"学徒制", example:"{word} programs combine work and study." },
    { word:"bullying", meaning:"霸凌", example:"Anti-{word} policies were strengthened." },
    { word:"compulsory", meaning:"义务的", example:"{word} education lasts nine years." },
    { word:"criterion", meaning:"标准", example:"The {word} for admission is strict." },
    { word:"didactic", meaning:"说教的", example:"The {word} approach was outdated." },
    { word:"diploma", meaning:"文凭", example:"She earned her {word}." },
    { word:"dissertation", meaning:"论文", example:"She defended her {word}." },
    { word:"extracurricular", meaning:"课外的", example:"{word} activities enhance development." },
    { word:"faculty", meaning:"教职员工；能力", example:"The {word} voted on the proposal." },
    { word:"illiterate", meaning:"文盲的", example:"Efforts to help the {word} continue." },
    { word:"kindergarten", meaning:"幼儿园", example:"{word} prepares children for school." },
    { word:"mentor", meaning:"导师", example:"The {word} guided her research." },
    { word:"syllabus", meaning:"教学大纲", example:"The {word} outlines the course." },
    { word:"tenure", meaning:"终身职位", example:"She was granted {word}." },
    { word:"tuition", meaning:"学费", example:"{word} costs are rising." },
    { word:"undergraduate", meaning:"本科生", example:"{word} programs last four years." },
    { word:"alumni", meaning:"校友", example:"The {word} association raised funds." }
  ],
  arts: [
    { word:"aesthetic", meaning:"审美的", example:"The {word} value of the work is high." },
    { word:"avantgarde", meaning:"先锋派", example:"The {word} movement challenged conventions." },
    { word:"baroque", meaning:"巴洛克式的", example:"{word} architecture is ornate." },
    { word:"censor", meaning:"审查", example:"The film was {word}ed." },
    { word:"classical", meaning:"古典的", example:"{word} music remains popular." },
    { word:"composition", meaning:"作品；作曲", example:"The {word} was performed." },
    { word:"contemporary", meaning:"当代的", example:"{word} art challenges viewers." },
    { word:"critique", meaning:"批评；评论", example:"The {word} was scathing." },
    { word:"depict", meaning:"描绘", example:"The painting {word}s a rural scene." },
    { word:"expressionism", meaning:"表现主义", example:"{word} emphasized emotion." },
    { word:"genre", meaning:"类型；流派", example:"The {word} is gaining popularity." },
    { word:"illustrate", meaning:"说明；插图", example:"The book is beautifully {word}d." },
    { word:"impressionism", meaning:"印象派", example:"{word} captured light effects." },
    { word:"melody", meaning:"旋律", example:"The {word} is haunting." },
    { word:"metaphor", meaning:"隐喻", example:"The poem is rich in {word}." },
    { word:"narrative", meaning:"叙事", example:"The {word} structure is complex." },
    { word:"orchestra", meaning:"管弦乐队", example:"The {word} performed beautifully." },
    { word:"perspective", meaning:"视角；透视", example:"The painting uses linear {word}." },
    { word:"portray", meaning:"描绘；扮演", example:"The novel {word}s village life." },
    { word:"renaissance", meaning:"文艺复兴", example:"The {word} transformed Europe." },
    { word:"repertoire", meaning:"剧目；曲目", example:"The {word} includes classics." },
    { word:"sculpture", meaning:"雕塑", example:"The marble {word} is exquisite." },
    { word:"sonnet", meaning:"十四行诗", example:"Shakespeare's {word}s are famous." },
    { word:"surrealism", meaning:"超现实主义", example:"{word} blends dream and reality." },
    { word:"symphony", meaning:"交响乐", example:"Beethoven's {word} is iconic." },
    { word:"theatrical", meaning:"戏剧的", example:"The {word} production was acclaimed." },
    { word:"abstract", meaning:"抽象的", example:"{word} art requires interpretation." },
    { word:"canvas", meaning:"画布", example:"The {word} was blank." },
    { word:"ceramics", meaning:"陶瓷", example:"Traditional {word} are handmade." },
    { word:"choreography", meaning:"编舞", example:"The {word} was innovative." }
  ],
  psychology: [
    { word:"behavioral", meaning:"行为的", example:"{word} patterns change over time." },
    { word:"cognition", meaning:"认知", example:"{word} involves memory and reasoning." },
    { word:"consciousness", meaning:"意识", example:"The nature of {word} is debated." },
    { word:"perception", meaning:"感知", example:"Visual {word} is complex." },
    { word:"personality", meaning:"人格", example:"{word} develops over a lifetime." },
    { word:"motivation", meaning:"动机", example:"{word} drives behavior." },
    { word:"emotion", meaning:"情感", example:"{word} regulation is crucial." },
    { word:"trauma", meaning:"创伤", example:"Childhood {word} has lasting effects." },
    { word:"attachment", meaning:"依恋", example:"{word} theory explains bonding." },
    { word:"reinforcement", meaning:"强化", example:"Positive {word} encourages learning." },
    { word:"depression", meaning:"抑郁症", example:"{word} affects millions worldwide." },
    { word:"anxiety", meaning:"焦虑", example:"{word} disorders are common." },
    { word:"bias", meaning:"偏见", example:"Cognitive {word}es affect judgment." },
    { word:"stereotype", meaning:"刻板印象", example:"{word}s influence perceptions." },
    { word:"empathy", meaning:"共情", example:"{word} is essential for relationships." },
    { word:"resilience", meaning:"韧性", example:"Psychological {word} can be built." },
    { word:"stress", meaning:"压力", example:"Chronic {word} harms health." },
    { word:"stimulus", meaning:"刺激", example:"The {word} triggered a response." },
    { word:"syndrome", meaning:"综合征", example:"The {word} has multiple symptoms." },
    { word:"therapy", meaning:"心理治疗", example:"Cognitive behavioral {word} is effective." },
    { word:"unconscious", meaning:"无意识的", example:"{word} processes influence behavior." },
    { word:"psychosis", meaning:"精神病", example:"{word} requires medical treatment." },
    { word:"phobia", meaning:"恐惧症", example:"She has a {word} of heights." },
    { word:"neuroplasticity", meaning:"神经可塑性", example:"{word} allows the brain to adapt." },
    { word:"introversion", meaning:"内向", example:"{word} is a personality trait." },
    { word:"extroversion", meaning:"外向", example:"{word} is linked to sociability." },
    { word:"narcissism", meaning:"自恋", example:"{word} is characterized by grandiosity." },
    { word:"psychotherapy", meaning:"心理治疗", example:"{word} helps with mental health." },
    { word:"schizophrenia", meaning:"精神分裂症", example:"{word} affects 1% of the population." },
    { word:"temperament", meaning:"气质；性情", example:"{word} is largely innate." },
    { word:"dementia", meaning:"痴呆", example:"{word} prevalence increases with age." },
    { word:"autism", meaning:"自闭症", example:"{word} spectrum disorder varies widely." }
  ],
  business: [
    { word:"strategy", meaning:"战略", example:"The company developed a new {word}." },
    { word:"management", meaning:"管理", example:"Effective {word} is crucial." },
    { word:"marketing", meaning:"营销", example:"Digital {word} is growing." },
    { word:"logistics", meaning:"物流", example:"{word} costs were reduced." },
    { word:"supply", meaning:"供应", example:"The {word} chain was disrupted." },
    { word:"demand", meaning:"需求", example:"Consumer {word} is rising." },
    { word:"franchise", meaning:"特许经营", example:"The {word} expanded rapidly." },
    { word:"outsource", meaning:"外包", example:"The company {word}d production." },
    { word:"acquisition", meaning:"收购", example:"The {word} was completed." },
    { word:"audit", meaning:"审计", example:"The annual {word} found no issues." },
    { word:"bankruptcy", meaning:"破产", example:"The firm filed for {word}." },
    { word:"benchmark", meaning:"基准", example:"The {word} was set." },
    { word:"brand", meaning:"品牌", example:"The {word} is well-known." },
    { word:"commission", meaning:"佣金；委员会", example:"The sales {word} is high." },
    { word:"commodity", meaning:"商品", example:"{word} prices fluctuate." },
    { word:"competition", meaning:"竞争", example:"Intense {word} drove prices down." },
    { word:"conglomerate", meaning:"企业集团", example:"The {word} owns many subsidiaries." },
    { word:"consultancy", meaning:"咨询", example:"A {word} was hired." },
    { word:"corporate", meaning:"企业的", example:"{word} governance improved." },
    { word:"dividend", meaning:"分红", example:"The {word} was increased." },
    { word:"endorse", meaning:"代言；背书", example:"The celebrity {word}d the product." },
    { word:"entrepreneur", meaning:"创业者", example:"The {word} started a new venture." },
    { word:"equity", meaning:"股权", example:"The {word} stake was sold." },
    { word:"franchise", meaning:"特许经营", example:"The {word} owner pays royalties." },
    { word:"merchandise", meaning:"商品", example:"The {word} sold well." },
    { word:"monopoly", meaning:"垄断", example:"The company has a {word}." },
    { word:"negotiate", meaning:"谈判", example:"The union {word}d a new contract." },
    { word:"reimbursement", meaning:"报销", example:"Expenses are subject to {word}." },
    { word:"retail", meaning:"零售", example:"{word} sales improved." },
    { word:"stakeholder", meaning:"利益相关者", example:"{word}s were consulted." },
    { word:"startup", meaning:"初创公司", example:"The {word} attracted venture capital." },
    { word:"subsidiary", meaning:"子公司", example:"The {word} operates independently." },
    { word:"supplier", meaning:"供应商", example:"The {word} was reliable." },
    { word:"turnover", meaning:"营业额；人员流动", example:"Staff {word} is high." },
    { word:"venture", meaning:"风险项目", example:"The joint {word} was profitable." },
    { word:"wholesale", meaning:"批发", example:"{word} prices fell." }
  ],
  history: [
    { word:"ancient", meaning:"古代的", example:"{word} civilizations built monuments." },
    { word:"medieval", meaning:"中世纪的", example:"{word} Europe was feudal." },
    { word:"colonial", meaning:"殖民的", example:"{word} powers divided Africa." },
    { word:"imperial", meaning:"帝国的", example:"The {word} era ended." },
    { word:"revolution", meaning:"革命", example:"The industrial {word} transformed society." },
    { word:"civilization", meaning:"文明", example:"{word} advanced along rivers." },
    { word:"dynasty", meaning:"王朝", example:"The Ming {word} ruled China." },
    { word:"monarchy", meaning:"君主制", example:"The {word} was abolished." },
    { word:"archaeology", meaning:"考古学", example:"{word} reveals past cultures." },
    { word:"artifact", meaning:"手工艺品", example:"The {word} was excavated." },
    { word:"chronology", meaning:"年表", example:"The {word} is disputed." },
    { word:"conquest", meaning:"征服", example:"The {word} was brutal." },
    { word:"decree", meaning:"法令", example:"The royal {word} was issued." },
    { word:"empire", meaning:"帝国", example:"The Roman {word} fell." },
    { word:"feudalism", meaning:"封建制度", example:"{word} dominated medieval Europe." },
    { word:"hieroglyph", meaning:"象形文字", example:"{word}s were decoded." },
    { word:"immigration", meaning:"移民", example:"Mass {word} shaped the nation." },
    { word:"indigenous", meaning:"本土的", example:"{word} peoples were displaced." },
    { word:"industrialization", meaning:"工业化", example:"{word} changed the economy." },
    { word:"insurrection", meaning:"起义", example:"The {word} was suppressed." },
    { word:"legacy", meaning:"遗产", example:"The {word} of colonialism persists." },
    { word:"millennium", meaning:"千年", example:"The {word} brought new challenges." },
    { word:"mural", meaning:"壁画", example:"The {word} depicts the revolution." },
    { word:"nationalism", meaning:"民族主义", example:"{word} arose in the 19th century." },
    { word:"papyrus", meaning:"纸莎草", example:"{word} scrolls preserved texts." },
    { word:"pilgrim", meaning:"朝圣者", example:"{word}s traveled to holy sites." },
    { word:"postcolonial", meaning:"后殖民的", example:"{word} theory analyzes power." },
    { word:"prehistoric", meaning:"史前的", example:"{word} cave paintings survive." },
    { word:"reformation", meaning:"宗教改革", example:"The {word} split the church." },
    { word:"renaissance", meaning:"文艺复兴", example:"The {word} revived classical learning." },
    { word:"reparation", meaning:"赔偿", example:"War {word}s were paid." },
    { word:"slavery", meaning:"奴隶制", example:"{word} was abolished." },
    { word:"sovereign", meaning:"君主；主权的", example:"The {word} ruled for decades." },
    { word:"succession", meaning:"继承", example:"The {word} crisis deepened." },
    { word:"treaty", meaning:"条约", example:"The {word} ended the war." },
    { word:"tribe", meaning:"部落", example:"The {word} migrated south." }
  ]
};

let currentTopic = 'finance';

function initVocab() {
  const tabs = document.getElementById('topic-tabs');
  tabs.innerHTML = Object.entries(TOPIC_LABELS).map(([k,v]) =>
    `<button class="topic-tab${k==='finance'?' active':''}" onclick="switchTopic('${k}')">${v}</button>`
  ).join('');
  renderVocab('finance');
}

function switchTopic(topic) {
  currentTopic = topic;
  document.querySelectorAll('.topic-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.topic-tab[onclick*="${topic}"]`).classList.add('active');
  document.getElementById('article-section').style.display = 'none';
  renderVocab(topic);
}

function renderVocab(topic) {
  document.getElementById('current-topic-title').textContent = TOPIC_LABELS[topic];
  const search = (document.getElementById('vocab-search').value || '').toLowerCase();
  let words = VOCAB_DATA[topic] || [];
  if (search) {
    words = words.filter(w =>
      w.word.toLowerCase().includes(search) || w.meaning.includes(search)
    );
  }
  const list = document.getElementById('vocab-list');
  if (!words.length) {
    list.innerHTML = '<p style="color:#aaa;padding:20px;">未找到匹配单词</p>';
    return;
  }
  list.innerHTML = words.map(w => {
    const ex = w.example.replace(/\{word\}/g, `<em>${w.word}</em>`);
    return `<div class="vocab-item">
      <span class="vocab-word">${w.word}</span>
      <span class="vocab-meaning">${w.meaning}</span>
      <span class="vocab-example">${ex}</span>
    </div>`;
  }).join('');
}

function filterVocab() { renderVocab(currentTopic); }

function generateVocabArticle() {
  const words = VOCAB_DATA[currentTopic];
  if (!words || words.length === 0) return;
  const shuffled = [...words].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(8, shuffled.length));
  const topicLabel = TOPIC_LABELS[currentTopic];

   const templates = {
    finance: [
      `In recent years, the global <em>${selected[0].word}</em> has faced significant challenges. Experts point to <em>${selected[1].word}</em> as a key factor influencing market stability.`,
      `Policy makers have proposed new measures to address the growing <em>${selected[2].word}</em>. The debate centers on whether <em>${selected[3].word}</em> can effectively stimulate growth.`,
      `Meanwhile, <em>${selected[4].word}</em>s are calling for structural reforms. The role of <em>${selected[5].word}</em> in shaping economic outcomes cannot be overstated.`,
      `Looking ahead, <em>${selected[6].word}</em> will likely remain a top priority for governments worldwide, as they seek to balance growth with <em>${selected[7].word}</em>.`
    ],
    tech: [
      `The rapid pace of technological <em>${selected[0].word}</em> has transformed nearly every aspect of modern life. <em>${selected[1].word}</em> systems now power everything from search engines to autonomous vehicles.`,
      `However, concerns over <em>${selected[2].word}</em> and data privacy have intensified. The development of robust <em>${selected[3].word}</em> is essential to protect users.`,
      `Industry leaders argue that <em>${selected[4].word}</em> regulation must keep pace with advances in <em>${selected[5].word}</em>. Without proper safeguards, the risks could outweigh the benefits.`,
      `As <em>${selected[6].word}</em> continues to evolve, the need for digital <em>${selected[7].word}</em> investment becomes increasingly urgent.`
    ],
    environment: [
      `The issue of <em>${selected[0].word}</em> has moved to the forefront of global discourse. Scientists warn that <em>${selected[1].word}</em> emissions must be drastically reduced.`,
      `Efforts to preserve <em>${selected[2].word}</em> have gained momentum, with <em>${selected[3].word}</em> energy playing a central role in the transition.`,
      `However, <em>${selected[4].word}</em> continues at an alarming rate, threatening entire <em>${selected[5].word}</em>s. Conservationists stress the urgency of <em>${selected[6].word}</em> measures.`,
      `Achieving long-term environmental <em>${selected[7].word}</em> will require coordinated global action and fundamental changes in consumption patterns.`
    ],
    society: [
      `Rising social <em>${selected[0].word}</em> has become one of the defining challenges of our time. Rapid <em>${selected[1].word}</em> has exacerbated disparities in wealth and opportunity.`,
      `Patterns of <em>${selected[2].word}</em> are reshaping communities, while cultural <em>${selected[3].word}</em> presents both opportunities and tensions.`,
      `Efforts to combat <em>${selected[4].word}</em> and reduce <em>${selected[5].word}</em> have produced mixed results. The <em>${selected[6].word}</em> system faces growing strain.`,
      `A truly inclusive society must address <em>${selected[7].word}</em> in all its forms, while fostering a sense of shared belonging.`
    ],
    politics: [
      `The passage of new <em>${selected[0].word}</em> has sparked intense debate across the political spectrum. Questions of <em>${selected[1].word}</em> lie at the heart of the controversy.`,
      `Opposition leaders argue that the <em>${selected[2].word}</em> process was flawed, while supporters insist the measure is consistent with <em>${selected[3].word}</em> principles.`,
      `International <em>${selected[4].word}</em> efforts have been complicated by the threat of <em>${selected[5].word}</em>. The <em>${selected[6].word}</em> government faces a difficult balancing act.`,
      `Ultimately, the <em>${selected[7].word}</em> of the voters will determine the outcome, as the nation grapples with these complex issues.`
    ],
    health: [
      `The recent <em>${selected[0].word}</em> has exposed critical vulnerabilities in global health systems. Mass <em>${selected[1].word}</em> campaigns became a central strategy.`,
      `Public health officials emphasize that <em>${selected[2].word}</em> research is essential for understanding disease patterns and reducing <em>${selected[3].word}</em> rates.`,
      `The fight against <em>${selected[4].word}</em> diseases requires sustained investment in <em>${selected[5].word}</em> innovation and early <em>${selected[6].word}</em>.`,
      `Building <em>${selected[7].word}</em> against future outbreaks will depend on international cooperation and robust public health infrastructure.`
    ],
    education: [
      `Reforming the <em>${selected[0].word}</em> has become a pressing concern for educators worldwide. Modern <em>${selected[1].word}</em> emphasizes critical thinking over rote memorization.`,
      `Rising <em>${selected[2].word}</em> costs and disparities in access to higher <em>${selected[3].word}</em> have fueled demands for systemic change.`,
      `Research in <em>${selected[4].word}</em> development suggests that early childhood interventions yield the greatest returns. <em>${selected[5].word}</em> training offers an alternative pathway.`,
      `Ultimately, improving educational <em>${selected[6].word}</em> and <em>${selected[7].word}</em> requires addressing both structural and pedagogical challenges.`
    ],
    arts: [
      `The world of <em>${selected[0].word}</em> has long challenged conventional thinking and pushed creative boundaries. Critics argue that great <em>${selected[1].word}</em> should reflect the complexities of society.`,
      `The debate over <em>${selected[2].word}</em> and its role in public life has intensified in recent years. Artists use <em>${selected[3].word}</em> to comment on social issues.`,
      `From <em>${selected[4].word}</em> to <em>${selected[5].word}</em>, the diversity of creative expression continues to expand.`,
      `Ultimately, <em>${selected[6].word}</em> and <em>${selected[7].word}</em> serve as both mirrors and windows—reflecting who we are and offering glimpses into other worlds.`
    ],
    psychology: [
      `Research in <em>${selected[0].word}</em> has deepened our understanding of the human mind. The relationship between <em>${selected[1].word}</em> and <em>${selected[2].word}</em> remains a central question.`,
      `Studies on <em>${selected[3].word}</em> reveal important patterns in how people process information and make decisions.`,
      `The role of <em>${selected[4].word}</em> in shaping <em>${selected[5].word}</em> has attracted increasing attention from researchers.`,
      `Understanding <em>${selected[6].word}</em> and <em>${selected[7].word}</em> is essential for developing effective interventions and promoting mental well-being.`
    ],
    business: [
      `The modern <em>${selected[0].word}</em> landscape is increasingly competitive and dynamic. Effective <em>${selected[1].word}</em> practices drive organizational success.`,
      `Companies must adapt to changing <em>${selected[2].word}</em> conditions and shifting <em>${selected[3].word}</em> patterns. Strategic <em>${selected[4].word}</em> has become more important than ever.`,
      `The role of <em>${selected[5].word}</em> in corporate decision-making cannot be overlooked, as businesses navigate complex <em>${selected[6].word}</em> challenges.`,
      `Looking ahead, <em>${selected[7].word}</em> will be a key differentiator between thriving companies and those that fall behind.`
    ],
    history: [
      `The study of <em>${selected[0].word}</em> reveals enduring patterns of human development and social change. Historians continue to debate the significance of the <em>${selected[1].word}</em> era.`,
      `The legacy of <em>${selected[2].word}</em> and <em>${selected[3].word}</em> continues to influence contemporary political and cultural dynamics.`,
      `Examining <em>${selected[4].word}</em> through the lens of <em>${selected[5].word}</em> offers fresh perspectives on well-known events.`,
      `Understanding <em>${selected[6].word}</em> and <em>${selected[7].word}</em> helps us navigate the present and make more informed decisions about the future.`
    ]
  };

  const paragraphs = templates[currentTopic] || templates.finance;
  const articleHTML = `
    <h3>${topicLabel}专题 · 阅读练习</h3>
    ${paragraphs.map(p => `<p>${p}</p>`).join('')}
    <p style="color:#aaa;font-size:13px;margin-top:16px;">— 本文章使用了本单元核心词汇，加粗显示。</p>
  `;

  document.getElementById('article-content').innerHTML = articleHTML;
  document.getElementById('article-section').style.display = 'block';
}

function closeArticle() {
  document.getElementById('article-section').style.display = 'none';
}

/* ========== 阅读数据 ========== */
const EXAM_DATA = {
  2024: [
    {
      source: 'The Guardian (2023)',
      structure: '第一段：引出话题——AI 对就业市场的影响\n第二段：正方观点——AI 创造新岗位\n第三段：反方观点——AI 导致失业\n第四段：作者立场——需要政策干预',
      sentences: [
        { en: 'While artificial intelligence promises to boost productivity, its impact on employment remains a deeply contested issue.', zh: '尽管人工智能有望提高生产力，但其对就业的影响仍是一个争议激烈的问题。' },
        { en: 'Critics argue that the displacement of workers by automation could exacerbate existing inequalities.', zh: '批评者认为，自动化对工人的替代可能加剧现有的不平等。' }
      ],
      words: [
        { en: 'address', meaning: '处理（僻义）', detail: '常见义为"地址"，考研中常考"处理、应对"：address the problem' },
        { en: 'novel', meaning: '新颖的（僻义）', detail: '常见义为"小说"，考研中常考"新颖的"：a novel approach' }
      ]
    },
    {
      source: 'The Economist (2023)',
      structure: '第一段：现象描述——全球经济放缓\n第二段：原因分析——多重因素\n第三段：各国应对措施\n第四段：未来展望',
      sentences: [
        { en: 'The global economy is navigating a complex landscape shaped by geopolitical tensions and monetary tightening.', zh: '全球经济正穿越一个由地缘政治紧张和货币紧缩塑造的复杂环境。' },
        { en: 'Central banks face the delicate task of taming inflation without triggering a recession.', zh: '各国央行面临着在不引发衰退的情况下遏制通胀的微妙任务。' }
      ],
      words: [
        { en: 'discipline', meaning: '学科（僻义）', detail: '常见义为"纪律"，考研中常考"学科"：an academic discipline' },
        { en: 'instrument', meaning: '工具（僻义）', detail: '常见义为"乐器"，考研中常考"手段、工具"：policy instruments' }
      ]
    },
    {
      source: 'Science (2023)',
      structure: '第一段：背景——气候变化加剧\n第二段：科学研究——最新发现\n第三段：争议——不同学派观点\n第四段：呼吁——国际合作',
      sentences: [
        { en: 'The latest climate models suggest that tipping points may be reached sooner than previously anticipated.', zh: '最新的气候模型表明，临界点可能比先前预期更早到达。' },
        { en: 'Addressing this global challenge requires unprecedented levels of international collaboration.', zh: '应对这一全球挑战需要前所未有的国际合作水平。' }
      ],
      words: [
        { en: 'spell', meaning: '导致（僻义）', detail: '常见义为"拼写"，考研中常考"导致、招致"：spell disaster' },
        { en: 'weather', meaning: '经受（僻义）', detail: '常见义为"天气"，考研中常考"经受、渡过"：weather the crisis' }
      ]
    },
    {
      source: 'The Atlantic (2023)',
      structure: '第一段：引入——社交媒体对青少年的影响\n第二段：证据——研究数据\n第三段：分析——潜在机制\n第四段：对策——多方建议',
      sentences: [
        { en: 'The correlation between social media usage and adolescent mental health has become a subject of intense scrutiny.', zh: '社交媒体使用与青少年心理健康之间的相关性已成为严格审视的对象。' },
        { en: 'What remains unclear is whether these platforms are merely reflecting existing social anxieties or actively amplifying them.', zh: '尚不清楚的是，这些平台仅仅是反映现有的社会焦虑，还是在主动放大它们。' }
      ],
      words: [
        { en: 'minute', meaning: '微小的（僻义）', detail: '常见义为"分钟"，考研中常考"微小的"：minute details' },
        { en: 'smart', meaning: '智能的（僻义）', detail: '常见义为"聪明的"，考研中常考"智能的"：smart technology' }
      ]
    }
  ],
  2023: [
    {
      source: 'The New York Times (2022)',
      structure: '第一段：背景——远程工作兴起\n第二段：优势——灵活性提高\n第三段：挑战——协作难度\n第四段：趋势——混合办公模式',
      sentences: [
        { en: 'The pandemic has permanently altered the landscape of work, accelerating trends that were already underway.', zh: '疫情永久性地改变了工作格局，加速了已在进行的趋势。' },
        { en: 'Employers must grapple with the question of how to maintain corporate culture in a distributed environment.', zh: '雇主必须思考如何在分布式环境中维系企业文化。' }
      ],
      words: [
        { en: 'plant', meaning: '工厂（僻义）', detail: '常见义为"植物"，考研中常考"工厂"：manufacturing plant' },
        { en: 'pool', meaning: '汇集（僻义）', detail: '常见义为"水池"，考研中常考"汇集、集中"：pool resources' }
      ]
    },
    {
      source: 'The Guardian (2022)',
      structure: '第一段：现象——住房危机\n第二段：原因——供需失衡\n第三段：影响——代际不公\n第四段：对策——政策建议',
      sentences: [
        { en: 'The housing affordability crisis, far from being a localized phenomenon, has become a defining issue of our era.', zh: '住房可负担性危机远非一个局部现象，已成为我们这个时代的标志性问题。' },
        { en: 'Young people find themselves locked out of a market where prices have risen far faster than wages.', zh: '年轻人发现自己被排斥在一个房价涨幅远超工资涨幅的市场之外。' }
      ],
      words: [
        { en: 'capital', meaning: '资本（僻义）', detail: '常见义为"首都"，考研中常考"资本"：human capital' },
        { en: 'interest', meaning: '利益（僻义）', detail: '常见义为"兴趣、利息"，考研中常考"利益"：vested interests' }
      ]
    },
    {
      source: 'Nature (2022)',
      structure: '第一段：突破——基因编辑新进展\n第二段：原理——技术解析\n第三段：争议——伦理问题\n第四段：展望——未来应用',
      sentences: [
        { en: 'The development of more precise gene-editing tools has opened up possibilities once confined to the realm of science fiction.', zh: '更精确的基因编辑工具的发展开启了曾仅限于科幻领域的新可能。' },
        { en: 'Ethical considerations must keep pace with scientific advances if society is to navigate this terrain responsibly.', zh: '如果社会要负责任地探索这一领域，伦理考量必须跟上科学进步的步伐。' }
      ],
      words: [
        { en: 'acquire', meaning: '获得（僻义）', detail: '常见义为"获得"，考研中常考"习得"：acquire knowledge' },
        { en: 'subject', meaning: '使经受（僻义）', detail: '常见义为"主题、学科"，考研中常考"使遭受"：subject to scrutiny' }
      ]
    },
    {
      source: 'Bloomberg (2022)',
      structure: '第一段：背景——供应链危机\n第二段：原因——多重冲击\n第三段：应对——企业策略\n第四段：前瞻——供应链重构',
      sentences: [
        { en: 'The fragility of global supply chains has been laid bare by a series of unprecedented shocks.', zh: '全球供应链的脆弱性已被一系列前所未有的冲击暴露无遗。' },
        { en: 'Companies are now reconsidering the efficiency-first model that prioritized cost reduction over resilience.', zh: '企业现在正在重新审视优先考虑降低成本而非韧性的效率优先模式。' }
      ],
      words: [
        { en: 'course', meaning: '过程（僻义）', detail: '常见义为"课程、路线"，考研中常考"过程"：in the course of' },
        { en: 'fair', meaning: '公平的（僻义）', detail: '常见义为"公平的"，考研中常考"相当规模的"：a fair amount of' }
      ]
    }
  ],
  2022: [
    {
      source: 'The Economist (2021)',
      structure: '第一段：引入——数字货币兴起\n第二段：优势——效率提升\n第三段：风险——监管挑战\n第四段：结论——审慎推进',
      sentences: [
        { en: 'Central bank digital currencies represent the most significant innovation in monetary policy in decades.', zh: '央行数字货币代表了数十年来货币政策领域最重要的创新。' },
        { en: 'Policymakers must weigh the efficiency gains against the potential risks to financial stability.', zh: '政策制定者必须在效率提升与金融稳定潜在风险之间权衡。' }
      ],
      words: [
        { en: 'run', meaning: '管理（僻义）', detail: '常见义为"跑"，考研中常考"管理、经营"：run a business' },
        { en: 'account', meaning: '考虑（僻义）', detail: '常见义为"账户、描述"，考研中常考"考虑"：take into account' }
      ]
    },
    {
      source: 'Scientific American (2021)',
      structure: '第一段：背景——太空探索新时代\n第二段：技术——关键突破\n第三段：争论——资源分配\n第四段：愿景——人类未来',
      sentences: [
        { en: 'The renewed race for space represents not merely a technological competition but a fundamental reimagining of human potential.', zh: '新一轮太空竞赛不仅代表技术竞争，更是对人类潜能的根本性重新构想。' },
        { en: 'Critics question whether the astronomical costs of space exploration are justified when pressing problems remain on Earth.', zh: '批评者质疑，在地球上仍有紧迫问题待解决的情况下，太空探索的天文数字成本是否合理。' }
      ],
      words: [
        { en: 'figure', meaning: '人物（僻义）', detail: '常见义为"数字、图形"，考研中常考"人物"：a public figure' },
        { en: 'mean', meaning: '意味着（僻义）', detail: '常见义为"意思是"，考研中常考"意味着"：This means that...' }
      ]
    },
    {
      source: 'The Guardian (2021)',
      structure: '第一段：现象——教育不平等\n第二段：原因——资源分配不均\n第三段：影响——阶层固化\n第四段：对策——政策干预',
      sentences: [
        { en: 'The digital divide in education has widened dramatically, exacerbating existing disparities in learning outcomes.', zh: '教育数字鸿沟急剧扩大，加剧了已有的学习成果差距。' },
        { en: 'Access to quality education remains the single most powerful predictor of social mobility.', zh: '获得优质教育仍然是社会流动性的最有力预测因素。' }
      ],
      words: [
        { en: 'condition', meaning: '条件（僻义）', detail: '常见义为"状况、条件"，考研中常考"条件"：under the condition that' },
        { en: 'express', meaning: '明确的（僻义）', detail: '常见义为"表达"，考研中常考"明确的"：express purpose' }
      ]
    },
    {
      source: 'Harvard Business Review (2021)',
      structure: '第一段：引入——企业管理新思维\n第二段：理论——ESG理念\n第三段：案例——企业实践\n第四段：反思——利益平衡',
      sentences: [
        { en: 'The shift toward stakeholder capitalism represents a fundamental rethinking of corporate purpose.', zh: '向利益相关者资本主义的转变代表着对企业目的的深刻反思。' },
        { en: 'Companies are discovering that long-term profitability is inextricably linked to social and environmental responsibility.', zh: '企业发现长期盈利能力与社会和环境责任密不可分。' }
      ],
      words: [
        { en: 'value', meaning: '重视（僻义）', detail: '常见义为"价值"，考研中常考"重视"：value the contribution' },
        { en: 'volume', meaning: '量（僻义）', detail: '常见义为"音量、卷"，考研中常考"量、数量"：the volume of trade' }
      ]
    }
  ],
  2021: [
    {
      source: 'The Atlantic (2020)',
      structure: '第一段：背景——网络时代信息过载\n第二段：问题——假新闻蔓延\n第三段：分析——心理机制\n第四段：对策——素养教育',
      sentences: [
        { en: 'The proliferation of misinformation in the digital age poses a fundamental challenge to democratic discourse.', zh: '数字时代虚假信息的泛滥对民主话语构成了根本性挑战。' },
        { en: 'Understanding the psychological mechanisms that make people susceptible to false information is crucial to developing effective countermeasures.', zh: '理解使人们容易受虚假信息影响的心理机制对于制定有效对策至关重要。' }
      ],
      words: [
        { en: 'put', meaning: '表达（僻义）', detail: '常见义为"放"，考研中常考"表达、说明"：to put it simply' },
        { en: 'miss', meaning: '错过（僻义）', detail: '常见义为"思念、错过"，考研中常考"未击中、错过"：miss the point' }
      ]
    },
    {
      source: 'New Scientist (2020)',
      structure: '第一段：突破——脑机接口进展\n第二段：技术——工作原理\n第三段：应用——医疗前景\n第四段：伦理——隐私担忧',
      sentences: [
        { en: 'Brain-computer interfaces have moved from the realm of science fiction to clinical reality, raising profound ethical questions.', zh: '脑机接口已从科幻小说领域进入临床现实，引发了深刻的伦理问题。' },
        { en: 'The ability to decode neural signals raises the prospect of unprecedented access to the human mind.', zh: '解码神经信号的能力提出了前所未有的获取人类思维的可能性。' }
      ],
      words: [
        { en: 'nature', meaning: '性质（僻义）', detail: '常见义为"自然"，考研中常考"本质、性质"：the nature of the problem' },
        { en: 'paper', meaning: '论文（僻义）', detail: '常见义为"纸"，考研中常考"论文、报纸"：a research paper' }
      ]
    },
    {
      source: 'The Guardian (2020)',
      structure: '第一段：现象——平台经济崛起\n第二段：争议——劳工权益\n第三段：案例——各国立法\n第四段：展望——监管框架',
      sentences: [
        { en: 'The gig economy has fundamentally altered the relationship between workers and employers.', zh: '零工经济从根本上改变了工人与雇主之间的关系。' },
        { en: 'The classification of gig workers as independent contractors rather than employees has become a fiercely contested legal question.', zh: '将零工工人归类为独立承包商而非雇员已成为一个激烈争议的法律问题。' }
      ],
      words: [
        { en: 'game', meaning: '行业（僻义）', detail: '常见义为"游戏、比赛"，考研中常考"行业、领域"：the publishing game' },
        { en: 'doctor', meaning: '篡改（僻义）', detail: '常见义为"医生、博士"，考研中常考"篡改"：doctor the statistics' }
      ]
    },
    {
      source: 'Nature (2020)',
      structure: '第一段：背景——微生物组研究\n第二段：发现——肠道与大脑\n第三段：意义——治疗新思路\n第四段：挑战——复杂性',
      sentences: [
        { en: 'The human microbiome has emerged as a crucial factor in understanding health and disease.', zh: '人类微生物组已成为理解健康与疾病的关键因素。' },
        { en: 'The intricate relationship between gut bacteria and brain function opens up novel avenues for treating mental health disorders.', zh: '肠道细菌与大脑功能之间错综复杂的关系为治疗心理健康障碍开辟了新途径。' }
      ],
      words: [
        { en: 'spring', meaning: '涌现（僻义）', detail: '常见义为"春天、弹簧"，考研中常考"涌现、跳"：spring up' },
        { en: 'appropriate', meaning: '拨出（僻义）', detail: '常见义为"适当的"，考研中常考"拨出（款项）"：appropriate funds' }
      ]
    }
  ],
  2020: [
    {
      source: 'The Economist (2019)',
      structure: '第一段：引入——反全球化浪潮\n第二段：原因——经济因素\n第三段：表现——贸易摩擦\n第四段：前瞻——格局演变',
      sentences: [
        { en: 'The backlash against globalization represents a profound shift in the political landscape of advanced economies.', zh: '反对全球化的浪潮代表着发达经济体政治格局的深刻转变。' },
        { en: 'The winners and losers of globalization have become increasingly polarized, fueling populist movements.', zh: '全球化的赢家和输家日益两极分化，助长了民粹主义运动。' }
      ],
      words: [
        { en: 'preserve', meaning: '保护（僻义）', detail: '常见义为"保存"，考研中常考"保护、维持"：preserve the environment' },
        { en: 'still', meaning: '仍然（僻义）', detail: '常见义为"仍然"，考研中常考"静止的"：stand still' }
      ]
    },
    {
      source: 'The Guardian (2019)',
      structure: '第一段：背景——难民危机\n第二段：原因——战乱与贫困\n第三段：争议——接收与排斥\n第四段：方案——国际合作',
      sentences: [
        { en: 'The refugee crisis has tested the limits of international humanitarian frameworks.', zh: '难民危机考验了国际人道主义框架的极限。' },
        { en: 'The distinction between economic migrants and those fleeing persecution has become increasingly blurred.', zh: '经济移民与逃避迫害者之间的区别已变得越来越模糊。' }
      ],
      words: [
        { en: 'tell', meaning: '分辨（僻义）', detail: '常见义为"告诉"，考研中常考"分辨、判断"：tell the difference' },
        { en: 'clear', meaning: '清除（僻义）', detail: '常见义为"清楚的"，考研中常考"清除"：clear the obstacles' }
      ]
    },
    {
      source: 'Science (2019)',
      structure: '第一段：突破——量子计算进展\n第二段：原理——技术解析\n第三段：差距——当前局限\n第四段：展望——应用前景',
      sentences: [
        { en: 'Quantum computing has reached a milestone, demonstrating the ability to solve problems beyond the reach of classical computers.', zh: '量子计算已达到一个里程碑，展示了解决经典计算机无法企及的问题的能力。' },
        { en: 'The road to practical quantum computers remains long, with formidable engineering challenges yet to be overcome.', zh: '通往实用量子计算机的道路仍然漫长，还有许多艰巨的工程挑战需要克服。' }
      ],
      words: [
        { en: 'sound', meaning: '合理的（僻义）', detail: '常见义为"声音"，考研中常考"合理的、健康的"：sound judgment' },
        { en: 'just', meaning: '公正的（僻义）', detail: '常见义为"刚刚、仅仅"，考研中常考"公正的"：a just society' }
      ]
    },
    {
      source: 'Harvard Business Review (2019)',
      structure: '第一段：现象——企业社会责任\n第二段：争议——利润与公益\n第三段：案例——成功实践\n第四段：结论——长期价值',
      sentences: [
        { en: 'Corporate social responsibility has evolved from a peripheral concern to a central strategic imperative.', zh: '企业社会责任已从边缘问题演变为核心战略要务。' },
        { en: 'Companies that integrate social purpose into their core business model are outperforming their peers in the long run.', zh: '将社会目标融入核心商业模式的企业长期表现优于同行。' }
      ],
      words: [
        { en: 'bench', meaning: '替补（僻义）', detail: '常见义为"长凳"，考研中常考"替补"：bench strength' },
        { en: 'weather', meaning: '经受（僻义）', detail: '常见义为"天气"，考研中常考"经受"：weather the storm' }
      ]
    }
  ]
};

function loadExamAnalysis() {
  const year = document.getElementById('exam-year').value;
  const passageIdx = parseInt(document.getElementById('exam-passage').value);
  const data = (EXAM_DATA[year] && EXAM_DATA[year][passageIdx]) || EXAM_DATA['2024'][0];

  document.getElementById('analysis-source').innerHTML = `<div class="source-text">${data.source}</div>`;
  document.getElementById('analysis-structure').innerHTML = data.structure.split('\n').map(s =>
    `<div class="structure-item">${s}</div>`
  ).join('');
  document.getElementById('analysis-sentences').innerHTML = data.sentences.map(s =>
    `<div class="sentence-item">
      <div>${s.en}</div>
      <div class="trans">${s.zh}</div>
    </div>`
  ).join('');
  document.getElementById('analysis-words').innerHTML = data.words.map(w =>
    `<div class="word-item">
      <span class="word-en">${w.en}</span>
      <span class="word-meaning">${w.meaning}</span>
      <span class="word-detail">${w.detail}</span>
    </div>`
  ).join('');
}

/* ========== 阅读预测 ========== */
function loadPredictions() {
  const predictions = [
    { topic: '人工智能与就业', tag: '科技 · 社会', prob: '92%', desc: 'AI 对劳动力市场的影响是近年高频话题，大模型应用带来新的讨论维度。' },
    { topic: '气候变化与能源转型', tag: '环境 · 政治', prob: '88%', desc: '全球碳中和目标下，清洁能源、碳交易、气候政策将成为命题热点。' },
    { topic: '全球供应链重构', tag: '经济 · 政治', prob: '85%', desc: '地缘政治冲突推动供应链区域化、多元化，相关学术讨论密集。' },
    { topic: '数字隐私与监管', tag: '科技 · 法律', prob: '82%', desc: '数据安全立法、平台监管、算法透明度是学术界持续关注的议题。' },
    { topic: '教育改革与公平', tag: '教育 · 社会', prob: '78%', desc: '疫情后教育数字鸿沟扩大，高等教育成本与回报是经典命题方向。' },
    { topic: '人口结构与养老', tag: '社会 · 经济', prob: '75%', desc: '老龄化社会、养老金改革、延迟退休等议题在英文学术界讨论热烈。' }
  ];
  document.getElementById('prediction-list').innerHTML = predictions.map(p =>
    `<div class="prediction-item">
      <h3>${p.topic}</h3>
      <span class="pred-tag">${p.tag} · 预测概率 ${p.prob}</span>
      <p>${p.desc}</p>
    </div>`
  ).join('');
}

/* ========== 阅读练习 ========== */
const PRACTICE_DATA = [
  { // finance
    easy: { title: 'The Basics of International Trade', source: 'Adapted from The Economist Style Guide', text: 'International trade plays a crucial role in the global economy. Countries exchange goods and services to benefit from each other\'s strengths. When a country specializes in producing what it does best, overall efficiency improves. However, trade also creates winners and losers. Some industries may struggle to compete with foreign producers. Governments sometimes impose tariffs to protect domestic industries, but this can lead to trade disputes. Understanding these basic principles is essential for anyone studying economics.' },
    medium: { title: 'Monetary Policy in the Post-Pandemic Era', source: 'Adapted from Financial Times Analysis', text: 'Central banks around the world are grappling with the challenge of normalizing monetary policy after years of unprecedented stimulus. The pandemic prompted massive injections of liquidity into financial systems, but the subsequent surge in inflation has forced policymakers to reverse course. The delicate balance between taming inflation and supporting economic growth has become the central preoccupation of monetary authorities. Some economists argue that the shift in policy has come too late, while others caution against overtightening. The debate reflects deeper disagreements about the nature of the current inflationary environment and the appropriate tools to address it.' },
    hard: { title: 'The Political Economy of Financial Regulation', source: 'Adapted from Journal of Economic Perspectives', text: 'The architecture of financial regulation has undergone a profound transformation since the global financial crisis of 2008. What emerged was not merely a technical recalibration of existing rules but a fundamental rethinking of the relationship between states and markets. The post-crisis regulatory framework sought to address systemic risk through a combination of capital requirements, stress testing, and resolution mechanisms. Yet a decade and a half later, questions persist about whether these measures have adequately addressed the underlying vulnerabilities. The rise of shadow banking, the proliferation of complex financial instruments, and the growing interconnectedness of global markets continue to challenge regulators. Moreover, the political dynamics that enabled deregulation in the first place remain largely intact, raising doubts about the sustainability of the current regulatory equilibrium.' }
  },
  { // tech
    easy: { title: 'How the Internet Changed Our Lives', source: 'Adapted from Wired Magazine', text: 'The internet has transformed nearly every aspect of modern life. From communication to commerce, the way we interact with the world has been fundamentally altered. Social media platforms allow people to connect across vast distances. Online shopping has changed retail forever. Search engines give us instant access to information. However, these benefits come with challenges. Privacy concerns have grown as companies collect vast amounts of personal data. The spread of misinformation online poses risks to democratic societies. Understanding both the promises and perils of the digital age is essential.' },
    medium: { title: 'The Ethics of Artificial Intelligence', source: 'Adapted from Nature Editorial', text: 'As artificial intelligence systems become increasingly integrated into decision-making processes that affect people\'s lives, the ethical implications have come under intense scrutiny. Algorithms now influence everything from job applications to loan approvals, from medical diagnoses to criminal sentencing. The concern is not merely that these systems may produce biased outcomes, but that the opacity of their decision-making processes makes accountability difficult to assign. Researchers have proposed various frameworks for ethical AI, emphasizing transparency, fairness, and human oversight. Yet translating these principles into practice remains a formidable challenge, particularly when AI systems operate at scales that defy human comprehension.' },
    hard: { title: 'The Geopolitics of Semiconductor Supply Chains', source: 'Adapted from Foreign Affairs', text: 'The semiconductor has become the oil of the digital age—a critical input without which modern economies cannot function. The concentration of advanced chip manufacturing in a handful of countries has transformed microchips into instruments of geopolitical leverage. Export controls, investment restrictions, and technology transfer policies have become central tools in the strategic competition between the United States and China. The push for semiconductor self-sufficiency is reshaping global supply chains, with profound implications for innovation, national security, and international cooperation. The fragmentation of the global semiconductor ecosystem threatens to undermine the very collaborative model that drove the industry\'s remarkable progress over the past half century.' }
  },
  { // environment
    easy: { title: 'Protecting Our Planet', source: 'Adapted from National Geographic', text: 'Our planet faces serious environmental challenges. Rising temperatures, melting ice caps, and extreme weather events are signs of climate change. Scientists agree that human activities, particularly the burning of fossil fuels, are the main cause. But there is hope. Renewable energy sources like solar and wind power are becoming cheaper and more widely used. Governments around the world are setting goals to reduce carbon emissions. Individuals can also make a difference by reducing waste and conserving energy. Protecting the environment is a shared responsibility that requires action at every level.' },
    medium: { title: 'Biodiversity Loss and Ecosystem Collapse', source: 'Adapted from Science Weekly', text: 'The accelerating loss of biodiversity represents one of the most pressing environmental crises of our time, yet it receives far less attention than climate change. Species are disappearing at rates hundreds of times higher than the natural background extinction rate. The consequences of this biodiversity crisis extend far beyond the loss of charismatic megafauna. Ecosystems depend on complex webs of interactions among species; when key species disappear, the entire system can unravel. The decline of pollinators threatens agricultural productivity, the loss of mangrove forests leaves coastal communities vulnerable to storms, and the degradation of coral reefs undermines fisheries that feed millions.' },
    hard: { title: 'The Political Economy of Climate Mitigation', source: 'Adapted from Annual Review of Environment and Resources', text: 'Climate change mitigation presents a collective action problem of unprecedented scale and complexity. The gap between scientific imperatives and political feasibility has become the defining tension of climate governance. Carbon pricing mechanisms, while economically efficient in theory, have proven politically contentious in practice, encountering resistance from both industry incumbents and households concerned about distributional impacts. The transition to a low-carbon economy entails not merely technological substitution but fundamental structural transformation of energy systems, industrial processes, and consumption patterns. Furthermore, the uneven distribution of both climate impacts and mitigation costs across nations and within societies raises profound questions of justice that cannot be separated from the technical challenge of emissions reduction.' }
  },
  { // society
    easy: { title: 'Living in a Multicultural Society', source: 'Adapted from Sociology Today', text: 'Modern societies are becoming increasingly diverse. People from different cultural backgrounds live and work together in cities around the world. This diversity brings many benefits. It exposes people to new ideas, cuisines, and traditions. It fosters creativity and innovation. However, living in a multicultural society also presents challenges. Cultural differences can sometimes lead to misunderstandings. Integration is a two-way process that requires effort from both newcomers and the host society. Successful multicultural societies are built on mutual respect, open dialogue, and shared values.' },
    medium: { title: 'The Urbanization Paradox', source: 'Adapted from Urban Studies Journal', text: 'The rapid urbanization of the developing world presents a paradox. Cities are engines of economic growth and innovation, concentrating talent and resources in ways that drive productivity. Yet they are also sites of profound inequality, where extreme wealth and poverty coexist in close proximity. The spatial organization of cities reflects and reinforces social stratification, with access to quality housing, education, and healthcare determined largely by neighborhood. Urban planners and policymakers increasingly recognize that the design of cities has deep implications for social equity.' },
    hard: { title: 'Social Mobility in the Twenty-First Century', source: 'Adapted from American Journal of Sociology', text: 'The promise of social mobility—the idea that hard work and talent can propel individuals up the socioeconomic ladder regardless of their starting point—has long been central to the legitimacy of market-based societies. Yet mounting evidence suggests that social mobility has stagnated or declined in many advanced economies over the past several decades. The determinants of this trend are multifaceted and interconnected: rising income inequality, assortative mating, spatial segregation by income, the escalating cost of higher education, and the increasing returns to cognitive skills in a knowledge-based economy. The consequence is a self-perpetuating cycle in which advantage and disadvantage are transmitted across generations with remarkable persistence, challenging the foundational belief in equality of opportunity.' }
  },
  { // politics
    easy: { title: 'How Laws Are Made', source: 'Adapted from Government and Politics Textbook', text: 'The process of making laws is a fundamental aspect of democratic governance. In most democratic systems, a bill is first proposed by a member of the legislature. It then goes through a series of debates, committee reviews, and votes. If approved by both houses of the legislature, it is sent to the executive for approval. This process is deliberately slow and complicated. It is designed to ensure that laws are carefully considered before being enacted. Citizens can influence this process through voting, contacting their representatives, and participating in public consultations.' },
    medium: { title: 'The Rise of Populism in Western Democracies', source: 'Adapted from Political Studies Review', text: 'The resurgence of populism in Western democracies has confounded conventional political analysis. Populist movements, once dismissed as fringe phenomena, have gained substantial electoral traction across Europe and North America. Scholars have offered various explanations for this trend: economic anxiety among those left behind by globalization, cultural backlash against social change, and erosion of trust in traditional institutions. What unites these movements is a rhetorical framework that pits "the people" against a corrupt elite. While populism can serve as a corrective to democratic deficits, its tendency toward majoritarianism and its skepticism of liberal democratic norms raise concerns about the long-term health of democratic institutions.' },
    hard: { title: 'International Institutions and Global Governance', source: 'Adapted from International Organization', text: 'The architecture of global governance, erected in the aftermath of World War II, is facing its most severe test in decades. International institutions designed to facilitate cooperation among states are grappling with challenges that strain their institutional capacities and normative foundations. The rise of multipolarity has complicated consensus-building, while the increasing salience of transnational issues—from climate change to cyber warfare to pandemic preparedness—demands forms of coordination that exceed the mandates of existing organizations. Critics argue that the current institutional framework reflects an outdated distribution of power and fails to adequately represent the interests of developing nations. Reform proposals range from incremental adjustments to wholesale institutional redesign, yet the political will for meaningful change remains elusive.' }
  },
  { // health
    easy: { title: 'Staying Healthy in Modern Times', source: 'Adapted from World Health Organization Publications', text: 'Good health is more than just the absence of disease. It is a state of complete physical, mental, and social well-being. In modern times, maintaining good health requires attention to multiple factors. A balanced diet, regular exercise, and adequate sleep are the foundations of physical health. Mental health is equally important, and stress management techniques can help maintain psychological well-being. Regular health check-ups allow for early detection of potential problems. Public health measures, such as vaccination programs, protect not only individuals but entire communities.' },
    medium: { title: 'The Global Burden of Antimicrobial Resistance', source: 'Adapted from The Lancet Infectious Diseases', text: 'Antimicrobial resistance has emerged as one of the most serious threats to global public health in the twenty-first century. The overuse and misuse of antibiotics in both human medicine and agriculture have accelerated the evolution of resistant pathogens, undermining decades of medical progress. Common infections that were once easily treatable are becoming increasingly difficult to manage, and routine medical procedures carry growing risks. The pipeline for new antibiotics remains insufficient, as market incentives favor more profitable drugs for chronic conditions. Addressing this challenge requires a coordinated global response encompassing stewardship programs, infection prevention, and innovative financing mechanisms to reinvigorate antibiotic research and development.' },
    hard: { title: 'The Social Determinants of Health', source: 'Adapted from New England Journal of Medicine', text: 'The recognition that health outcomes are shaped by social factors as much as by medical care has fundamentally altered the understanding of population health. Socioeconomic status, education, housing quality, neighborhood conditions, and access to nutritious food are among the social determinants that produce systematic health disparities across populations. The gradient is striking: at every level of the socioeconomic hierarchy, those with greater resources enjoy better health. These disparities persist even in countries with universal healthcare coverage, suggesting that medical care alone cannot close the gap. Addressing health equity therefore requires interventions that extend beyond the healthcare system into education, housing, labor markets, and urban planning.' }
  },
  { // education
    easy: { title: 'The Value of Education', source: 'Adapted from UNESCO Report', text: 'Education is one of the most powerful tools for improving lives and building better societies. It provides individuals with knowledge, skills, and critical thinking abilities. Education opens doors to better job opportunities and higher incomes. It also promotes understanding and tolerance among people from different backgrounds. Investing in education yields returns that go far beyond the individual. Educated populations are healthier, more productive, and more engaged in civic life. For these reasons, ensuring access to quality education for all is a priority for governments around the world.' },
    medium: { title: 'Rethinking Assessment in the Age of AI', source: 'Adapted from Educational Researcher', text: 'The emergence of powerful artificial intelligence tools has forced educators to reconsider fundamental assumptions about assessment. Traditional evaluation methods, particularly those emphasizing recall and synthesis of information, are increasingly vulnerable to AI-generated responses. This has prompted a reexamination of what skills and competencies should be assessed and how. Some institutions have moved toward oral examinations, project-based assessments, and in-person timed writing, while others are exploring the integration of AI tools into the assessment process itself. The debate reflects deeper questions about the purpose of education: whether it should prioritize the transmission of knowledge or the cultivation of uniquely human capabilities that machines cannot replicate.' },
    hard: { title: 'Higher Education and Social Reproduction', source: 'Adapted from Sociology of Education', text: 'The expansion of higher education over the past half century has been accompanied by persistent, and in some cases widening, inequalities in access and outcomes. While mass higher education was expected to promote social mobility by providing opportunities for talented individuals from disadvantaged backgrounds, the evidence suggests a more complex reality. Elite institutions continue to draw disproportionately from privileged strata, while less selective institutions serve a more diverse student body. The stratification of the higher education system mirrors and reinforces broader social hierarchies. Moreover, the returns to a degree vary significantly by institutional prestige and field of study, creating a differentiated landscape in which the promise of education as a great equalizer remains incompletely realized.' }
  }
];

function loadPractice() {
  const topicIdx = parseInt(document.getElementById('practice-topic').value);
  const diff = document.getElementById('practice-difficulty').value;
  const data = PRACTICE_DATA[topicIdx]?.[diff];
  if (!data) {
    document.getElementById('practice-article').innerHTML = '<p style="color:#aaa;">暂无相关练习</p>';
    return;
  }
  document.getElementById('practice-article').innerHTML = `
    <h3>${data.title}</h3>
    <div class="pa-source">来源：${data.source}</div>
    ${data.text.split('\n').filter(Boolean).map(p => `<p>${p.trim()}</p>`).join('')}
  `;
}

/* ========== 写作数据 ========== */
const WRITING_TASK1_PROMPTS = [
  {
    id: 't1-1',
    title: '图表：城市人口比例变化',
    prompt: 'The chart below shows the percentage of the population living in cities in four countries from 2000 to 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\n（以下为图表描述：中国从36%上升至65%，印度从28%上升至35%，美国从79%上升至83%，日本从65%下降至62%。请根据以上数据写一篇150词左右的小作文。）'
  },
  {
    id: 't1-2',
    title: '图表：能源结构变化',
    prompt: 'The pie charts show the energy sources used in a country in 2000 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\n（2000年：煤炭50%、石油30%、天然气15%、可再生能源5%；2025年：煤炭25%、石油25%、天然气20%、可再生能源30%。请根据以上数据写一篇150词左右的小作文。）'
  },
  {
    id: 't1-3',
    title: '流程图：如何回收塑料',
    prompt: 'The diagram shows the process of plastic recycling. Summarize the information by selecting and reporting the main features.\n\n（请描述塑料回收的流程：收集→分类→清洗→粉碎→熔化→再造颗粒→生产新产品。写一篇150词左右的小作文。）'
  },
  {
    id: 't1-4',
    title: '地图：城镇发展变化',
    prompt: 'The maps show a town\'s development between 2000 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\n（请描述一个小镇从2000年到2025年的发展变化：新建了商业区、住宅区扩大到东部、增加了公园绿地、火车站升级。写一篇150词左右的小作文。）'
  }
];

const WRITING_TASK2_PROMPTS = [
  {
    id: 't2-1',
    title: '科技与人际关系',
    prompt: 'Some people think that the increasing use of technology in communication is making people less social and damaging real-life relationships. To what extent do you agree or disagree?\n\n（有些人认为科技在沟通中的广泛应用使人变得更加疏远，损害了现实人际关系。你在多大程度上同意或不同意？写一篇250词左右的议论文。）'
  },
  {
    id: 't2-2',
    title: '政府与环境保护',
    prompt: 'Some people believe that governments should be responsible for protecting the environment, while others argue that individuals can do more to help. Discuss both views and give your own opinion.\n\n（一些人认为政府应负责环境保护，另一些人认为个人可以做更多。讨论双方观点并给出你的看法。写一篇250词左右的议论文。）'
  },
  {
    id: 't2-3',
    title: '大学教育的目的',
    prompt: 'Some people think that the main purpose of university education is to prepare students for employment. Others believe it has broader benefits for individuals and society. Discuss both views and give your opinion.\n\n（一些人认为大学教育的主要目的是为学生就业做准备。另一些人认为它对个人和社会有更广泛的好处。讨论双方观点并给出你的看法。写一篇250词左右的议论文。）'
  },
  {
    id: 't2-4',
    title: '城市扩张的影响',
    prompt: 'The rapid expansion of cities has both positive and negative effects on society. What are the main advantages and disadvantages of urbanization?\n\n（城市的快速扩张对社会既有积极也有消极影响。城市化的主要利弊是什么？写一篇250词左右的议论文。）'
  },
  {
    id: 't2-5',
    title: '社交媒体与青少年',
    prompt: 'Social media has become an integral part of young people\'s lives. Some believe it has a negative impact on their mental health and development. What is your view on this issue?\n\n（社交媒体已成为年轻人生活中不可或缺的一部分。有人认为它对青少年的心理健康和发展有负面影响。你对此有何看法？写一篇250词左右的议论文。）'
  }
];

function initWriting() {
  const s1 = document.getElementById('task1-prompt');
  s1.innerHTML = WRITING_TASK1_PROMPTS.map((p,i) =>
    `<option value="${i}">${p.title}</option>`
  ).join('');
  const s2 = document.getElementById('task2-prompt');
  s2.innerHTML = WRITING_TASK2_PROMPTS.map((p,i) =>
    `<option value="${i}">${p.title}</option>`
  ).join('');
  loadWritingPrompt('task1');
  loadWritingPrompt('task2');
}

function loadWritingPrompt(type) {
  const sel = document.getElementById(type + '-prompt');
  const idx = parseInt(sel.value);
  const prompts = type === 'task1' ? WRITING_TASK1_PROMPTS : WRITING_TASK2_PROMPTS;
  const data = prompts[idx];
  document.getElementById(type + '-prompt-content').innerHTML = data.prompt.replace(/\n/g, '<br>');
}

/* ========== 写作字数统计 ========== */
document.addEventListener('input', function(e) {
  if (e.target.id === 'writing-textarea') {
    const count = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
    document.getElementById('word-count').textContent = count + ' 词';
  }
  if (e.target.id === 'writing-textarea-task2') {
    const count = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
    document.getElementById('word-count-2').textContent = count + ' 词';
  }
});

/* ========== 写作提交与AI评分 ========== */
let writingHistory = JSON.parse(localStorage.getItem('ky_writing_history') || '[]');

function clearWriting() {
  document.getElementById('writing-textarea').value = '';
  document.getElementById('writing-textarea-task2').value = '';
  document.getElementById('word-count').textContent = '0 词';
  document.getElementById('word-count-2').textContent = '0 词';
}

function getActiveTextarea() {
  const task1vis = document.getElementById('sub-task1').classList.contains('active');
  const task2vis = document.getElementById('sub-task2').classList.contains('active');
  if (task1vis) return document.getElementById('writing-textarea');
  if (task2vis) return document.getElementById('writing-textarea-task2');
  return document.getElementById('writing-textarea');
}

function getActiveTaskType() {
  return document.getElementById('sub-task1').classList.contains('active') ? 'task1' : 'task2';
}

function getActivePromptData() {
  const type = getActiveTaskType();
  const sel = document.getElementById(type + '-prompt');
  const idx = parseInt(sel.value);
  return (type === 'task1' ? WRITING_TASK1_PROMPTS : WRITING_TASK2_PROMPTS)[idx];
}

function submitWriting() {
  const textarea = getActiveTextarea();
  const text = textarea.value.trim();
  if (!text) { alert('请先写作文再提交。'); return; }

  const promptData = getActivePromptData();
  const wordCount = text.split(/\s+/).length;
  const typeLabel = getActiveTaskType() === 'task1' ? '小作文' : '大作文';

  // 本地评分逻辑（模拟AI评分）
  const score = evaluateWriting(text, wordCount, getActiveTaskType());

  // 保存历史
  const record = {
    id: Date.now(),
    date: new Date().toLocaleString('zh-CN'),
    type: typeLabel,
    prompt: promptData.title,
    text: text,
    score: score
  };
  writingHistory.unshift(record);
  if (writingHistory.length > 50) writingHistory.pop();
  localStorage.setItem('ky_writing_history', JSON.stringify(writingHistory));
  renderHistory();

  // 显示评分
  showScore(score, text);
  textarea.value = '';
  document.getElementById('word-count').textContent = '0 词';
  document.getElementById('word-count-2').textContent = '0 词';
}

function evaluateWriting(text, wordCount, type) {
  const isTask1 = type === 'task1';
  const targetLen = isTask1 ? 150 : 250;

  // 评分维度
  let scores = {};
  let feedback = [];

  // 1. 任务完成度 / 字数
  const lenRatio = wordCount / targetLen;
  let taskScore;
  if (lenRatio >= 0.85 && lenRatio <= 1.5) {
    taskScore = 7 + Math.min(2, (1 - Math.abs(1 - lenRatio)) * 10);
    if (lenRatio >= 1) feedback.push('✅ 字数符合要求');
    else feedback.push('⚠️ 字数略少，建议接近' + targetLen + '词');
  } else if (lenRatio >= 0.6) {
    taskScore = 5;
    feedback.push('⚠️ 字数不足，需要扩充内容');
  } else {
    taskScore = 3;
    feedback.push('❌ 字数严重不足，建议写到' + targetLen + '词左右');
  }
  scores.task = Math.round(Math.min(9, taskScore));

  // 2. 词汇多样性
  const words = text.toLowerCase().match(/[a-z]+/g) || [];
  const unique = new Set(words);
  const ratio = unique.size / (words.length || 1);
  let vocabScore;
  if (ratio > 0.65) { vocabScore = 8; feedback.push('✅ 词汇丰富、变化多样'); }
  else if (ratio > 0.5) { vocabScore = 6; feedback.push('👍 词汇基本够用，建议增加同义替换'); }
  else { vocabScore = 4; feedback.push('📖 建议增加词汇多样性，避免重复用词'); }
  scores.vocab = Math.round(vocabScore);

  // 3. 语法复杂度与正确性
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const avgLen = words.length / sentences.length;
  let gramScore;
  if (avgLen > 18) { gramScore = 7; feedback.push('✅ 句型有一定复杂度'); }
  else if (avgLen > 12) { gramScore = 6; feedback.push('👍 句式可以更丰富，尝试使用从句'); }
  else { gramScore = 4; feedback.push('✍️ 建议使用更多复杂句型（从句、分词结构等）'); }
  scores.grammar = Math.round(gramScore);

  // 4. 连贯性与结构
  const connectors = ['however','moreover','furthermore','therefore','consequently','in addition','on the other hand','nevertheless','firstly','secondly','finally','in conclusion','for example','as a result','in contrast','although','despite','while','because','thus','hence','accordingly','likewise','similarly','meanwhile','subsequently','notably','specifically'];
  const connCount = connectors.filter(c => text.toLowerCase().includes(c)).length;
  let cohScore;
  if (connCount >= 4) { cohScore = 7; feedback.push('✅ 衔接自然、逻辑清晰'); }
  else if (connCount >= 2) { cohScore = 5; feedback.push('📝 适当增加连接词可提高连贯性'); }
  else { cohScore = 3; feedback.push('🔗 建议使用更多过渡词增强逻辑连贯性'); }
  scores.coherence = Math.round(cohScore);

  // 总评
  const overall = Math.round((scores.task * 0.25 + scores.vocab * 0.25 + scores.grammar * 0.25 + scores.coherence * 0.25) * 10) / 10;
  const band = Math.round(overall * 2) / 2;

  let level;
  if (band >= 7) level = '优秀 (Good)';
  else if (band >= 5.5) level = '中等 (Fair)';
  else level = '待提高 (Needs Improvement)';

  return { overall, band, level, task: scores.task, vocab: scores.vocab, grammar: scores.grammar, coherence: scores.coherence, feedback, wordCount };
}

function showScore(score, text) {
  const body = document.getElementById('score-body');
  const bandClass = score.band >= 7 ? 'good' : score.band >= 5.5 ? 'medium' : 'poor';
  body.innerHTML = `
    <div class="score-section" style="text-align:center;">
      <h3>总分</h3>
      <div class="score-value">${score.overall}/9.0</div>
      <div class="score-bad ${bandClass}">${score.level} · Band ${score.band}</div>
      <p style="margin-top:8px;">字数：${score.wordCount} 词</p>
    </div>
    <div class="score-section">
      <h3>分项评分</h3>
      <p><strong>任务完成度：</strong>${score.task}/9</p>
      <p><strong>词汇多样性：</strong>${score.vocab}/9</p>
      <p><strong>语法复杂度：</strong>${score.grammar}/9</p>
      <p><strong>连贯与衔接：</strong>${score.coherence}/9</p>
    </div>
    <div class="score-section">
      <h3>反馈建议</h3>
      ${score.feedback.map(f => `<p>${f}</p>`).join('')}
    </div>
    <div class="score-section">
      <h3>你的作文</h3>
      <p style="background:#f8f9fc;padding:12px;border-radius:6px;font-size:13px;max-height:150px;overflow-y:auto;">${text}</p>
    </div>
  `;
  document.getElementById('score-modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('score-modal').style.display = 'none';
}

function renderHistory() {
  const list = document.getElementById('history-list');
  if (!writingHistory.length) {
    list.innerHTML = '<p class="empty-state">暂无记录，完成一篇作文后将自动保存。</p>';
    return;
  }
  list.innerHTML = writingHistory.map(r =>
    `<div class="history-item">
      <div class="hi-header">
        <span>${r.date}</span>
        <span>${r.type}</span>
      </div>
      <div class="hi-prompt">${r.prompt}</div>
      <div class="hi-score">Band ${r.score.band} / ${r.score.overall}</div>
      <div class="hi-text">${r.text.slice(0,100)}${r.text.length > 100 ? '...' : ''}</div>
    </div>`
  ).join('');
}

function clearHistory() {
  if (!confirm('确定清空所有写作记录？')) return;
  writingHistory = [];
  localStorage.removeItem('ky_writing_history');
  renderHistory();
}

/* ========== 初始化 ========== */
document.addEventListener('DOMContentLoaded', function() {
  initVocab();
  loadExamAnalysis();
  loadPredictions();
  loadPractice();
  initWriting();
  renderHistory();

  // 词汇总数统计
  const totalWords = Object.values(VOCAB_DATA).reduce((sum, arr) => sum + arr.length, 0);
  document.getElementById('stat-words').textContent = totalWords;
});