// =============================================================================
// TRADING EDUCATION PLATFORM — Comprehensive Data Content (French)
// =============================================================================

// ---------------------------------------------------------------------------
// Type Definitions
// ---------------------------------------------------------------------------

export type Difficulty = "Débutant" | "Intermédiaire" | "Avancé";

export type StrategyCategory =
  | "Analyse Technique"
  | "Analyse Fondamentale"
  | "Trading Algorithmique"
  | "Gestion du Risque"
  | "Psychologie du Trading";

export interface TradingStrategy {
  id: string;
  name: string;
  icon: string;
  category: StrategyCategory;
  difficulty: Difficulty;
  description: string;
  detailedContent: string;
  keyPoints: string[];
}

export type AssetCategory = "Action" | "ETF" | "Crypto" | "Forex" | "Matière Première";

export interface StockAsset {
  id: string;
  symbol: string;
  name: string;
  sector: string;
  exchange: string;
  description: string;
  tradingTips: string[];
  keyMetrics: {
    marketCap: string;
    peRatio: string;
    dividendYield: string;
  };
  category: AssetCategory;
}

export interface RiskManagementTopic {
  id: string;
  title: string;
  icon: string;
  description: string;
  detailedContent: string;
  bestPractices: string[];
}

export interface HowToTradeStep {
  id: string;
  title: string;
  step: number;
  icon: string;
  description: string;
  detailedContent: string;
  tips: string[];
  commonMistakes: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  example?: string;
}

// ---------------------------------------------------------------------------
// 1. Trading Strategies
// ---------------------------------------------------------------------------

export const tradingStrategies: TradingStrategy[] = [
  {
    id: "strat-1",
    name: "Suivi de Tendance (Trend Following)",
    icon: "TrendingUp",
    category: "Analyse Technique",
    difficulty: "Intermédiaire",
    description:
      "Stratégie qui consiste à identifier et suivre la direction dominante du marché en utilisant des indicateurs de tendance comme les moyennes mobiles et les bandes de Bollinger.",
    detailedContent: `Le suivi de tendance est l'une des stratégies les plus populaires et les plus éprouvées dans le monde du trading. Son principe fondamental est simple : « la tendance est votre amie ». L'idée est de repérer une tendance établie (haussière ou baissière) et de prendre des positions dans le sens de cette tendance, plutôt que d'essayer de deviner les retournements.

**Comment ça fonctionne :**
La stratégie repose sur l'identification de la direction générale du marché à l'aide d'indicateurs techniques. Les moyennes mobiles (surtout la MMA 50 et MMA 200) sont les outils de base. Une moyenne mobile courte qui croise une moyenne mobile longue vers le haut signale une tendance haussière (croix dorée), tandis qu'un croisement vers le bas signale une tendance baissière (croix de mort). Les bandes de Bollinger, l'ADX (Average Directional Index) et les lignes de tendance complètent l'analyse.

**Quand l'utiliser :**
Cette stratégie excelle dans les marchés qui présentent des tendances claires et prolongées — les marchés de matières premières, les indices boursiers en période de croissance, et les paires de devises majeures. Elle est moins efficace dans les marchés latéraux (range-bound) où le prix oscille sans direction claire.

**Avantages :**
- Permet de capturer des mouvements de prix importants
- Règles d'entrée et de sortie claires et objectives
- Réduit le biais émotionnel du trader
- Historiquement rentable sur les marchés tendanciels

**Inconvénients :**
- Performe mal dans les marchés latéraux (whipsaw)
- Signaux de retournement souvent en retard
- Nécessite de la patience — les tendances mettent du temps à se développer
- Drawdowns importants possibles lors de transitions de marché`,
    keyPoints: [
      "Identifiez la tendance avec la MMA 50 et MMA 200",
      "Entrez dans le sens de la tendance après un pullback",
      "Placez un stop-loss sous le dernier swing low (tendance haussière)",
      "Sortez quand la moyenne mobile courte croise la longue en sens inverse",
      "Utilisez l'ADX > 25 pour confirmer la force de la tendance",
    ],
  },
  {
    id: "strat-2",
    name: "Trading de Retournement (Reversal Trading)",
    icon: "RefreshCw",
    category: "Analyse Technique",
    difficulty: "Avancé",
    description:
      "Stratégie qui vise à identifier les points de retournement du marché en utilisant des configurations de chandeliers, les divergences et les niveaux de support/résistance.",
    detailedContent: `Le trading de retournement est une stratégie avancée qui cherche à identifier le moment exact où une tendance existante s'épuise et change de direction. C'est l'une des approches les plus difficiles mais aussi les plus rentables lorsqu'elle est maîtrisée, car elle permet d'entrer au tout début d'un nouveau mouvement de prix.

**Comment ça fonctionne :**
Le trader recherche des signaux indiquant que la tendance actuelle perd de la momentum. Les outils principaux incluent :
- **Chandeliers de retournement** : étoile du matin, étoile du soir, marteau, marteau inversé, engulfing haussier/baissier
- **Divergences** : quand le prix fait un nouveau haut/bas mais que l'indicateur (RSI, MACD) ne confirme pas — c'est un signal puissant de retournement
- **Support/Résistance** : les niveaux où le prix a historiquement rebondi ou été rejeté
- **Volumes** : une diminution des volumes sur la tendance actuelle signale un épuisement

**Quand l'utiliser :**
Cette stratégie est particulièrement efficace aux extrêmes du marché — après un rallye prolongé ou une chute importante. Les zones de surachat/survente (RSI > 70 ou < 30) sont des zones de recherche privilégiées. Elle fonctionne bien sur les marchés volatils et les actifs qui tendent à revenir à leur moyenne.

**Avantages :**
- Ratio risque/récompense excellent (entrées précises)
- Permet de capturer la totalité du nouveau mouvement
- Points d'entrée clairs avec stop-loss serrés

**Inconvénients :**
- Taux de faux signaux élevé
- Nécessite une grande expérience et discipline
- Risque d'entrer trop tôt (« attraper un couteau qui tombe »)
- Psychologiquement difficile — aller contre la tendance dominante`,
    keyPoints: [
      "Recherchez des divergences RSI/MACD avec le prix",
      "Attendez la confirmation par un chandelier de retournement",
      "Utilisez les volumes pour valider le retournement",
      "Placez le stop-loss au-delà du swing high/low extrême",
      "Privilégiez les retournements sur les timeframes supérieurs",
    ],
  },
  {
    id: "strat-3",
    name: "Breakout (Cassure de Niveaux)",
    icon: "Zap",
    category: "Analyse Technique",
    difficulty: "Intermédiaire",
    description:
      "Stratégie basée sur la cassure de niveaux clés de support, résistance, ou de figures chartistes, avec une expansion de volatilité attendue.",
    detailedContent: `La stratégie de breakout (cassure) est fondée sur l'idée que lorsqu'un prix casse un niveau significatif de support ou de résistance, il tend à poursuivre son mouvement dans la direction de la cassure avec une volatilité accrue. Ces niveaux agissent comme des barrières qui, une fois franchies, libèrent l'énergie accumulée.

**Comment ça fonctionne :**
Le trader identifie des zones de consolidation où le prix est piégé entre un support et une résistance. Lorsque le prix casse ce range avec des volumes importants, le trader entre dans la direction de la cassure. Les figures classiques incluent : triangles (ascendants, descendants, symétriques), biseaux, drapeaux, et rectangles de consolidation.

L'augmentation des volumes au moment de la cassure est un élément de confirmation crucial. Une cassure sans volumes est souvent un fakeout (fausse cassure). On calcule l'objectif de prix en mesurant la hauteur du range de consolidation et en la projetant depuis le point de cassure.

**Quand l'utiliser :**
Les breakouts fonctionnent particulièrement bien :
- En début de session (ouverture des marchés US, Europe)
- Après une période de consolidation prolongée
- Sur les annonces économiques majeures
- Sur les marchés avec forte participation institutionnelle

**Avantages :**
- Mouvements de prix rapides et importants
- Points d'entrée clairement définis
- Objectifs de prix mesurables
- Fonctionne sur tous les timeframes

**Inconvénients :**
- Faux breakouts fréquents (fakeouts)
- Nécessite une exécution rapide
- Slippage possible sur les marchés volatils
- Difficulté à distinguer vraie cassure de fausse cassure`,
    keyPoints: [
      "Identifiez les zones de consolidation claires",
      "Attendez la cassure avec volumes confirmants",
      "Calculez l'objectif en projetant la hauteur du range",
      "Entrez après la clôture du chandelier de cassure (confirmation)",
      "Stop-loss sous le niveau cassé (résistance devenue support)",
    ],
  },
  {
    id: "strat-4",
    name: "Mean Reversion (Retour à la Moyenne)",
    icon: "RotateCcw",
    category: "Analyse Technique",
    difficulty: "Intermédiaire",
    description:
      "Stratégie statistique basée sur le principe que les prix tendent à revenir vers leur moyenne historique après des déviations excessives.",
    detailedContent: `La stratégie de retour à la moyenne (mean reversion) repose sur un principe fondamental de la finance quantitative : les prix des actifs, après s'être éloignés significativement de leur moyenne historique, ont une propension statistique à revenir vers cette moyenne. C'est l'antithèse du suivi de tendance.

**Comment ça fonctionne :**
Le trader mesure l'écart entre le prix actuel et sa moyenne mobile (généralement MMA 20). Quand cet écart atteint un niveau extrême — mesuré par les bandes de Bollinger (prix touchant la bande supérieure ou inférieure) ou par le RSI (surachat > 70 ou survente < 30) — le trader prend une position dans le sens du retour attendu vers la moyenne.

Les paires de trading (pairs trading) sont une application avancée : on identifie deux actifs corrélés historiquement. Quand leur spread s'écarte de la normale, on vend l'actif surperformant et on achète l'actif sous-performant, en pariant sur la convergence.

**Quand l'utiliser :**
- Marchés latéraux (range-bound) sans tendance claire
- Marchés efficaces avec forte liquidité
- Après des mouvements paroxystiques (spikes)
- Sur les actifs mean-reverting par nature (paires de devises, certaines matières premières)

**Avantages :**
- Ratio risque/récompense favorable dans les marchés latéraux
- Grand nombre de signaux (trading fréquent)
- Approche statistiquement fondée
- Fonctionne bien avec l'automatisation

**Inconvénients :**
- Catastrophique en marché tendanciel (la moyenne fuit)
- Risque de ruine si la moyenne se déplace structurellement
- Nécessite des sorties strictes quand la stratégie ne fonctionne pas
- Le « retour » peut prendre plus de temps que prévu`,
    keyPoints: [
      "Utilisez les bandes de Bollinger pour mesurer l'écart à la moyenne",
      "RSI en surachat/survente comme signal d'entrée",
      "Sortez quand le prix atteint la moyenne mobile",
      "Adaptez la période de la moyenne au timeframe tradé",
      "Évitez en période de tendance forte (ADX > 40)",
    ],
  },
  {
    id: "strat-5",
    name: "Swing Trading",
    icon: "Waves",
    category: "Analyse Technique",
    difficulty: "Débutant",
    description:
      "Style de trading à moyen terme (quelques jours à quelques semaines) qui capture les swings du marché, idéal pour les traders qui ne peuvent pas surveiller les marchés en continu.",
    detailedContent: `Le swing trading est un style de trading qui se situe entre le day trading (intraday) et le position trading (long terme). Il vise à capturer les oscillations (« swings ») du prix sur une période de quelques jours à quelques semaines. C'est le style recommandé pour les débutants et les traders qui ont un emploi du temps chargé.

**Comment ça fonctionne :**
Le swing trader analyse les graphiques quotidiens (daily) et hebdomadaires (weekly) pour identifier la direction du marché. Il utilise les indicateurs de tendance et de momentum pour repérer les points d'entrée optimaux, généralement lors de pullbacks (retracements) dans une tendance établie.

La méthode typique :
1. Identifier la tendance sur le graphique quotidien
2. Attendre un retracement vers un support (tendance haussière) ou une résistance (tendance baissière)
3. Utiliser les niveaux de Fibonacci (38.2%, 50%, 61.8%) pour identifier les zones de retracement
4. Entrer avec un signal de confirmation (chandelier, volume)
5. Placer un objectif de prix au précédent swing high/low
6. Gérer le trade avec un trailing stop

**Quand l'utiliser :**
Le swing trading est idéal pour :
- Les traders débutants qui apprennent les marchés
- Les personnes avec un emploi à temps plein
- Ceux qui préfèrent moins de stress que le day trading
- Les comptes avec capital modéré

**Avantages :**
- Pas besoin de surveiller les marchés en permanence
- Moins de frais de transaction que le day trading
- Captures des mouvements significatifs
- Meilleure gestion émotionnelle (moins de pression)
- Convivial pour les débutants

**Inconvénients :**
- Exposition au risque overnight (gaps d'ouverture)
- Profits potentiels plus lents que le day trading
- Nécessite de la patience
- Risque d'être stoppé par des gaps défavorables`,
    keyPoints: [
      "Analysez le timeframe quotidien comme base",
      "Utilisez Fibonacci pour les zones de retracement",
      "Visez un ratio risque/récompense minimum de 1:2",
      "Gérez le risque overnight avec des positions réduites",
      "Limitez-vous à 3-5 positions simultanées",
    ],
  },
  {
    id: "strat-6",
    name: "Value Investing (Investissement Value)",
    icon: "Search",
    category: "Analyse Fondamentale",
    difficulty: "Intermédiaire",
    description:
      "Stratégie d'investissement qui cherche à acheter des actions sous-évaluées par rapport à leur valeur intrinsèque, inspirée par Benjamin Graham et Warren Buffett.",
    detailedContent: `L'investissement value est la stratégie la plus célèbre de l'histoire de la finance. Popularisée par Benjamin Graham (le « père de l'investissement value ») et son plus célèbre disciple Warren Buffett, elle repose sur l'idée que le marché peut, à court terme, mal évaluer le prix d'une entreprise, mais qu'à long terme, le prix finit par refléter sa véritable valeur.

**Comment ça fonctionne :**
L'investisseur value calcule la valeur intrinsèque d'une entreprise en analysant ses états financiers : bilan, compte de résultat, flux de trésorerie. Il compare cette valeur au prix de marché actuel. Si le prix est significativement inférieur à la valeur intrinsèque (marge de sécurité), il achète.

Les critères de sélection typiques :
- **PER (Price/Earnings)** bas par rapport à la moyenne sectorielle (< 15)
- **P/B (Price/Book)** faible (< 1.5)
- **ROE (Return on Equity)** élevé et stable (> 15%)
- **Dette/Equity** raisonnable (< 0.5)
- **Free Cash Flow** positif et croissant
- **Marge de sécurité** d'au moins 25-30% sous la valeur intrinsèque

**Quand l'utiliser :**
- Investissement à long terme (3-5 ans minimum)
- Marchés baissiers ou corrections (meilleures opportunités)
- Secteurs délaissés par le marché
- Entreprises avec avantage concurrentiel durable (moat)

**Avantages :**
- Approche fondée sur des données concrètes
- Historiquement surperformante à long terme
- Marge de sécurité protège contre les erreurs d'évaluation
- Moins stressante que le trading actif

**Inconvénients :**
- Peut sous-performer dans les marchés haussiers intenses
- « Value traps » — entreprises bon marché pour de bonnes raisons
- Patience requise — la convergence peut prendre des années
- Difficulté à évaluer correctement la valeur intrinsèque`,
    keyPoints: [
      "Calculez la valeur intrinsèque avant tout achat",
      "Exigez une marge de sécurité de 25-30%",
      "Analysez les 3 états financiers : bilan, compte de résultat, cash-flow",
      "Privilégiez les entreprises avec avantage concurrentiel",
      "Investissez avec un horizon de 3-5 ans minimum",
    ],
  },
  {
    id: "strat-7",
    name: "Trading Algorithmique",
    icon: "Cpu",
    category: "Trading Algorithmique",
    difficulty: "Avancé",
    description:
      "Utilisation de programmes informatiques pour exécuter des stratégies de trading de manière automatisée, basées sur des règles mathématiques et statistiques prédéfinies.",
    detailedContent: `Le trading algorithmique (ou algo trading) consiste à utiliser des programmes informatiques pour exécuter des ordres de bourse selon des règles prédéfinies, sans intervention humaine directe. C'est aujourd'hui la méthode dominante sur les marchés institutionnels, représentant plus de 60% du volume de trading aux États-Unis.

**Comment ça fonctionne :**
Le trader (ou quant) code une stratégie en utilisant des signaux techniques, statistiques ou fondamentaux. L'algorithme surveille les marchés en temps réel, identifie les opportunités, et exécute les ordres automatiquement. Les langages populaires incluent Python (avec libraries comme pandas, numpy, backtrader), C++ (pour la vitesse), et MQL4/5 (pour MetaTrader).

Types de stratégies algorithmiques :
- **Market Making** : placer des ordres d'achat et de vente simultanés pour capturer le bid-ask spread
- **Statistical Arbitrage** : exploiter les inefficiences statistiques entre actifs corrélés
- **Momentum/Trend Following** : automatisation des stratégies de suivi de tendance
- **Mean Reversion** : trading automatique de retour à la moyenne
- **Execution Algorithms** : TWAP, VWAP, Iceberg — pour minimiser l'impact marché

**Quand l'utiliser :**
- Quand vous avez une stratégie testée et validée (backtest)
- Pour éliminer les biais émotionnels
- Pour trader 24/7 (crypto) ou horaires étendus
- Quand la vitesse d'exécution est critique
- Pour gérer un grand nombre de positions simultanées

**Avantages :**
- Élimine les émotions du trading
- Vitesse d'exécution supérieure
- Backtesting rigoureux possible
- Cohérence et discipline totales
- Gestion du risque automatisée

**Inconvénients :**
- Coûts de développement et maintenance élevés
- Risque de bugs — un bug peut causer des pertes massives
- Sur-optimisation (curve fitting) dans les backtests
- Infrastructure technique nécessaire (serveur, connexion basse latence)
- Les conditions de marché changent — les algorithmes doivent être adaptés`,
    keyPoints: [
      "Backtestez rigoureusement avant le déploiement",
      "Implémentez des garde-fous (circuit breakers) contre les bugs",
      "Commencez en paper trading avant le live",
      "Surveillez les performances en continu (monitoring)",
      "Diversifiez les algorithmes pour réduire le risque systémique",
    ],
  },
  {
    id: "strat-8",
    name: "Scalping",
    icon: "Timer",
    category: "Analyse Technique",
    difficulty: "Avancé",
    description:
      "Style de trading très court terme qui vise à capturer de petits mouvements de prix (quelques ticks/pips) avec une forte fréquence de trades et des positions très courtes.",
    detailedContent: `Le scalping est le style de trading le plus intensif et le plus rapide. Le scalper cherche à profiter des micro-mouvements du prix, typiquement quelques pips en Forex ou quelques cents en actions, en ouvrant et fermant des dizaines, voire des centaines de positions par jour.

**Comment ça fonctionne :**
Le scalper utilise des timeframes très courts (1 minute, tick charts) et cherche des inefficiences de marché temporaires. Il profite du bid-ask spread, des micro-tendances, et des réactions aux flux d'ordres. Les indicateurs populaires incluent : VWAP, carnet d'ordres (Level 2), footprint charts, et les moyennes mobiles très courtes (MMA 5, MMA 8, MMA 13).

Caractéristiques d'un bon scalper :
- Temps de réaction ultra-rapide
- Discipline absolue sur les stop-loss
- Capacité à rester concentré pendant des heures
- Excellente gestion du stress
- Compte avec faibles commissions (critique !)

**Quand l'utiliser :**
- Marchés très liquides (Forex majeur, indices, grandes capitalisations)
- Pendant les sessions de forte activité (ouverture US, Europe)
- Avec un courtier low-latency et faibles spreads
- Quand vous pouvez consacrer plusieurs heures non-stop

**Avantages :**
- Exposition au risque marché très courte par trade
- Grand nombre d'opportunités quotidiennes
- Pas de risque overnight
- Peut être rentable même sur de petits mouvements

**Inconvénients :**
- Extrêmement exigeant mentalement et physiquement
- Coûts de transaction élevés (commissions × nombre de trades)
- Nécessite un compte avec faibles spreads
- Taux de burnout élevé
- Une mauvaise journée peut effacer des semaines de gains`,
    keyPoints: [
      "Utilisez des timeframes de 1-5 minutes maximum",
      "Visez des gains de 2-5 pips/ticks par trade",
      "Les commissions doivent être minimes — calculez le seuil de rentabilité",
      "Stop-loss serré : 1-2 pips maximum",
      "Limitez le nombre de trades quotidiens pour éviter le surtrading",
    ],
  },
  {
    id: "strat-9",
    name: "Analyse des Flux Institutionnels",
    icon: "Building2",
    category: "Analyse Fondamentale",
    difficulty: "Avancé",
    description:
      "Stratégie qui consiste à suivre les mouvements de capital des investisseurs institutionnels pour anticiper les mouvements de prix à moyen et long terme.",
    detailedContent: `L'analyse des flux institutionnels est une stratégie sophistiquée qui reconnaît que les investisseurs institutionnels (fonds de pension, hedge funds, banques d'investissement, sovereign wealth funds) représentent plus de 70% du volume de trading sur les marchés développés. Leurs mouvements de capital façonnent les tendances du marché.

**Comment ça fonctionne :**
Le trader surveille plusieurs sources d'information pour détecter les positions institutionnelles :
- **Déclarations 13F (SEC)** : les gestionnaires d'actifs > 100M$ doivent déclarer leurs positions trimestriellement
- **Flow of funds** : les flux nets entrants/sortants des ETF et fonds mutualisés
- **Options flow** : les gros blocs d'options (sweep, block trades) révèlent les paris institutionnels
- **Short interest** : le pourcentage d'actions vendues à découvert
- **Insider trading** : les achats/ventes des dirigeants de l'entreprise

L'idée est de « nager avec les baleines » — prendre position dans le même sens que les flux institutionnels, qui ont tendance à créer des tendances durables en raison de la taille de leurs positions.

**Quand l'utiliser :**
- Investissement à moyen/long terme
- Pour confirmer une thèse d'investissement
- En complément d'une analyse technique ou fondamentale
- Sur les actions à forte capitalisation

**Avantages :**
- Les flux institutionnels créent des tendances durables
- Approche fondée sur des données réelles (pas de subjectivité)
- Historiquement corrélé avec la surperformance
- Filtre naturel contre les manipulations de marché

**Inconvénients :**
- Données souvent en retard (13F trimestriel)
- Difficulté à interpréter les intentions (hedging vs spéculation)
- Les institutions peuvent se tromper aussi
- Accès aux données en temps réel coûteux`,
    keyPoints: [
      "Surveillez les déclarations 13F des fonds majeurs",
      "Analysez le flow d'options pour détecter les gros paris",
      "Les flux d'ETF sont un indicateur leading des mouvements",
      "Combinez avec l'analyse technique pour le timing",
      "Attention : les données publiques sont souvent en retard",
    ],
  },
  {
    id: "strat-10",
    name: "Psychologie et Discipline du Trader",
    icon: "Brain",
    category: "Psychologie du Trading",
    difficulty: "Débutant",
    description:
      "Maîtrise des aspects psychologiques du trading — gestion des émotions, discipline, biais cognitifs — qui est souvent le facteur déterminant entre succès et échec.",
    detailedContent: `La psychologie du trading est sans doute le domaine le plus important et le plus sous-estimé de l'éducation trading. Des études montrent que 80% des traders particuliers perdent de l'argent, et la raison principale n'est pas un manque de connaissances techniques, mais un défaut de maîtrise émotionnelle et de discipline.

**Les émotions destructrices :**
- **Peur** : peur de perdre conduit à des sorties prématurées, peur de manquer (FOMO) conduit à des entrées précipitées
- **Avidité** : maintenir des positions gagnantes trop longtemps, augmenter la taille des positions après une série de gains
- **Revanche** : essayer de récupérer ses pertes en augmentant les risques (revenge trading)
- **Euphorie** : après une série de gains, se sentir invincible et relâcher la discipline
- **Paralysie** : ne plus pouvoir prendre de trade après une série de pertes

**Les biais cognitifs majeurs :**
- **Biais de confirmation** : ne chercher que les informations qui confirment sa position
- **Biais d'ancrage** : se fixer sur un prix de référence arbitraire
- **Biais deDisposition** : vendre les gains trop tôt, garder les pertes trop longtemps
- **Biais de récence** : surpondérer les événements récents dans la prise de décision
- **Illusion de contrôle** : croire qu'on peut contrôler les résultats du marché

**Comment développer la discipline :**
1. Établir un plan de trading écrit et s'y tenir
2. Tenir un journal de trading détaillé
3. Practiquer la méditation pleine conscience
4. Imposer des limites de perte quotidienne
5. Ne jamais trader sous l'influence d'émotions intenses
6. Prendre des pauses régulières pendant les sessions`,
    keyPoints: [
      "La psychologie compte pour 80% du succès en trading",
      "Tenez un journal de trading détaillé et analysez-le",
      "Fixez une perte maximale quotidienne et respectez-la",
      "Identifiez vos biais cognitifs personnels",
      "Ne tradez jamais sous l'effet de la peur, l'avidité ou la colère",
    ],
  },
];

// ---------------------------------------------------------------------------
// 2. Stock / Asset Dictionary
// ---------------------------------------------------------------------------

export const stockAssets: StockAsset[] = [
  {
    id: "asset-1",
    symbol: "AAPL",
    name: "Apple Inc.",
    sector: "Technologie",
    exchange: "NASDAQ",
    description:
      "Apple est l'une des entreprises les plus valorisées au monde, conceptrice de l'iPhone, iPad, Mac, Apple Watch et de services comme l'App Store, iCloud, Apple Music et Apple TV+. Son écosystème intégré crée un verrouillage client puissant (moat), générant des revenus récurrents élevés. Apple est un composant majeur du S&P 500 et du NASDAQ-100, et ses résultats trimestriels ont un impact significatif sur l'ensemble du marché.",
    tradingTips: [
      "Surveillez les lancements de produits — l'iPhone représente ~50% du chiffre d'affaires",
      "Les marges de services (70%+) sont le moteur de croissance le plus important",
      "Le programme de rachat d'actions massif soutient le prix",
      "Les résultats after-market causent des gaps significatifs",
      "Attention aux risques réglementaires (antitrust, App Store)",
    ],
    keyMetrics: {
      marketCap: "2.8T $",
      peRatio: "28.5",
      dividendYield: "0.55%",
    },
    category: "Action",
  },
  {
    id: "asset-2",
    symbol: "MSFT",
    name: "Microsoft Corporation",
    sector: "Technologie",
    exchange: "NASDAQ",
    description:
      "Microsoft est un géant technologique diversifié, leader mondial du logiciel d'entreprise avec Windows, Office 365, Azure (cloud computing), LinkedIn, et GitHub. Sa transition réussie vers le cloud sous Satya Nadella a transformé l'entreprise. Azure est le deuxième fournisseur cloud mondial derrière AWS, et la croissance du cloud est le principal moteur de valorisation. Microsoft est aussi un acteur majeur du gaming avec Xbox et l'acquisition d'Activision Blizzard.",
    tradingTips: [
      "Azure growth rate est la métrique la plus surveillée",
      "Les revenus récurrents (subscription) offrent une visibilité exceptionnelle",
      "Le cloud computing représente plus de 50% de la croissance",
      "Moins volatile que les autres tech — considéré comme valeur refuge tech",
      "Résultats régulièrement au-dessus des consensus",
    ],
    keyMetrics: {
      marketCap: "2.5T $",
      peRatio: "32.0",
      dividendYield: "0.75%",
    },
    category: "Action",
  },
  {
    id: "asset-3",
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    sector: "Technologie",
    exchange: "NASDAQ",
    description:
      "Alphabet est la maison-mère de Google, le moteur de recherche dominant avec plus de 90% de part de marché mondial. L'entreprise monétise son audience via la publicité (Google Ads, YouTube Ads), qui représente environ 80% des revenus. Alphabet diversifie via Google Cloud, Waymo (voitures autonomes), et Other Bets. YouTube est la deuxième plateforme de vidéos au monde, et Google Cloud est en forte croissance.",
    tradingTips: [
      "Les revenus publicitaires sont cycliques — sensibles à l'économie",
      "Google Cloud croissance est le catalyseur de réévaluation",
      "Le cash massif (~100M$) offre une protection en baissier",
      "La concurrence antitrust est un risque à surveiller",
      "YouTube Shorts monétisation est un moteur de croissance émergent",
    ],
    keyMetrics: {
      marketCap: "1.7T $",
      peRatio: "24.0",
      dividendYield: "0.00%",
    },
    category: "Action",
  },
  {
    id: "asset-4",
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    sector: "Consommation / Technologie",
    exchange: "NASDAQ",
    description:
      "Amazon est l'entreprise de e-commerce la plus grande au monde et le leader incontesté du cloud computing avec Amazon Web Services (AWS). Fondée par Jeff Bezos comme librairie en ligne, Amazon est devenue un conglomérat numérique avec Prime Video, Alexa, Whole Foods, et une logistique mondiale. AWS génère la majorité des profits opérationnels malgré une part de revenus plus faible, ce qui en fait le véritable moteur de rentabilité.",
    tradingTips: [
      "AWS operating margin (~30%) est la clé de la valorisation",
      "Le e-commerce est faible marge mais stratégique pour l'écosystème Prime",
      "Les jours Prime (Prime Day) créent des pics de volume",
      "Sensible au coût de l'expédition et de l'énergie",
      "La croissance de AWS ralentit — surveillez les signaux de reacceleration",
    ],
    keyMetrics: {
      marketCap: "1.5T $",
      peRatio: "55.0",
      dividendYield: "0.00%",
    },
    category: "Action",
  },
  {
    id: "asset-5",
    symbol: "TSLA",
    name: "Tesla Inc.",
    sector: "Automobile / Énergie",
    exchange: "NASDAQ",
    description:
      "Tesla est le pionnier et leader des véhicules électriques (VE), fondé par Elon Musk. Au-delà de l'automobile, Tesla développe des solutions de stockage d'énergie (Powerwall, Megapack), des panneaux solaires, et la technologie de conduite autonome (FSD). L'action Tesla est l'une des plus volatiles du marché, avec une valorisation qui reflète des attentes de croissance très élevées et la confiance des investisseurs dans la vision d'Elon Musk.",
    tradingTips: [
      "Extrêmement volatile — swings de 5-10% quotidiens possibles",
      "Les livraisons trimestrielles sont le catalyseur numéro un",
      "Le multiple de valorisation est très élevé — sensible aux taux d'intérêt",
      "Les tweets d'Elon Musk peuvent causer des mouvements significatifs",
      "Attention à la concurrence croissante en VE (BYD, Rivian, legacy auto)",
    ],
    keyMetrics: {
      marketCap: "600M $",
      peRatio: "65.0",
      dividendYield: "0.00%",
    },
    category: "Action",
  },
  {
    id: "asset-6",
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    sector: "Semi-conducteurs",
    exchange: "NASDAQ",
    description:
      "NVIDIA est le leader mondial des GPU (processeurs graphiques) et est devenue l'entreprise emblématique de la révolution de l'intelligence artificielle. Ses puces H100, H200 et la nouvelle architecture Blackwell sont la norme de l'industrie pour l'entraînement et l'inférence des modèles d'IA. NVIDIA domine également le marché du gaming, du data center, et des semi-conducteurs pour l'automobile. Sa position quasi-monopolistique dans les GPU pour IA en fait l'un des actifs les plus convoités du marché.",
    tradingTips: [
      "Les revenus data center/IA sont le moteur principal (>80% de croissance)",
      "La position dominante dans les GPU IA est un moat puissant",
      "Sensible aux restrictions d'exportation (Chine)",
      "Le cycle semi-conducteur peut causer des corrections violentes",
      "Les forward P/E élevés justifient une croissance continue",
    ],
    keyMetrics: {
      marketCap: "2.2T $",
      peRatio: "65.0",
      dividendYield: "0.02%",
    },
    category: "Action",
  },
  {
    id: "asset-7",
    symbol: "JPM",
    name: "JPMorgan Chase & Co.",
    sector: "Finance",
    exchange: "NYSE",
    description:
      "JPMorgan Chase est la plus grande banque américaine par actifs et est considérée comme la banque la plus puissante et la mieux gérée du secteur, sous la direction de Jamie Dimon. Elle opère dans la banque d'investissement, la banque de détail, la gestion d'actifs, et le trading de marchés. JPMorgan est systémiquement importante (too big to fail) et bénéficie d'un avantage concurrentiel lié à sa taille, sa diversification, et sa force de bilan.",
    tradingTips: [
      "Sensible aux taux d'intérêt — NII (Net Interest Income) est clé",
      "Les provisions pour créances douteuses signalent la santé du crédit",
      "Jamie Dimon's letter to shareholders est une lecture essentielle",
      "La banque d'investissement génère des revenus volatils mais lucratifs",
      "Considérée comme valeur refuge dans le secteur bancaire",
    ],
    keyMetrics: {
      marketCap: "500M $",
      peRatio: "11.0",
      dividendYield: "2.4%",
    },
    category: "Action",
  },
  {
    id: "asset-8",
    symbol: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    sector: "Indice Large Cap",
    exchange: "NYSE Arca",
    description:
      "SPY est le plus ancien et le plus traded ETF au monde, répliquant la performance du S&P 500 — l'indice de référence des 500 plus grandes entreprises américaines. Il offre une exposition diversifiée à l'économie américaine avec un seul instrument. C'est l'outil de base pour les investisseurs passifs et les traders qui veulent jouer la direction du marché global. Le SPY est aussi l'un des instruments les plus liquides au monde.",
    tradingTips: [
      "Idéal pour le trading de la direction globale du marché",
      "Très liquide — spreads d'un cent en conditions normales",
      "Options SPY sont les plus liquides — stratégies d'options idéales",
      "Corrélé aux annonces macro (NFP, CPI, FOMC)",
      "Utilisez-le comme hedge pour un portefeuille d'actions",
    ],
    keyMetrics: {
      marketCap: "500M $ (AUM)",
      peRatio: "24.0",
      dividendYield: "1.4%",
    },
    category: "ETF",
  },
  {
    id: "asset-9",
    symbol: "QQQ",
    name: "Invesco QQQ Trust",
    sector: "Indice Technologie",
    exchange: "NASDAQ",
    description:
      "QQQ est l'ETF qui réplique le NASDAQ-100, l'indice des 100 plus grandes entreprises non-financières du NASDAQ. Il offre une concentration sur le secteur technologique avec des positions majeures dans Apple, Microsoft, Amazon, Google, Meta, NVIDIA et Tesla. QQQ est l'ETF de référence pour l'exposition au tech et est le deuxième ETF le plus tradé après SPY.",
    tradingTips: [
      "Plus volatile et plus tech-concentré que SPY",
      "Les Big 6 tech représentent >50% du poids de l'indice",
      "Performe mieux en bull market mais chute plus en baissier",
      "Idéal pour jouer la thèse tech sans risque individualisé",
      "Sensible aux taux d'intérêt (growth stocks discounting)",
    ],
    keyMetrics: {
      marketCap: "250M $ (AUM)",
      peRatio: "28.0",
      dividendYield: "0.6%",
    },
    category: "ETF",
  },
  {
    id: "asset-10",
    symbol: "BTC",
    name: "Bitcoin",
    sector: "Crypto-monnaie",
    exchange: "Global (24/7)",
    description:
      "Bitcoin est la première et la plus grande crypto-monnaie par capitalisation de marché, créée en 2009 par Satoshi Nakamoto. C'est un système de monnaie numérique décentralisé basé sur la blockchain et la preuve de travail (Proof of Work). Bitcoin est souvent appelé « or numérique » en raison de son offre limité à 21 millions d'unités. L'approbation des ETF Bitcoin spot en 2024 a ouvert la porte aux investisseurs institutionnels, transformant le profil de l'actif.",
    tradingTips: [
      "Trading 24/7 — pas de clôture de marché",
      "Extrêmement volatile — mouvements de 5-10% quotidiens courants",
      "Corrélation croissante avec les actions (Nasdaq)",
      "Le halving (tous les 4 ans) est un catalyseur majeur de cycle",
      "Les whales (grands détenteurs) peuvent manipuler le marché",
    ],
    keyMetrics: {
      marketCap: "1.0T $",
      peRatio: "N/A",
      dividendYield: "0.00%",
    },
    category: "Crypto",
  },
  {
    id: "asset-11",
    symbol: "ETH",
    name: "Ethereum",
    sector: "Crypto-monnaie / Smart Contracts",
    exchange: "Global (24/7)",
    description:
      "Ethereum est la deuxième crypto-monnaie par capitalisation et la plateforme de smart contracts la plus utilisée au monde. Créée par Vitalik Buterin, Ethereum permet de construire des applications décentralisées (dApps), des protocoles DeFi (finance décentralisée), et des NFTs. La transition vers le Proof of Stake (The Merge) en 2022 a transformé le modèle économique, et les mises à jour futures (Dencun, Pectra) améliorent la scalabilité via les L2 rollups.",
    tradingTips: [
      "Beta plus élevé que BTC — amplifie les mouvements du marché crypto",
      "La staking yield (~3-4%) attire les investisseurs de rendement",
      "L'écosystème DeFi est le principal cas d'usage",
      "Les upgrades réseau sont des catalyseurs de prix",
      "La valeur est liée à l'activité on-chain (gas fees, TVL)",
    ],
    keyMetrics: {
      marketCap: "350M $",
      peRatio: "N/A",
      dividendYield: "~3.5% (staking)",
    },
    category: "Crypto",
  },
  {
    id: "asset-12",
    symbol: "EUR/USD",
    name: "Euro / Dollar Américain",
    sector: "Forex - Majeur",
    exchange: "Interbancaire",
    description:
      "EUR/USD est la paire de devises la plus tradée au monde, représentant environ 24% du volume daily du Forex. Elle reflète la valeur relative de l'euro par rapport au dollar américain. Les mouvements sont influencés par les différences de politique monétaire entre la BCE (Banque Centrale Européenne) et la Fed (Réserve Fédérale américaine), les données économiques des deux zones, et les flux de capitaux. C'est la paire de référence pour le trading Forex.",
    tradingTips: [
      "La paire la plus liquide — spreads très serrés (0.1-0.5 pip)",
      "Surveillez les décisions de taux de la BCE et de la Fed",
      "Les données NFP et CPI US causent les plus grands mouvements",
      "Session Londres-NY overlap est la meilleure fenêtre de trading",
      "Corrélé aux différences de taux d'intérêt (carry trade)",
    ],
    keyMetrics: {
      marketCap: "N/A (Forex)",
      peRatio: "N/A",
      dividendYield: "N/A",
    },
    category: "Forex",
  },
  {
    id: "asset-13",
    symbol: "XAU/USD",
    name: "Or (Gold)",
    sector: "Matière Première - Métaux Précieux",
    exchange: "COMEX / Globex",
    description:
      "L'or est la matière première la plus traditionnellement utilisée comme réserve de valeur et couverture contre l'inflation. Trading sous le symbole XAU/USD sur le Forex, l'or est exprimé en onces troy. Il a une corrélation inverse historique avec le dollar américain et les taux d'intérêt réels. L'or est aussi un refuge en temps de crise géopolitique et d'incertitude économique. Les banques centrales sont des acheteurs nets significatifs.",
    tradingTips: [
      "Corrélation inverse avec le DXY (dollar index)",
      "Refuge en temps de crise — achats panic buying possibles",
      "Sensible aux taux réels (nominaux - inflation)",
      "Les banques centrales acheteuses nettes soutiennent le prix",
      "Volume pics pendant la session Londres",
    ],
    keyMetrics: {
      marketCap: "N/A (Commodity)",
      peRatio: "N/A",
      dividendYield: "0.00%",
    },
    category: "Matière Première",
  },
  {
    id: "asset-14",
    symbol: "META",
    name: "Meta Platforms Inc.",
    sector: "Technologie / Social Media",
    exchange: "NASDAQ",
    description:
      "Meta Platforms (anciennement Facebook) opère les réseaux sociaux les plus utilisés au monde : Facebook, Instagram, WhatsApp, et Messenger. L'entreprise monétise principalement via la publicité numérique. Sous la direction de Mark Zuckerberg, Meta investit massivement dans le métavers (Reality Labs) et l'intelligence artificielle (LLM Llama). Instagram Reels est le moteur de croissance publicitaire le plus important.",
    tradingTips: [
      "Les revenus publicitaires dominent — sensibles au cycle économique",
      "L'investissement métavers est un drag sur les profits (Reality Labs)",
      "Instagram Reels monétisation compense la croissance ralentie de Facebook",
      "Les réglementations privacy (Apple ATT) ont impacté le ciblage pub",
      "L'open-source AI (Llama) pourrait créer un nouvel écosystème",
    ],
    keyMetrics: {
      marketCap: "1.2T $",
      peRatio: "25.0",
      dividendYield: "0.35%",
    },
    category: "Action",
  },
  {
    id: "asset-15",
    symbol: "V",
    name: "Visa Inc.",
    sector: "Finance / Paiements",
    exchange: "NYSE",
    description:
      "Visa est le leader mondial des réseaux de paiements électroniques, reliant consommateurs, commerçants, banques et gouvernements dans plus de 200 pays. Le modèle économique de Visa est remarquable : elle ne prête pas d'argent mais taxe chaque transaction qui passe sur son réseau, générant des marges opérationnelles supérieures à 65%. Visa bénéficie de la transition mondiale vers les paiements sans espèces (cashless).",
    tradingTips: [
      "Modèle « toll bridge » — marges extrêmes et revenues récurrents",
      "Bénéficie de la tendance cashless mondiale",
      "Sensible au volume de consommation (dépenses carte de crédit)",
      "Croissance par acquisition et expansion géographique",
      "Duopoliste avec Mastercard — moat exceptionnel",
    ],
    keyMetrics: {
      marketCap: "550M $",
      peRatio: "30.0",
      dividendYield: "0.75%",
    },
    category: "Action",
  },
  {
    id: "asset-16",
    symbol: "BRK.B",
    name: "Berkshire Hathaway Inc.",
    sector: "Conglomérat / Holding",
    exchange: "NYSE",
    description:
      "Berkshire Hathaway, dirigée par le légendaire Warren Buffett, est l'un des plus grands conglomérats au monde. Le portefeuille inclut des filiales entières (Geico, BNSF, Duracell, Dairy Queen) et des participations majeures dans Apple, Bank of America, American Express, Coca-Cola, et Chevron. Berkshire est souvent considérée comme un proxy de l'économie américaine. Le cash record de Berkshire est scruté comme indicateur de valorisation du marché.",
    tradingTips: [
      "Le niveau de cash est un indicateur de valorisation marché (Buffett indicator)",
      "Apple est la plus grande position — performance très corrélée",
      "Les rachats d'actions remplacent les dividendes (Buffett préfère)",
      "L'allocution de Buffett à l'assemblée annuelle est un événement majeur",
      "Considérée comme valeur refuge en marché incertain",
    ],
    keyMetrics: {
      marketCap: "870M $",
      peRatio: "9.0",
      dividendYield: "0.00%",
    },
    category: "Action",
  },
  {
    id: "asset-17",
    symbol: "BTC/USD",
    name: "Solana",
    sector: "Crypto-monnaie / L1 Blockchain",
    exchange: "Global (24/7)",
    description:
      "Solana est une blockchain de couche 1 à haut débit, capable de traiter plus de 65 000 transactions par seconde avec des frais minimes. Fondée par Anatoly Yakovenko, Solana se distingue par son mécanisme de consensus Proof of History combiné au Proof of Stake. L'écosystème Solana a explosé avec les memecoins, le DeFi, et les NFTs, attirant une base d'utilisateurs très active. Solana est perçue comme l'alternative plus rapide et moins chère à Ethereum.",
    tradingTips: [
      "Beta très élevé — amplifie les mouvements de BTC",
      "Les pannes réseau (outages) historiques pèsent sur la confiance",
      "L'écosystème memecoin attire le volume retail",
      "Fees ultra-bas attirent les applications de micro-transactions",
      "Firedancer (nouveau client) pourrait résoudre les problèmes de stabilité",
    ],
    keyMetrics: {
      marketCap: "65M $",
      peRatio: "N/A",
      dividendYield: "~6.5% (staking)",
    },
    category: "Crypto",
  },
];

// ---------------------------------------------------------------------------
// 3. Risk Management Topics
// ---------------------------------------------------------------------------

export const riskManagementTopics: RiskManagementTopic[] = [
  {
    id: "risk-1",
    title: "Dimensionnement des Positions (Position Sizing)",
    icon: "Scale",
    description:
      "La méthode de calcul pour déterminer la taille optimale de chaque position en fonction du capital, du risque toléré, et du stop-loss.",
    detailedContent: `Le dimensionnement des positions est le pilier fondamental de la gestion du risque. Il détermine combien de capital allouer à chaque trade, garantissant qu'aucune position individuelle ne puisse mettre en péril le portefeuille global.

**Formule de base — Méthode du risque fixe :**
La méthode la plus courante consiste à risquer un pourcentage fixe du capital par trade (généralement 1-2%).

Position Size = (Capital × % Risque par Trade) / (Prix d'Entrée − Stop-Loss)

**Exemple concret :**
- Capital : 10 000 €
- Risque par trade : 1% (100 €)
- Prix d'entrée : 50 €
- Stop-loss : 48 € (distance = 2 €)

Position Size = (10 000 × 0.01) / (50 − 48) = 100 / 2 = 50 actions
Montant total de la position : 50 × 50 € = 2 500 € (25% du capital)
Risque réel : 50 × 2 € = 100 € (1% du capital)

**Méthode de Kelly (Kelly Criterion) :**
f* = (bp − q) / b
Où :
- f* = fraction optimale du capital à risquer
- b = ratio gain/perte net (ratio risque/récompense inverse)
- p = probabilité de gain
- q = probabilité de perte (1 − p)

**Exemple Kelly :** Si votre stratégie gagne 55% du temps avec un ratio gain/perte de 2:1 :
f* = (2 × 0.55 − 0.45) / 2 = (1.10 − 0.45) / 2 = 0.325 = 32.5%

⚠️ En pratique, on utilise la fraction de Kelly (half-Kelly = 16.25%) pour réduire la volatilité.

**Règles critiques :**
- Ne jamais risquer plus de 2% par trade
- Ne jamais risquer plus de 6% du portefeuille au total (toutes positions)
- Recalculer après chaque trade (série de gains/pertes change le capital)
- Adapter la taille au volatility de l'actif (ATR-based sizing)`,
    bestPractices: [
      "Risque fixe de 1-2% du capital par trade",
      "Utilisez la moitié du critère de Kelly pour le dimensionnement optimal",
      "Ajustez la taille selon la volatilité (ATR) de l'actif",
      "Ne jamais augmenter la taille après une perte (revenge sizing)",
      "Recalculz le capital de référence après chaque trade clos",
    ],
  },
  {
    id: "risk-2",
    title: "Stop-Loss et Trailing Stop",
    icon: "ShieldAlert",
    description:
      "Techniques de protection du capital utilisant des ordres de sortie automatiques pour limiter les pertes et protéger les gains.",
    detailedContent: `Le stop-loss est l'ordre de protection le plus important en trading. Il définit le prix maximum de perte acceptable pour une position et garantit une sortie automatique, éliminant la tentation de laisser courir une perte.

**Types de Stop-Loss :**

1. **Stop-Loss Fixe (Hard Stop)** : Placé à un prix spécifique
   - Avantage : simple et garanti (si le marché est liquide)
   - Inconvénient : ne s'adapte pas à la volatilité changeante

2. **Stop-Loss Basé sur la Volatilité (ATR Stop)** : Utilise l'Average True Range
   - Stop = Prix d'entrée − (n × ATR)
   - n est généralement 2-3 pour le swing trading
   - S'adapte automatiquement à la volatilité du marché

3. **Trailing Stop** : Suit le prix à une distance fixe
   - Ne se déplace que dans le sens du trade (jamais en arrière)
   - Protège les gains tout en laissant de la place au mouvement
   - Exemple : trailing stop de 5% sur position acheteuse

4. **Stop-Loss Structurel** : Basé sur la structure du prix
   - Sous le dernier swing low (achat)
   - Au-dessus du dernier swing high (vente)
   - Plus logique car basé sur l'action du prix

5. **Stop-Loss Temporel** : Sortie après un temps défini
   - Si le trade ne progresse pas après N barres, sortir
   - Élimine le capital immobilisé dans des trades stagnants

**Calcul du Trailing Stop :**
Trailing Stop = Prix Maximum Atteint − (Distance de trailing)
La distance peut être : % fixe, ATR multiple, ou Fibonacci retracement

**Règle d'or :** Ne JAMAIS déplacer un stop-loss dans la direction de la perte. On ne peut que le serrer (déplacer vers le prix d'entrée ou au-delà).`,
    bestPractices: [
      "Placez le stop AVANT d'entrer dans le trade",
      "Utilisez des stops basés sur l'ATR pour s'adapter à la volatilité",
      "Ne déplacez jamais un stop dans la direction de la perte",
      "Passez en trailing stop une fois le trade en gain significatif",
      "Évitez les stops trop serrés qui se font chasser par le bruit de marché",
    ],
  },
  {
    id: "risk-3",
    title: "Ratio Risque/Récompense (Risk/Reward Ratio)",
    icon: "BarChart3",
    description:
      "Évaluation du potentiel de gain par rapport au risque pris, garantissant que les trades rentables compensent les pertes.",
    detailedContent: `Le ratio risque/récompense (R:R) est la mesure la plus importante pour évaluer la qualité d'un setup de trading. Il compare le montant que vous risquez de perdre au montant que vous pouvez gagner.

**Formule :**
R:R = (Objectif de Prix − Prix d'Entrée) / (Prix d'Entrée − Stop-Loss)

**Exemple :**
- Entrée : 100 €
- Stop-Loss : 95 € (risque = 5 €)
- Objectif : 115 € (récompense = 15 €)
- R:R = 15/5 = 3:1

**Seuils de Ratio R:R :**
- R:R < 1:1 → trade inacceptable (risque > récompense)
- R:R = 1:1 → nécessite > 50% de win rate pour être rentable
- R:R = 2:1 → nécessite > 33% de win rate
- R:R = 3:1 → nécessite > 25% de win rate
- R:R = 5:1 → nécessite > 17% de win rate

**Formule du Break-Even Win Rate :**
Win Rate Minimum = 1 / (1 + R:R)

Pour un R:R de 2:1 : Win Rate = 1 / (1 + 2) = 33.3%

**Esperance mathématique :**
E = (Win Rate × Gain Moyen) − (Loss Rate × Perte Moyenne)

Exemple : WR = 40%, Gain = 300 €, LR = 60%, Perte = 100 €
E = (0.40 × 300) − (0.60 × 100) = 120 − 60 = +60 € par trade

**Importance critique :** Même avec un win rate de 40%, un trader peut être très rentable si son R:R moyen est de 3:1. C'est pourquoi le R:R est plus important que le win rate pris isolément.`,
    bestPractices: [
      "Visez un R:R minimum de 1:2 pour chaque trade",
      "Calculez le R:R AVANT d'entrer — refusez les trades < 1:1.5",
      "Un R:R de 1:3 permet un win rate de seulement 25% pour être rentable",
      "Ajustez le stop-loss pour améliorer le R:R, pas l'objectif",
      "Suivez votre R:R moyen réalisé vs planifié pour détecter les dérives",
    ],
  },
  {
    id: "risk-4",
    title: "Diversification et Corrélation",
    icon: "GitBranch",
    description:
      "Répartition du capital entre actifs non corrélés pour réduire le risque global du portefeuille sans sacrifier le rendement.",
    detailedContent: `La diversification est le seul « repas gratuit » en finance, comme l'a dit Harry Markowitz. Elle consiste à répartir les investissements entre différents actifs, secteurs, classes d'actifs, et zones géographiques pour réduire le risque global du portefeuille.

**Principe Fondamental :**
Le risque d'un portefeuille diversifié est TOUJOURS inférieur à la moyenne pondérée des risques individuels, grâce à la corrélation imparfaite entre les actifs.

**Formule du risque de portefeuille (2 actifs) :**
σ²p = w²₁σ²₁ + w²₂σ²₂ + 2w₁w₂σ₁σ₂ρ₁₂

Où ρ₁₂ est le coefficient de corrélation entre les deux actifs.

**Effet de la corrélation :**
- ρ = +1 : pas de bénéfice de diversification
- ρ = 0 : réduction significative du risque
- ρ = −1 : risque éliminé (théorique — n'existe pas en pratique)

**Niveaux de Diversification :**
1. **Intra-secteur** : différentes actions dans un même secteur
2. **Inter-secteur** : technologie, santé, finance, énergie, etc.
3. **Inter-classe d'actifs** : actions, obligations, matières premières, immobilier
4. **Géographique** : US, Europe, Asie, marchés émergents
5. **Temporelle** : différents horizons d'investissement

**Règle des 5-15 :**
- Minimum 5 positions pour une diversification de base
- 15-30 positions pour une diversification optimale
- Au-delà de 30, le bénéfice marginal est négligeable (diworsification)

**Corrélations typiques :**
- Actions US / Obligations US : ρ ≈ −0.3
- Or / Actions : ρ ≈ −0.1
- Actions US / Actions Europe : ρ ≈ +0.7
- Bitcoin / Nasdaq : ρ ≈ +0.5 (croissant)`,
    bestPractices: [
      "Maintenez 10-20 positions pour un portefeuille équilibré",
      "Visez des actifs avec corrélation < 0.5 entre eux",
      "Diversifiez entre classes d'actifs (actions, obligations, or, crypto)",
      "Allouez maximum 5-10% du capital à un seul actif",
      "Rééquilibrz périodiquement (quarterly) pour maintenir les allocations cibles",
    ],
  },
  {
    id: "risk-5",
    title: "Drawdown et Gestion du Capital",
    icon: "TrendingDown",
    description:
      "Compréhension et gestion des drawdowns (périodes de perte cumulée), essentiels pour la survie à long terme du trader.",
    detailedContent: `Le drawdown est la mesure la plus réaliste du risque subi par un trader ou un investisseur. Il représente la perte depuis le pic de capital jusqu'au creux, exprimée en pourcentage.

**Définition :**
Drawdown = (Valeur Pic − Valeur Creux) / Valeur Pic × 100

**Exemple :** Capital passe de 10 000 € (pic) à 7 000 € (creux)
Drawdown = (10 000 − 7 000) / 10 000 = 30%

**Récupération mathématique — L'asymétrie destructrice :**
Le pourcentage de gain nécessaire pour récupérer un drawdown est TOUJOURS supérieur au drawdown lui-même.

Formule : Gain de Récupération = (1 / (1 − Drawdown)) − 1

- Drawdown 10% → besoin de +11.1% pour récupérer
- Drawdown 20% → besoin de +25.0%
- Drawdown 30% → besoin de +42.9%
- Drawdown 50% → besoin de +100% (doublé !)
- Drawdown 75% → besoin de +300%
- Drawdown 90% → besoin de +900%

Cette asymétrie démontre pourquoi la préservation du capital est plus importante que la maximisation des retours.

**Maximum Drawdown (MDD) :**
Le MDD est le drawdown le plus profond observé sur une période. C'est la mesure de risque la plus scrutée par les investisseurs professionnels. Un MDD > 25% est considéré problématique pour un particulier.

**Calmar Ratio :**
Calmar Ratio = Rendement Annuel / Maximum Drawdown
Un Calmar > 1 est acceptable, > 2 est excellent.

**Règles de survie :**
- Fixez un drawdown maximum quotidien (3-5%)
- Fixez un drawdown maximum hebdomadaire (10%)
- Si le drawdown atteint le seuil : STOPPEZ TOUT — pas de nouveau trade
- Après un drawdown significatif, réduisez la taille des positions`,
    bestPractices: [
      "Fixez un drawdown max quotidien de 3-5% et arrêtez de trader si atteint",
      "Après un drawdown de 20%, réduisez la taille de position de 50%",
      "Surveillez le rapport entre drawdown et rendement (Calmar ratio)",
      "Gardez au moins 50% du capital en réserve (cash) en période incertaine",
      "Un drawdown de 50% nécessite 100% de gain pour récupérer — évitez à tout prix",
    ],
  },
  {
    id: "risk-6",
    title: "Value at Risk (VaR) et Stress Testing",
    icon: "AlertTriangle",
    description:
      "Mesures statistiques avancées du risque de portefeuille et tests de résistance sous conditions de marché extrêmes.",
    detailedContent: `La Value at Risk (VaR) est une mesure statistique qui estime la perte maximale d'un portefeuille sur un horizon de temps donné, avec un niveau de confiance spécifié. C'est la mesure de risque standard dans les institutions financières.

**Définition :**
La VaR au niveau de confiance α% sur un horizon T jours répond à la question :
« Quelle est la perte maximale que je peux subir avec α% de probabilité sur T jours ? »

**Méthodes de calcul :**

1. **VaR Paramétrique (Variance-Covariance) :**
   VaR = μ − z_α × σ × √T × V
   Où z_α = 1.645 (95%) ou 2.326 (99%), σ = volatilité, V = valeur du portefeuille

   Exemple : Portefeuille de 100 000 €, volatilité daily 1.5%, confiance 95%
   VaR(1 jour, 95%) = 1.645 × 0.015 × 100 000 = 2 467.50 €
   « Il y a 95% de chances de ne pas perdre plus de 2 467 € demain »

2. **VaR Historique :**
   - Trier tous les rendements historiques du pire au meilleur
   - Le 5e percentile correspond à la VaR 95%
   - Avantage : pas d'hypothèse de distribution

3. **VaR Monte Carlo :**
   - Simuler des milliers de scénarios futurs
   - Prendre le percentile correspondant
   - Plus flexible mais computationnellement intensive

**Limites de la VaR :**
- Ne dit pas combien on peut perdre au-delà du seuil (tail risk)
- Pas cohérente — VaR(A+B) peut être > VaR(A) + VaR(B)
- Suppose des conditions de marché normales

**Conditional VaR (CVaR / Expected Shortfall) :**
CVaR = Espérance des pertes | pertes > VaR
Mesure la perte moyenne dans les pires scénarios. Plus conservatrice que la VaR.

**Stress Testing :**
Testez le portefeuille sous des scénarios extrêmes :
- Crise 2008 : S&P −50%, VIX > 80
- Flash Crash : −10% en minutes
- Hausse taux +300bps en 6 mois
- Pandémie : choc simultané sur tous les actifs
- Défault souverain : contagion géopolitique`,
    bestPractices: [
      "Calculez la VaR à 95% ET 99% pour votre portefeuille",
      "Utilisez le CVaR (Expected Shortfall) en complément de la VaR",
      "Effectuez des stress tests mensuels sous scénarios extrêmes",
      "Réduisez l'exposition si la VaR dépasse votre seuil de tolérance",
      "Ne vous fiez pas uniquement à la VaR — elle sous-estime le risque extrême",
    ],
  },
];

// ---------------------------------------------------------------------------
// 4. How to Trade Guide
// ---------------------------------------------------------------------------

export const howToTradeGuide: HowToTradeStep[] = [
  {
    id: "guide-1",
    title: "Comprendre les Marchés Financiers",
    step: 1,
    icon: "BookOpen",
    description:
      "Avant de trader, il est essentiel de comprendre le fonctionnement des marchés financiers, leurs participants, et leurs règles.",
    detailedContent: `Les marchés financiers sont des plateformes où s'échangent des actifs financiers : actions, obligations, devises, matières premières, et produits dérivés. Comprendre leur fonctionnement est la base indispensable de toute carrière de trader.

**Les principaux marchés :**

1. **Marché des Actions (Stock Market)** : Échange de parts d'entreprises. Les bourses principales sont le NYSE, NASDAQ (US), Euronext (Europe), TSE (Japon). Les actions représentent une ownership dans l'entreprise.

2. **Marché des Devises (Forex)** : Échange de devises nationales. Le Forex est le marché le plus grand au monde avec 6.6 trillions $ de volume daily. Il fonctionne 24h/5j via un réseau interbancaire décentralisé.

3. **Marché des Obligations (Bond Market)** : Titres de créance émis par les gouvernements et entreprises. Le marché obligataire est plus grand que le marché actions mais moins accessible aux particuliers. Les taux d'intérêt sont le facteur clé.

4. **Marché des Matières Premières (Commodities)** : Or, pétrole, gaz, agriculture. Trading via contrats à terme (futures) sur le CME, ICE, LME.

5. **Marchs des Cryptos** : Bitcoin, Ethereum, altcoins. Ouvert 24/7/365, très volatile, moins régulé.

**Les participants du marché :**
- **Institutionnels** : banques, fonds d'investissement, assurances (70%+ du volume)
- **Entreprises** : hedging, financement, rachats d'actions
- **Gouvernements** : politique monétaire, banques centrales
- **Retail (particuliers)** : trading et investissement individuel (~10% du volume)
- **Market Makers** : fournissent la liquidité, profitent du spread

**Heures de marché ( Eastern Time) :**
- Pre-market US : 4h00 - 9h30
- Régulier US : 9h30 - 16h00
- After-hours US : 16h00 - 20h00
- Session Asie : 19h00 - 4h00
- Session Europe : 3h00 - 11h30`,
    tips: [
      "Commencez par observer les marchés avant de trader — paper trading",
      "Comprenz que chaque marché a ses propres règles et heures",
      "Les institutions dominent — ne fightez pas contre elles",
      "La liquidité est tout — privilégiez les marchés liquides",
      "Chaque marché a un cycle daily — apprenez les patterns intraday",
    ],
    commonMistakes: [
      "Trader sans comprendre le fonctionnement du marché",
      "Ignorer les heures de marché et la liquidité",
      "Sous-estimer l'impact des institutions sur les prix",
      "Essayer de trader tous les marchés en même temps",
      "Ignorer les règles spécifiques de chaque bourse",
    ],
  },
  {
    id: "guide-2",
    title: "Choisir un Courtier et Ouvrir un Compte",
    step: 2,
    icon: "Wallet",
    description:
      "Sélectionner le bon courtier est crucial — il affecte vos coûts, votre exécution, et les outils disponibles.",
    detailedContent: `Le choix du courtier est l'une des décisions les plus importantes pour un trader. Un mauvais courtier peut éroder vos profits par des frais élevés, une mauvaise exécution, ou des plateformes instables.

**Critères de sélection d'un courtier :**

1. **Régulation et Sécurité** : Le courtier doit être régulé par une autorité reconnue (AMF en France, FCA au Royaume-Uni, SEC/FINRA aux US, FINMA en Suisse). Vérifiez la protection des dépôts (garantie des devis).

2. **Frais et Commissions** :
   - Spread : différence bid/ask — le coût le plus important en Forex
   - Commission par trade : fixe ou variable
   - Frais overnight (swap) : coût de maintien des positions
   - Frais d'inactivité : attention aux comptes dormants
   - Total des coûts annuels : comparez sur une base annualisée

3. **Plateforme de Trading** :
   - Interface intuitive et personnalisable
   - Outils de graphiques avancés (TradingView, MT4/5, ProRealTime)
   - Accès aux données Level 2 (carnet d'ordres)
   - API pour le trading algorithmique
   - Application mobile fiable

4. **Exécution des Ordres** :
   - Vitesse d'exécution (< 100ms pour le scalping)
   - Qualité de remplissage (slippage minimal)
   - Type de courtier : ECN/STP (meilleur) vs Market Maker
   - Requotes : à éviter absolument

5. **Produits Disponibles** :
   - Actions, ETF, options, futures, Forex, crypto
   - Levier proposé (adapté à votre expérience)
   - Compte démo disponible

**Types de comptes :**
- **Compte au comptant (Cash)** : pas de levier, achat uniquement
- **Compte marge** : levier, vente à découvert possible
- **Compte CFD** : trading de différence, levier élevé
- **Compte IRA/PEA** : avantages fiscaux, restrictions`,
    tips: [
      "Testez toujours le compte démo avant de mettre de l'argent réel",
      "Comparez les coûts totaux (spread + commission + swap)",
      "Privilégiez un courtier ECN/STP pour une meilleure exécution",
      "Vérifiez la régulation et la protection des dépôts",
      "Commencez avec un compte micro/mini pour tester en réel",
    ],
    commonMistakes: [
      "Choisir uniquement basé sur le bonus de bienvenue",
      "Ignorer les frais cachés (swap, inactivity, withdrawal)",
      "Utiliser un courtier non régulé pour des spreads plus bas",
      "Ne pas tester la plateforme avant de déposer",
      "Ouvrir un compte avec un levier maximum dès le début",
    ],
  },
  {
    id: "guide-3",
    title: "Maîtriser l'Analyse Technique",
    step: 3,
    icon: "LineChart",
    description:
      "L'analyse technique est l'étude des graphiques de prix et de volume pour prédire les mouvements futurs basés sur les patterns historiques.",
    detailedContent: `L'analyse technique (AT) est la méthode d'analyse la plus utilisée par les traders à court et moyen terme. Elle repose sur le postulat que l'historique des prix et des volumes contient toute l'information nécessaire pour prédire les mouvements futurs.

**Les trois principes fondamentaux :**
1. **Le prix reflète tout** : tous les facteurs (fondamentaux, psychologiques, politiques) sont déjà dans le prix
2. **Les prix suivent des tendances** : les mouvements ne sont pas purement aléatoires
3. **L'histoire se répète** : les patterns psychologiques créent des configurations récurrentes

**Les piliers de l'AT :**

1. **Action du Prix (Price Action)** : l'étude des chandeliers japonais
   - Chandelier = corps (ouverture-clôture) + mèches (haut-bas)
   - Vert/Blanc = clôture > ouverture (haussier)
   - Rouge/Noir = clôture < ouverture (baissier)
   - Patterns majeurs : engulfing, hammer, doji, harami, morning/evening star

2. **Supports et Résistances** :
   - Support : niveau où le prix trouve des acheteurs (rebondit)
   - Résistance : niveau où le prix trouve des vendeurs (est rejeté)
   - Plus le niveau a été testé, plus il est significatif
   - Règle de polarité : résistance cassée devient support, et vice versa

3. **Indicateurs Techniques** :
   - Tendance : MMA, EMA, MACD, ADX
   - Momentum : RSI, Stochastique, CCI, Williams %R
   - Volatilité : Bandes de Bollinger, ATR, VIX
   - Volume : OBV, Volume Profile, VWAP

4. **Figures Chartistes** :
   - Retournement : double top/bottom, tête et épaules, biseau ascendant
   - Continuation : triangles, drapeaux, biseaux descendants
   - La mesure de la figure donne l'objectif de prix

5. **Niveaux de Fibonacci** :
   - Retracements : 23.6%, 38.2%, 50%, 61.8%, 78.6%
   - Extensions : 127.2%, 161.8%, 261.8%
   - Utilisés pour les objectifs et les zones de retracement`,
    tips: [
      "Commencez par maîtriser l'action du prix NAKED (sans indicateurs)",
      "Apprenez les patterns de chandeliers les plus fiables (engulfing, hammer)",
      "Les niveaux de support/résistance sont plus importants que les indicateurs",
      "Utilisez 2-3 indicateurs maximum — trop = confusion",
      "Pratiquez sur des graphiques quotidiens avant les intraday",
    ],
    commonMistakes: [
      "Surcharge de graphiques avec trop d'indicateurs (analysis paralysis)",
      "Ignorer l'action du prix au profit exclusif des indicateurs",
      "Chercher des signaux là où il n'y en a pas (overtrading)",
      "Ne pas attendre la confirmation du chandelier clos",
      "Utiliser les mêmes paramètres d'indicateur sur tous les timeframes",
    ],
  },
  {
    id: "guide-4",
    title: "Comprendre l'Analyse Fondamentale",
    step: 4,
    icon: "PieChart",
    description:
      "L'analyse fondamentale évalue la valeur intrinsèque d'un actif en examinant les données financières, économiques et qualitatives.",
    detailedContent: `L'analyse fondamentale (AF) est l'approche complémentaire à l'analyse technique. Elle cherche à déterminer la « vraie valeur » d'un actif en analysant les facteurs qui influencent sa valeur à long terme : résultats financiers, position concurrentielle, management, et contexte macro-économique.

**Pour les Actions — Les états financiers :**

1. **Le Bilan (Balance Sheet)** :
   - Actifs = Passifs + Capitaux Propres
   - Ratio dette/capitaux propres : < 0.5 est sain
   - Current ratio (actifs courants / passifs courants) : > 1.5
   - Goodwill excessif = signal d'alerte

2. **Le Compte de Résultat (Income Statement)** :
   - Chiffre d'affaires : croissance régulière ?
   - Marge brute : stable ou en amélioration ?
   - BPA (EPS) : croissance annuelle
   - Guidance vs consensus : facteur de marché majeur

3. **Le Tableau des Flux de Trésorerie (Cash Flow Statement)** :
   - Free Cash Flow = Cash Opérationnel − CAPEX
   - FCF positif et croissant = signe de santé
   - FCF > bénéfice net = qualité des revenus élevée

**Ratios clés :**
- PER (P/E) : Prix / BPA — 15-25 typique, < 15 = value
- P/B : Prix / Valeur Comptable — < 1 = potentiel value
- ROE : Bénéfice Net / Capitaux Propres — > 15% = bon
- ROIC : rendement sur capital investi — > 10% = bon
- PEG : PER / Croissance BPA — < 1 = sous-évalué
- EV/EBITDA : valorisation indépendante de la structure financière

**Pour le Forex — Macro-économie :**
- Taux d'intérêt : principal driver des devises
- PIB, inflation, emploi : santé économique
- Balance commerciale : flux de devises
- Politique monétaire : BCE, Fed, BoJ, BoE

**Pour les Matières Premières :**
- Offre/Demande physique
- Stocks et inventaires
- Saisonnalité
- Géopolitique`,
    tips: [
      "Commencez par les 3 états financiers avant les ratios",
      "Comparez les ratios aux moyennes sectorielles, pas absolument",
      "Les résultats trimestriels sont les plus grands catalyseurs de prix",
      "Surveillez le guidance (prévisions) de la direction",
      "L'AF donne la direction, l'AT donne le timing",
    ],
    commonMistakes: [
      "Se focaliser sur un seul ratio (PER) sans contexte",
      "Ignorer la qualité des revenus (cash flow vs bénéfice comptable)",
      "Ne pas comparer aux pairs du même secteur",
      "Prendre le guidance de la direction comme vérité absolue",
      "Ignorer l'analyse fondamentale pour le Forex et les matières premières",
    ],
  },
  {
    id: "guide-5",
    title: "Développer un Plan de Trading",
    step: 5,
    icon: "ClipboardList",
    description:
      "Un plan de trading écrit est votre feuille de route — sans plan, vous jouez, pas tradez.",
    detailedContent: `Un plan de trading est un document écrit qui définit toutes les règles de votre approche de trading. Sans plan, vous tradez de manière impulsive, ce qui mène presque inévitablement à la perte de capital. Le plan élimine les décisions émotionnelles et assure la cohérence.

**Structure d'un Plan de Trading Complet :**

1. **Objectifs et Profil** :
   - Capital initial et objectifs de rendement (réalistes !)
   - Temps disponible pour le trading
   - Tolérance au risque (drawdown max acceptable)
   - Style de trading : scalping, day, swing, position
   - Horizon temporel des positions

2. **Marchés et Instruments** :
   - Quels marchés trader (actions, Forex, crypto...)
   - Liste d'actifs surveillés (watchlist)
   - Critères de sélection des actifs
   - Heures de trading (sessions actives)

3. **Setup et Critères d'Entrée** :
   - Conditions de marché nécessaires (tendance, volatilité)
   - Signaux d'entrée précis (indicateurs, PA, niveaux)
   - Timeframe de référence et timeframe de confirmation
   - Check-list avant entrée (minimum 3 critères remplis)

4. **Gestion du Risque** :
   - Taille de position (formule de calcul)
   - R:R minimum acceptable (1:2, 1:3...)
   - Stop-loss : méthode de placement et type
   - Drawdown max quotidien, hebdomadaire, mensuel
   - Corrélation max entre positions

5. **Gestion des Positions** :
   - Règles de trailing stop
   - Conditions de sortie partielle (scale out)
   - Ajout à position gagnante (pyramiding) — règles
   - Heure de sortie forcée (avant close, événements)

6. **Journal de Trading** :
   - Format d'enregistrement des trades
   - Métriques à suivre (win rate, R:R moyen, profit factor)
   - Fréquence de revue (hebdomadaire, mensuelle)
   - Critères d'ajustement de la stratégie`,
    tips: [
      "Écrivez votre plan — un plan mental n'est pas un plan",
      "Commencez simple — 1 stratégie, 1 marché, 1 timeframe",
      "Incluez des règles EXPLICITES pour chaque décision",
      "Revoyez et ajustez le plan mensuellement (pas quotidiennement)",
      "Le plan doit être assez flexible pour s'adapter aux conditions changeantes",
    ],
    commonMistakes: [
      "Ne pas avoir de plan écrit",
      "Plan trop compliqué avec trop de règles contradictoires",
      "Ne pas suivre le plan sous stress émotionnel",
      "Modifier le plan après chaque perte (over-fitting)",
      "Ne pas inclure de règles de gestion du risque dans le plan",
    ],
  },
  {
    id: "guide-6",
    title: "Pratiquer avec le Paper Trading",
    step: 6,
    icon: "FileText",
    description:
      "Le paper trading (trading simulé) permet de tester votre stratégie sans risquer de capital réel.",
    detailedContent: `Le paper trading est l'étape cruciale entre l'apprentissage théorique et le trading en capital réel. Il simule les conditions de marché réelles avec de l'argent fictif, permettant de tester votre stratégie, vos règles, et votre discipline sans risque financier.

**Pourquoi le Paper Trading est essentiel :**
- Valider que votre stratégie est rentable avant de risquer de l'argent
- Tester votre plan de trading dans des conditions réelles
- Développer la muscle memory pour l'exécution des trades
- Identifier les faiblesses de votre approche
- Construire la confiance nécessaire pour le trading réel

**Comment pratiquer efficacement :**

1. **Conditions réalistes** :
   - Capital de départ identique à ce que vous investirez réellement
   - Incluez les commissions et le slippage (souvent oubliés en paper)
   - Utilisez les mêmes tailles de position que en réel
   - Tradez les mêmes heures et marchés

2. **Durée minimum** :
   - Minimum 100 trades pour avoir des statistiques significatives
   - Au moins 3 mois de pratique (pour voir différentes conditions de marché)
   - 6 mois idéal (inclut un cycle de marché complet)

3. **Métriques à suivre** :
   - Win Rate : % de trades gagnants
   - R:R moyen réalisé vs planifié
   - Profit Factor : gains totaux / pertes totales (> 1.5 = bon)
   - Maximum Drawdown
   - Expectancy par trade
   - Sharpe Ratio

4. **Limites du Paper Trading** :
   - Pas d'émotions réelles (pas de peur réelle de perdre)
   - Exécution souvent idéalisée (pas de slippage réel)
   - Liquidité surestimée (remplissage garanti en paper)
   - Le psychology gap est le plus grand défi entre paper et live

**Transition vers le réel :**
1. Commencez avec 10-25% de votre capital cible
2. Augmentez progressivement sur 3-6 mois si les résultats sont conformes
3. Si les résultats se dégradent en réel vs paper → identifiez pourquoi`,
    tips: [
      "Traitez le paper trading comme si c'était de l'argent réel",
      "Enregistrez chaque trade dans un journal détaillé",
      "Visez minimum 100 trades et 3 mois avant de passer en réel",
      "Incluez les commissions et un slippage estimé de 1-2 ticks",
      "Si vous ne pouvez pas être rentable en paper, vous ne le serez pas en réel",
    ],
    commonMistakes: [
      "Prendre des risques excessifs en paper (pas de conséquences)",
      "Passer trop vite en réel (< 1 mois de paper trading)",
      "Ignorer les commissions et le slippage en simulation",
      "Ne pas tenir de journal de paper trading",
      "Sauter l'étape paper trading par impatience",
    ],
  },
  {
    id: "guide-7",
    title: "Passer en Réel et Gérer la Psychologie",
    step: 7,
    icon: "Heart",
    description:
      "La transition vers le trading réel est le moment le plus difficile — la psychologie change tout quand l'argent est en jeu.",
    detailedContent: `Le passage au trading réel est le test ultime. Même avec une stratégie rentable en paper trading, les émotions liées au risque réel peuvent transformer un trader gagnant en perdant. Le « psychology gap » entre paper et live trading est responsable de l'échec de nombreux traders.

**Le Psychology Gap :**
En paper trading, vous êtes rationnel et discipliné. En réel, chaque pip qui va contre vous représente de l'argent qui disparaît — et votre cerveau réagit avec des émotions primitives (peur, stress) qui altèrent la prise de décision.

**Les réactions émotionnelles courantes :**
- **Figer (freeze)** : incapacité de cliquer sur le bouton d'entrée
- **Sortie prématurée** : fermer un trade gagnant trop tôt par peur de perdre le gain
- **Laisser courir les pertes** : espérer que ça revienne au lieu de couper
- **Revenge trading** : augmenter la taille après une perte pour « se refaire »
- **FOMO** : entrer précipitamment en voyant d'autres gagner

**Stratégies pour gérer la transition :**

1. **Réduction progressive du capital** :
   - Semaine 1-2 : 10% du capital cible
   - Semaine 3-4 : 25%
   - Mois 2 : 50%
   - Mois 3 : 100% si résultats conformes au paper

2. **Règles de circuit-breaker** :
   - 3 pertes consécutives → pause 30 minutes
   - Drawdown quotidien 3% → stop pour la journée
   - Drawdown hebdomadaire 6% → réduction de taille de 50%

3. **Pratiques psychologiques** :
   - Méditation quotidienne (10 minutes le matin)
   - Exercice physique régulier (réduit le cortisol)
   - Journal de trading avec notes émotionnelles
   - Limites de temps de trading (pas > 4h continues)

4. **Indicateurs de santé psychologique** :
   - Win rate réel ≈ win rate paper (si < 80% du paper → problème)
   - R:R réalisé ≈ R:R planifié
   - Aucun trade pris hors plan
   - Émotion journalière : calme vs stressé

**Le chemin vers la maîtrise :**
La maîtrise du trading prend typiquement 1-3 ans de pratique régulière. Les 6 premiers mois sont les plus critiques. Acceptez que les pertes font partie du processus — ce sont les frais de votre éducation.`,
    tips: [
      "Commencez avec la plus petite taille possible en réel",
      "Implémentez des circuit-breakers émotionnels (perte max/jour)",
      "Méditez 10 minutes avant chaque session de trading",
      "Si vous ne pouvez pas dormir à cause d'un trade, il est trop gros",
      "Acceptez que 1-3 ans sont nécessaires pour devenir compétent",
    ],
    commonMistakes: [
      "Mettre trop de capital dès le début",
      "Augmenter la taille après un gain (euphorie) ou une perte (revenge)",
      "Ne pas avoir de limites de perte quotidiennes/hebdomadaires",
      "Trader quand vous êtes stressé, fatigué, ou émotionnellement perturbé",
      "Abandonner après quelques semaines de pertes — la courbe d'apprentissage est longue",
    ],
  },
  {
    id: "guide-8",
    title: "Analyser et Optimiser sa Performance",
    step: 8,
    icon: "Settings",
    description:
      "L'amélioration continue basée sur l'analyse rigoureuse de votre journal de trading et de vos métriques de performance.",
    detailedContent: `L'analyse de performance est le processus qui sépare les traders qui progressent de ceux qui stagnent. Sans revue systématique de vos trades, vous ne pouvez pas identifier ce qui fonctionne, ce qui ne fonctionne pas, et comment vous améliorer.

**Le Journal de Trading — Structure :**
Chaque trade doit être enregistré avec :
- Date, heure, actif, direction (achat/vente)
- Prix d'entrée, stop-loss, objectif
- R:R planifié et R:R réalisé
- Résultat (gain/perte en € et en R)
- Durée du trade
- Conditions de marché (tendance, volatilité, session)
- État émotionnel avant/après le trade
- Capture d'écran du graphique à l'entrée et à la sortie
- Notes qualitatives

**Métriques essentielles à calculer :**

1. **Win Rate** : Nombre de trades gagnants / Nombre total
   - Seul, ce chiffre ne veut rien dire (cf R:R)

2. **R:R Moyen Réalisé** : Gain moyen / Perte moyenne
   - Devrait être > 1.5 pour la plupart des stratégies

3. **Expectancy** : (WR × Gain Moyen) − (LR × Perte Moyenne)
   - Doit être > 0 (positif) pour une stratégie rentable

4. **Profit Factor** : Somme des Gains / Somme des Pertes
   - > 1.0 = rentable, > 1.5 = bon, > 2.0 = excellent

5. **Sharpe Ratio** : (Rendement − Taux sans risque) / Écart-type des rendements
   - > 1 = acceptable, > 2 = excellent

6. **Maximum Drawdown** : Plus grande perte depuis un pic

7. **Recovery Factor** : Benefice Net / Maximum Drawdown
   - > 3 = bonne robustesse

**Analyse qualitative :**
- Quels types de setups fonctionnent le mieux ?
- Quelles heures/sessions sont les plus rentables ?
- Quels actifs sont les plus/moins performants ?
- Y a-t-il un pattern dans les pertes (mêmes erreurs répétées) ?
- Les émotions affectent-elles les résultats ?

**Processus d'optimisation :**
1. Identifiez la plus grosse source de pertes
2. Formulez une hypothèse d'amélioration
3. Testez en paper trading
4. Si validé, implémentz progressivement en réel
5. Mesurez l'impact sur 50+ trades
6. Itérez`,
    tips: [
      "Analysez votre journal chaque semaine — ne laissez pas s'accumuler",
      "Identifiez votre 1 plus grosse erreur et concentrez-vous dessus",
      "Comparez R:R planifié vs R:R réalisé — l'écart révèle les dérives",
      "Les screenshots des trades sont inestimables pour la revue",
      "Partagez votre journal avec un mentor ou un peer pour un regard externe",
    ],
    commonMistakes: [
      "Ne pas tenir de journal de trading",
      "Se focaliser sur le win rate seul sans le R:R",
      "Modifier la stratégie après chaque perte isolée",
      "Ne pas faire de revue hebdomadaire/mensuelle",
      "Ignorer l'analyse qualitative (émotions, conditions de marché)",
    ],
  },
];

// ---------------------------------------------------------------------------
// 5. Glossary Terms
// ---------------------------------------------------------------------------

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Action (Stock)",
    definition:
      "Titre de propriété représentant une fraction du capital d'une entreprise. L'actionnaire possède une partie de l'entreprise et a droit aux dividendes et au vote aux assemblées.",
    example: "Acheter 10 actions Apple (AAPL) à 150 $ chacune = investissement de 1 500 $",
  },
  {
    term: "Spread Bid-Ask",
    definition:
      "Différence entre le prix d'achat le plus élevé (bid) et le prix de vente le plus bas (ask) sur le carnet d'ordres. Le spread est le coût de transaction immédiat pour le trader.",
    example: "Bid = 100.00 €, Ask = 100.05 € → Spread = 0.05 € (5 cents)",
  },
  {
    term: "Moyenne Mobile (Moving Average)",
    definition:
      "Indicateur qui lisse les prix sur une période donnée en calculant leur moyenne. La Simple MMA (SMA) donne un poids égal à chaque prix, l'Exponentielle (EMA) donne plus de poids aux prix récents.",
    example: "SMA 20 = somme des 20 derniers cours de clôture / 20",
  },
  {
    term: "RSI (Relative Strength Index)",
    definition:
      "Oscillateur de momentum mesurant la vitesse et l'amplitude des mouvements de prix. Varie entre 0 et 100. Au-dessus de 70 = surachat, en dessous de 30 = survente.",
    example: "RSI = 85 → le marché est en surachat, un retournement baissier est possible",
  },
  {
    term: "MACD (Moving Average Convergence Divergence)",
    definition:
      "Indicateur de tendance et de momentum composé de deux lignes : la ligne MACD (EMA 12 − EMA 26) et la ligne signal (EMA 9 de la ligne MACD). Les croisements génèrent des signaux d'achat/vente.",
    example: "Ligne MACD croise la ligne signal vers le haut = signal d'achat",
  },
  {
    term: "Bollinger Bands",
    definition:
      "Indicateur de volatilité composé d'une moyenne mobile (généralement SMA 20) entourée de deux bandes à ±2 écarts-types. Quand les bandes se resserrent (squeeze), une explosion de volatilité est attendue.",
    example: "Prix touche la bande inférieure → possible zone d'achat (mean reversion)",
  },
  {
    term: "ATR (Average True Range)",
    definition:
      "Mesure de la volatilité moyenne d'un actif sur une période donnée. Le True Range prend en compte les gaps d'ouverture. L'ATR est utilisé pour le dimensionnement des positions et le placement des stop-loss.",
    example: "ATR(14) = 2.50 € → le prix bouge en moyenne de 2.50 € par jour",
  },
  {
    term: "Volume",
    definition:
      "Nombre d'unités (actions, contrats, lots) échangées pendant une période. Le volume confirme la validité d'un mouvement de prix. Hausse de prix + hausse de volume = mouvement valide.",
    example: "Breakout sur un volume 3× supérieur à la moyenne = forte probabilité de continuation",
  },
  {
    term: "Support",
    definition:
      "Niveau de prix où les forces d'achat sont suffisamment fortes pour stopper ou inverser un mouvement baissier. Le support agit comme un « plancher » pour le prix.",
    example: "Le prix a rebondi 3 fois sur 100 € → 100 € est un support majeur",
  },
  {
    term: "Résistance",
    definition:
      "Niveau de prix où les forces de vente sont suffisamment fortes pour stopper ou inverser un mouvement haussier. La résistance agit comme un « plafond » pour le prix.",
    example: "Le prix a été rejeté 4 fois sous 150 € → 150 € est une résistance majeure",
  },
  {
    term: "Lever (Levier)",
    definition:
      "Ratio qui multiplie l'exposition au marché par rapport au capital déposé. Un levier de 10:1 signifie que pour 1 000 € de capital, vous contrôlez 10 000 € de position. Il amplifie les gains ET les pertes.",
    example: "Levier 10:1, mouvement de 2% → gain ou perte de 20% sur le capital",
  },
  {
    term: "Swap (Frais Overnight)",
    definition:
      "Frais financiers facturés ou crédités pour le maintien d'une position d'un jour sur l'autre. Basé sur la différence de taux d'intérêt entre les deux devises (Forex) ou le coût d'emprunt (CFD).",
    example: "Position longue EUR/USD : crédit si taux BCE > taux Fed, débit sinon",
  },
  {
    term: "Slippage",
    definition:
      "Différence entre le prix attendu lors du passage de l'ordre et le prix réel d'exécution. Le slippage est positif (meilleur prix) ou négatif (pire prix). Il augmente en période de volatilité.",
    example: "Ordre d'achat à 100 €, exécuté à 100.10 € → slippage de 0.10 €",
  },
  {
    term: "Drawdown",
    definition:
      "Baisse d'un pic de capital à un creux, exprimée en pourcentage. Mesure le risque réel subi par le trader. Le Maximum Drawdown est la plus grande perte depuis un pic observée sur la période.",
    example: "Capital passe de 10 000 € à 7 500 € → Drawdown de 25%",
  },
  {
    term: "Sharpe Ratio",
    definition:
      "Ratio qui mesure le rendement ajusté au risque. Calculé en divisant le rendement excédentaire (au-dessus du taux sans risque) par l'écart-type des rendements. Plus le Sharpe est élevé, meilleur est le rendement ajusté au risque.",
    example: "Rendement 15%, taux sans risque 3%, écart-type 10% → Sharpe = (15-3)/10 = 1.2",
  },
  {
    term: "Dividende",
    definition:
      "Distribution d'une partie des bénéfices d'une entreprise à ses actionnaires. Généralement versé trimestriellement. Le rendement du dividende (dividende/prix) est un critère important pour les investisseurs de rendement.",
    example: "Action à 100 €, dividende annuel 3 € → rendement de 3%",
  },
  {
    term: "PER (Price/Earnings Ratio)",
    definition:
      "Ratio de valorisation calculé en divisant le prix de l'action par le bénéfice par action (BPA/EPS). Un PER élevé indique des attentes de croissance élevées, un PER bas peut indiquer une sous-évaluation.",
    example: "Prix 100 €, BPA 5 € → PER = 20 (l'investisseur paie 20× les bénéfices)",
  },
  {
    term: "Order Book (Carnet d'Ordres)",
    definition:
      "Liste en temps réel de tous les ordres d'achat et de vente en attente pour un actif, classés par prix. Le Level 2 montre les ordres au-delà du meilleur prix. Indique la liquidité et la pression acheteur/vendeuse.",
    example: "Ordres d'achat : 100€×500, 99.95€×1000 | Ordres de vente : 100.05€×300, 100.10€×800",
  },
  {
    term: "Futures (Contrat à Terme)",
    definition:
      "Contrat standardisé pour acheter ou vendre un actif à un prix prédéterminé à une date future spécifique. Utilisés pour la spéculation et le hedging. Négociés sur les bourses de dérivés (CME, Eurex).",
    example: "Contrat future S&P 500 : engagement d'acheter l'indice à 4 500 dans 3 mois",
  },
  {
    term: "Options (Call/Put)",
    definition:
      "Contrat donnant le droit (mais non l'obligation) d'acheter (call) ou de vendre (put) un actif à un prix prédéterminé (strike) avant une date d'expiration. L'acheteur paie une prime (premium) pour ce droit.",
    example: "Call AAPL strike 150 exp 30j : droit d'acheter Apple à 150 $ avant 30 jours",
  },
  {
    term: "CFD (Contract for Difference)",
    definition:
      "Produit dérivé qui permet de spéculer sur la variation de prix d'un actif sans le posséder. Le trader reçoit la différence entre le prix d'entrée et de sortie. Permet le levier et la vente à découvert.",
    example: "CFD sur AAPL : achat à 150, vente à 155 → gain de 5 $ par action (×levier)",
  },
  {
    term: "Candlestick (Chandelier Japonais)",
    definition:
      "Type de graphique où chaque période est représentée par un corps (ouverture-clôture) et des mèches (haut-bas). La couleur indique le sens : vert/blanc = haussier, rouge/noir = baissier.",
    example: "Marteau : petit corps en haut, longue mèche inférieure → signal de retournement haussier",
  },
  {
    term: "Gap",
    definition:
      "Zone vide sur le graphique où aucun échange n'a eu lieu, généralement entre la clôture d'un jour et l'ouverture du suivant. Les gaps peuvent être de breakout, de continuation, ou d'épuisement.",
    example: "Clôture à 100 €, ouverture le lendemain à 105 € → gap haussier de 5 €",
  },
  {
    term: "Liquidity (Liquidité)",
    definition:
      "Facilité avec laquelle un actif peut être acheté ou vendu sans affecter significativement son prix. Un marché liquide a des spreads serrés et des volumes élevés. La liquidité est primordiale pour le trading.",
    example: "EUR/USD : marché très liquide (spread < 1 pip). Penny stock : marché illiquide (spread large)",
  },
  {
    term: "Margin (Marge)",
    definition:
      "Capital déposé auprès du courtier comme garantie pour ouvrir des positions avec levier. La marge initiale est le montant requis pour ouvrir la position. La marge de maintenance est le minimum requis pour la maintenir.",
    example: "Position de 10 000 € avec levier 10:1 → marge requise = 1 000 €",
  },
  {
    term: "Margin Call",
    definition:
      "Demande du courtier de déposer des fonds supplémentaires quand la marge tombe en dessous du niveau de maintenance. Si le trader ne répond pas, les positions sont liquidées automatiquement.",
    example: "Marge tombe à 500 € alors que le minimum est 750 € → margin call émis",
  },
  {
    term: "Hedge (Couverture)",
    definition:
      "Position ou stratégie prise pour réduire le risque d'une position existante. Le hedging sacrifie un potentiel de gain pour limiter le risque de perte. Les options et les futures sont couramment utilisés pour le hedging.",
    example: "Achat actions + achat put option = hedge contre une chute du prix",
  },
  {
    term: "Volatilité",
    definition:
      "Mesure de l'amplitude des variations de prix d'un actif. Une volatilité élevée signifie de grands mouvements de prix (risque et opportunité accrus). Mesurée par l'écart-type des rendements ou le VIX pour le marché global.",
    example: "VIX > 30 = marché très volatil (peur élevée). VIX < 15 = marché calme",
  },
  {
    term: "Ticker",
    definition:
      "Symbole alphabétique unique qui identifie un actif sur une bourse. Aussi appelé symbole boursier ou code de cotation. Chaque entreprise cotée a un ticker unique.",
    example: "AAPL = Apple, MSFT = Microsoft, BTC = Bitcoin",
  },
  {
    term: "IPO (Introduction en Bourse)",
    definition:
      "Première offre publique d'actions d'une entreprise privée sur une bourse. L'IPO permet à l'entreprise de lever du capital auprès du public et aux fondateurs/investisseurs de réaliser leurs investissements.",
    example: "Airbnb IPO en décembre 2020 à 68 $, premier jour de cotation à 146 $",
  },
  {
    term: "Market Cap (Capitalisation Boursière)",
    definition:
      "Valeur totale de marché d'une entreprise, calculée en multipliant le prix de l'action par le nombre total d'actions en circulation. Classification : micro-cap (< 300M), small-cap (< 2M), mid-cap (< 10M), large-cap (< 100M), mega-cap (> 100M).",
    example: "100M actions × 150 $ = Capitalisation de 15 milliards $ (large-cap)",
  },
  {
    term: "Pattern (Figure Chartiste)",
    definition:
      "Configuration reconnaissable sur un graphique de prix qui, selon l'analyse technique, prédit un mouvement futur. Les patterns peuvent être de retournement (double top) ou de continuation (triangle).",
    example: "Tête et épaules : pattern de retournement baissier avec objectif = distance tête-cola",
  },
  {
    term: "Backtesting",
    definition:
      "Processus de test d'une stratégie de trading sur des données historiques pour évaluer sa performance passée. Essentiel avant le déploiement en réel. Attention au surapprentissage (curve fitting).",
    example: "Tester une stratégie MMA crossover sur 10 ans de données historiques S&P 500",
  },
  {
    term: "Alpha",
    definition:
      "Mesure de la surperformance d'un investissement par rapport à un benchmark de marché. Un alpha positif indique que la stratégie génère un rendement supérieur à celui attendu pour son niveau de risque (beta).",
    example: "Rendement portefeuille 18%, rendement benchmark 12% → Alpha = +6%",
  },
  {
    term: "Beta",
    definition:
      "Mesure de la sensibilité d'un actif aux mouvements du marché global. Beta = 1 : l'actif bouge comme le marché. Beta > 1 : amplifie les mouvements. Beta < 1 : les atténue. Beta < 0 : corrélation inverse.",
    example: "Beta de 1.5 : si le marché monte 10%, l'actif monte ~15%",
  },
  {
    term: "Yield (Rendement)",
    definition:
      "Revenu généré par un investissement exprimé en pourcentage du prix. Pour les actions, c'est le rendement du dividende. Pour les obligations, c'est le rendement à l'échéance (YTM).",
    example: "Obligation à 1 000 € avec coupon 50 € → Yield = 5%",
  },
  {
    term: "Whipsaw",
    definition:
      "Situation où un indicateur génère un signal suivi rapidement d'un signal inverse, résultant en des pertes successives. Fréquent dans les marchés latéraux avec les stratégies de suivi de tendance.",
    example: "MMA 20 croise MMA 50 à la hausse, puis croise à la baisse 2 jours plus tard = whipsaw",
  },
];

// ---------------------------------------------------------------------------
// Convenience re-exports (category arrays, lookup helpers)
// ---------------------------------------------------------------------------

/** Get a strategy by id */
export const getStrategyById = (id: string): TradingStrategy | undefined =>
  tradingStrategies.find((s) => s.id === id);

/** Get an asset by id */
export const getAssetById = (id: string): StockAsset | undefined =>
  stockAssets.find((a) => a.id === id);

/** Get a risk topic by id */
export const getRiskTopicById = (id: string): RiskManagementTopic | undefined =>
  riskManagementTopics.find((r) => r.id === id);

/** Get a guide step by id */
export const getGuideStepById = (id: string): HowToTradeStep | undefined =>
  howToTradeGuide.find((g) => g.id === id);

/** Get glossary term by term name (case-insensitive) */
export const getGlossaryTerm = (term: string): GlossaryTerm | undefined =>
  glossaryTerms.find((g) => g.term.toLowerCase() === term.toLowerCase());
