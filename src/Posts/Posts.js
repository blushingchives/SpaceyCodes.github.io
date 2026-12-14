import galleryGhostContent from "./GalleryGhost";

var Posts = [
  {
    title: "NotifyU",
    pin: true,
    id: "1",
    type: "Personal",
    date: "----------",
    by: "Wen Kang",
    stack:
      "TypeScript | PostgreSQL | Docker | Ansible | Linux | HAProxy | Nginx | Bash | Hetzner | Cloudflare | Supabase | CosmWasm",
    img: "notifyu.png",
    linkName: ["Telegram Bot"],
    linkUrl: ["t.me/Notify_UBot"],
    content: [
      {
        type: "image",
        cont: `notifyu.png`,
      },
      {
        type: "subtitle",
        cont: `Summary`,
      },
      {
        type: "text",
        cont: `
        NotifyU is a real-time notification system for on-chain events on the Rujira blockchain (a Thorchain app-layer). 
        Previously known as SeaShanty on the Kujira blockchain, it was rebranded to NotifyU after the chain restructured into Rujira in early 2025.
        `,
      },
      {
        type: "text",
        cont: `
        The system is built using TypeScript (JavaScript) and PostgreSQL, and supports both Telegram and Discord notification channels.
        The entire stack, including the main notification system and the RPC node, is deployed via Docker on Ubuntu machines hosted on Hetzner.
        `,
      },
      {
        type: "subtitle",
        cont: `On-chain Notification System`,
      },
      {
        type: "image",
        cont: `notifyutrackers.png`,
      },
      {
        type: "text",
        cont: `
        The notification system is divided into 3 major components: the trackers, the Telegram bot, and the Discord bot. The Telegram and Discord bots are fairly self-explanatory, while the trackers will be described in more detail below.
        `,
      },
      {
        type: "text",
        cont: `
        Trackers are bots that generate alerts. They monitor blockchain events via polling or WebSockets, and send notifications to the user when an event occurs. 
        The decision to use polling or WebSockets depends on several factors, such as event complexity, Remote Procedure Call (RPC) node load, and time-to-alert (TTA) required.
        `,
      },
      {
        type: "text",
        cont: `
        For example, the Order Limit Alert bot monitors Rujira Trade's orderbook exchange and notifies users whenever their limit orders are filled.
        Through testing, it was discovered that polling caused excessive network overhead because the bot was polling slower markets that do not move frequently. This inefficiency worsened as the number of users and markets monitored grew.
        To address this, WebSockets are used, allowing the bot to focus only on active markets.
        `,
      },
      {
        type: "subtitle",
        cont: `Robust Load-balanced Infrastructure`,
      },
      {
        type: "image",
        cont: `notifyunodes.png`,
      },
      {
        type: "text",
        cont: `
        Initially, NotifyU relied on free public RPC nodes, which often lacked sufficient throughput to handle the demanded.
        Therefore, NotifyU's RPC nodes are self-hosted, enabling the infrastructure to scale alongside the project.
        `,
      },
      {
        type: "text",
        cont: `
        To meet throughput demands, multiple RPC nodes are deployed with HAProxy load-balancing traffic in a round robin fashion. Nginx is also deployed to proxy traffic from NotifyU's trackers to the load balancer.
        The deployment on Hetzner's dedicated server is managed with Docker, and Docker Compose is used to define multiple service profiles (such as the main node profile and the snapshot downloader profile).
        `,
      },
    ],
  },
  {
    title: "Chainflip Cryptocurrency Market Maker",
    pin: false,
    id: "15",
    type: "Personal",
    date: "02/2025",
    by: "Wen Kang",
    stack:
      "TypeScript | Docker | Linux | Bash | Hetzner | Cloudflare | Hyperliquid | Chainflip",
    img: "cryptomarketmaker.png",
    linkName: ["Chainflip", "Hyperliquid"],
    linkUrl: ["https://chainflip.io/", "https://hyperfoundation.org/"],
    content: [
      {
        type: "subtitle",
        cont: `Summary`,
      },
      {
        type: "text",
        cont: `This market-making bot is built on Chainflip, a cross-chain swap platform that enables users to exchange assets between different blockchains such as Bitcoin, Ethereum, and Solana.
        On Chainflip, market makers can provide liquidity through range orders or limit orders. Range orders are automatic and do not need active management by the market maker, whereas limit orders provide liquidity at a specific price and require active monitoring and management.
        `,
      },
      {
        type: "text",
        cont: `
        This bot focuses on limit orders and supports 3 market-making strategies: Stable Price, Dynamic Price and Delta Neutral. The bot is implemented using TypeScript(JavaScript), while the Remote Procedure Call (RPC) node is containerised and deployed using Docker to a Linux server.`,
      },
      {
        type: "subtitle",
        cont: `Stable Price Strategy`,
      },
      {
        type: "image",
        cont: `stablestrategy.png`,
      },
      {
        type: "text",
        cont: `
        The Stable Price strategy places orders around a fixed target price (not requiring a price feed), making it ideal for asset pairs that trade near a 1:1 ratio, such as stablecoins like USDT.eth-USDC.eth, or wrapped assets like USDC.eth-USDC.arb. 
        To remain profitable, a spread is set around the fixed price to capture fees and mitigate minor price fluctuations.
        `,
      },
      {
        type: "subtitle",
        cont: `Dynamic Price Strategy`,
      },
      {
        type: "image",
        cont: `dynamicstrategy.png`,
      },
      {
        type: "text",
        cont: `
        The Dynamic Price strategy places orders around a moving target price derived from a live price feed, which in this case is the mid-price from Hyperliquid's perpetual platform. 
        This approach is ideal for asset pairs that do not trade at parity, such as BTC-USDC and ETH-USDC. 
        `,
      },
      {
        type: "image",
        cont: `hyperliquidvolume.png`,
      },
      {
        type: "text",
        cont: `
A unique trait of placing limit orders on Chainflip is that liquidity providers can only act as market makers, not takers. That means that even if buy orders are placed above the prices of sell orders, they will not be automatically filled and can only filled by cross-chain swappers (market takers).
        `,
      },
      {
        type: "text",
        cont: `
        Because of this, anchoring the target price to Chainflip's mid-price is risky. Malicious actors could place orders at unrealistic prices (and withdrawing immediately to avoid them being filled), causing the strategy to misprice its own orders and trades being executed far above or below the real market price, leading to extreme loses.
        On the other hand, because Hyperliquid limit orders can act as both market makers and takers and has billions in daily volume, it is significantly more difficult for bad actors to manipulate the mid price. As a result, HyperLiqiud is used as the price feed for this strategy.        
        `,
      },
      {
        type: "subtitle",
        cont: `Delta Neutral Strategy`,
      },
      {
        type: "image",
        cont: `hedgestrategy.png`,
      },
      {
        type: "text",
        cont: `
The Delta Neutral strategy builds on top of the Dynamic Price approach by hedging its Chainflip positions on an external perpetual platform, which in this case is Hyperliquid. Whenever a volatile asset such as BTC or ETH is bought on Chainflip, the strategy simultanteously opens an equivalant short position on Hyperliquid, effectively reducing the price exposure to near 0.
While the strategy aims to remain as close to delta neutral as possible, it is still exposed to slippage between the Chainflip fill price and the Hyperliquid hedge price, as well as to Hyperliquid funding rates fluctuations.
        `,
      },
      {
        type: "subtitle",
        cont: `Limitations of Current System`,
      },
      {
        type: "image",
        cont: `hyperliquidperpsfees.png`,
      },
      {
        type: "text",
        cont: `
        One limitation of the strategy is the capital efficiency. While Chainflip does not charge maker fees, Hyperliquid's perpetual fees are high enough to make it difficult to maintain a competitive spread on Chainflip. As many professional market makers on Chainflip have access to hundreds of thousands in liquidity, they often quality for volume-based discounts, enabling them to offer tigher spreads.
        For example, on Hyperliquid, a 14-day weighted volume above $25 million reduces the taker fees by half, from 0.015% to 0.008%.
        `,
      },
      {
        type: "image",
        cont: `chainfliplosingorders.png`,
      },
      {
        type: "text",
        cont: `
        Another limitation is the simplicity of the strategies. Professional market makers often employ more complex, multi-platform approaches that smaller strategies cannot match. 
        Some market makers can even afford to place intentionally lossing orders (as shown in image above) in order to rebalance their portfolios, all while maintaining an overall profitability for their strategy. This makes it nearly impossible for simpler strategies to compete for trading volume.
        `,
      },
    ],
  },
  {
    title: "GalleryGhost",
    pin: false,
    id: "galleryghost",
    type: "Hackathon",
    date: "12/2026",
    by: "Wen Kang",
    stack: "Snap Specs | Lens Studio | Node.js",
    img: "galleryghost.png",
    linkName: ["YouTube Demo", "Devpost", "GitHub"],
    linkUrl: [
      "https://www.youtube.com/watch?v=wkmPTwnx7ck",
      "https://devpost.com/software/galleryghost",
      "https://github.com/blushingchives/galleryghost",
    ],
    content: [
      {
        type: "gallery",
        cont: [
          {
            type: "image",
            cont: "galleryghost-banner.png",
            alt: "GalleryGhost, your personal AR museum guide",
          },
          {
            type: "youtube",
            cont: "https://www.youtube.com/watch?v=wkmPTwnx7ck",
            alt: "GalleryGhost demo",
          },
        ],
      },
      ...galleryGhostContent,
    ],
  },
  {
    title: "NUS FindMyWay",
    pin: false,
    id: "findmyway",
    type: "Personal",
    date: "09/2026",
    by: "Wen Kang",
    stack:
      "TypeScript | React Native | Expo | Cloudflare Workers | OpenStreetMap",
    img: "findmyway-logo.png",
    linkName: [],
    linkUrl: [],
    content: [
      {
        type: "subtitle",
        cont: `Summary`,
      },
      {
        type: "text",
        cont: `FindMyWay is an unofficial campus companion for NUS students to discover nearby study rooms, compare walking and shuttle journeys, and organise weekly destinations through NUSMods timetable import. The app brings these decisions together on an interactive campus map: where can I study, how do I get there, and where do I need to be next? It is under development and is not affiliated with NUS.`,
      },
      {
        type: "subtitle",
        cont: `Study Spots: Finding Somewhere to Study`,
      },
      {
        type: "text",
        cont: `A break between classes is more useful when students can find a nearby room and know how long it is expected to remain free. Study Spots shows teaching rooms with no class scheduled at the current time, both on the map and in a list. Labels such as "Free until 14:00" help students judge whether a room suits a quick revision session or a longer study break. Selecting a room opens its place details, with access to directions.`,
      },
      {
        type: "text",
        cont: `The backend checks venue schedules against Singapore local time, the day of the week, and teaching-week information. It excludes rooms with an ongoing scheduled class, finds the next lesson, and filters candidates within a geographic radius before sorting them by straight-line distance. This is schedule-based availability: it cannot detect other occupants, unscheduled activities, or access restrictions, and the app explains that availability is not guaranteed.`,
      },
      {
        type: "subtitle",
        cont: `Directions: Comparing the Whole Journey`,
      },
      {
        type: "text",
        cont: `Getting across campus involves more than choosing a bus service. Directions compares up to five walking and shuttle itineraries, showing estimated durations and whether a journey is walking-only, direct, or requires transfers. Students can inspect the selected path on the map and expand each bus leg to see intermediate stops, with clear boarding and alighting labels alongside walking distances and times.`,
      },
      {
        type: "text",
        cont: `The planner combines Dijkstra search across walking, boarding, riding, alighting, and transfer connections with A* routing on an OpenStreetMap-derived pedestrian graph. Walking connections to bus stops use routed distances where possible, because a nearby stop may still require a longer walk around buildings. Weighted path costs favour sheltered paths and selected campus corridors while penalising stairs; reported distances remain actual metres. Supplementary map data fills in missing pedestrian links.`,
      },
      {
        type: "text",
        cont: `Journey times are estimates based on modelled walking and bus speeds, stop dwell time, and a fixed boarding wait. The planner does not optimise against live bus arrivals, and walking paths can fall back to a straight line where graph routing is unavailable. The feature provides map-based itinerary guidance rather than voice-guided navigation or guaranteed step-free routes.`,
      },
      {
        type: "subtitle",
        cont: `Saved Routes: Keeping the Week Organised`,
      },
      {
        type: "text",
        cont: `Students repeatedly travel to the same class venues, so Saved Routes turns those destinations into a weekly list. A venue or bus stop can be saved with a weekday and intended arrival time. Entries are ordered by time, with a current-time marker and dimmed past entries in today's view. Tapping an entry opens the destination on the map, ready to request directions.`,
      },
      {
        type: "text",
        cont: `NUSMods timetable import makes it easier to populate the list. Students paste a shared timetable link and review a preview before saving. The app parses selected modules and lesson groups, matches them against its available venue schedule data, and creates destinations with class times, lesson details, and teaching-week metadata. The preview flags unmatched selections, and duplicate entries are filtered when saving. AsyncStorage keeps saved destinations on the device between sessions.`,
      },
      {
        type: "text",
        cont: `Saved Routes stores scheduled destinations, not fixed itineraries. Arrival times organise the list without automatically scheduling journeys, and timetable import is a one-time match against available data rather than continuous account synchronisation. Teaching-week information is displayed, but the weekly list does not filter entries by the current teaching week.`,
      },
      {
        type: "subtitle",
        cont: `Connecting the Features`,
      },
      {
        type: "text",
        cont: `A student could import their timetable, open a saved class venue, look for a nearby Study Spot during a break, and compare ways to reach it through Directions. Each step returns to the same place-and-map experience, connecting timetable planning with the practical decisions students make while moving around campus.`,
      },
      {
        type: "subtitle",
        cont: `Architecture`,
      },
      {
        type: "text",
        cont: `The mobile app uses React Native, Expo Router, and TypeScript, with one persistent MapLibre map beneath its tabs and bottom sheets. A Cloudflare Worker API handles place search, route planning, and Study Spots. A shared core package contains routing algorithms, geographic utilities, types, and campus datasets, keeping the route computation separate from the mobile interface.`,
      },
      {
        type: "text",
        cont: `The repository uses npm workspaces for the mobile app, a Next.js web app, shared core package, and API service. Downloaded, versioned datasets support mobile map rendering and timetable matching, while route computation is delegated to the API. Local data and saved destinations persist on the device, but the app is not fully available offline.`,
      },
    ],
  },
  {
    title: "Predictive Rate-limiting Orchestrator",
    pin: false,
    id: "predictive-rate-limiting-orchestrator",
    type: "Hackathon",
    date: "08/2026",
    by: "Wen Kang and Dong En",
    stack: "TypeScript | Docker | Codex-CLI | BytePlus",
    img: "TikTokTechJam2026.png",
    linkName: ["YouTube Demo", "Devpost", "GitHub"],
    linkUrl: [
      "https://youtu.be/4nHOAAOxVVo",
      "https://devpost.com/software/predictive-rate-limiting-orchastrator",
      "https://github.com/blushingchives/CodeJam",
    ],
    content: [
      {
        type: "gallery",
        cont: [
          {
            type: "youtube",
            cont: "https://youtu.be/4nHOAAOxVVo",
            alt: "TikTok TechJam 2026 demo",
          },
        ],
      },
      {
        type: "subtitle",
        cont: `Summary`,
      },
      {
        type: "text",
        cont: `A token budget governance layer that re-forecasts an agent workflow's token cost after every task and stops for human approval before the run is projected to overspend. Built for TikTok TechJam 2026's Agent Launchpad problem statement.`,
      },
      {
        type: "subtitle",
        cont: `Problem Statement`,
      },
      {
        type: "text",
        cont: `Typical agentic platforms such as Codex and Claude Code provide basic token rate-limiting solutions like Request-Per-Minute (RPM) or Token-Per-Minute (TPM), which while may be sufficient in limiting excessive usage and cost, only restrict usage after the damage has been done.`,
      },
      {
        type: "text",
        cont: `So, if an agent run is on track to consume five times its budget, typical rate-limiting system will only trigger when actual tokens are spent.`,
      },
      {
        type: "text",
        cont: `Even if agents were asked to estimate its token usage before executing its plan, these estimate would be wildly inaccurate. A study of token consumption in agentic coding tasks found that frontier models predict their own token usage only weakly (Pearson correlations up to about 0.39) and systematically underestimate the real cost.`,
      },
      {
        type: "text",
        cont: `Therefore, simply asking the agent to estimate its own token usage is unrepresentitive of the actual work that needs to be done.`,
      },
      {
        type: "subtitle",
        cont: `Proposed Solution`,
      },
      {
        type: "text",
        cont: `Our proposed solution is a predictive rate-limiting orchestrator middleware that ingests planned tasks with work estimates (similar to a planner-orchestrator system), and re-forecasts the projected workflow's total token usage after every task. If the projected token usage is above the token budget, the workflow will pause and require user confirmation before continuing.`,
      },
      {
        type: "text",
        cont: `Unlike asking the planning agent to predict an absolute token cost, planning agents in this system are required to state, in relative terms, how much of the total effort each sub-task should represent. This allows for more flexibility and allows token usage to fluctuate above or below forecasts as long as it stays within the budget.`,
      },
      {
        type: "text",
        cont: `Therefore, this system effectively projects and rate-limits agent executions based on current token usage. Ensuring that usage constraints are enforced before any real damage is done.`,
      },
      {
        type: "image",
        cont: `predictive-orchestrator-architecture.png`,
        alt: "Predictive rate-limiting architecture",
      },
      {
        type: "subtitle",
        cont: `Example Use Case`,
      },
      {
        type: "text",
        cont: `An operator asks an agent to add a health endpoint to a service with a budget of 12,000 tokens. The plan has four tasks: inspect the workspace (weight 1), implement the endpoint (weight 4), add and run a test (weight 3), and report the result (weight 2). The total weight is 10.`,
      },
      {
        type: "text",
        cont: `The first task consumes 4,200 tokens. With 9 units of work remaining, the forecast becomes 4,200 + (4,200 × 9) = 42,000 tokens. Because this exceeds the 12,000-token budget, the orchestrator sets the workflow to PAUSED_BUDGET_APPROVAL before dispatching task 2. The operator can make an informed decision before more tokens are spent.`,
      },
      {
        type: "subtitle",
        cont: `Limitations`,
      },
      {
        type: "text",
        cont: `The hackathon prototype focuses on forecasting, task dispatch, and budget enforcement. The planner has a single planning turn without interactive clarification, and improving the accuracy of its relative work estimates remains a separate problem. The current implementation supports a single-agent sequential workflow; extending the approach to multiple agents is future work.`,
      },
      {
        type: "subtitle",
        cont: `Learning Points`,
      },
      {
        type: "text",
        cont: `We started by reflecting on the pain points we encountered while using coding agents for school and work. After exploring several ideas, we focused on predictive rate-limiting and studied how it could fit into existing planner-orchestrator systems. Keeping the hackathon scope focused on the middleware helped us build the core functionality within the available time and learn more about AI workflow architecture.`,
      },
    ],
  },
  {
    title: "Telegram Trading Bot",
    pin: false,
    id: "51321",
    type: "Personal",
    date: "09/2023",
    by: "Wen Kang",
    stack: "TypeScript",
    img: "bardbot.png",
    linkName: ["GitHub"],
    linkUrl: ["https://github.com/blushingchives/bard"],
    content: [
      {
        type: "image",
        cont: `bardbotmessage.png`,
      },
      {
        type: "subtitle",
        cont: `Summary`,
      },
      {
        type: "text",
        cont: `
        This Telegram Trading Bot is built on the Kujira blockchain and allows users to trade on FIN (the blockchain's order-book exchange) and ORCA (the blochchain's democratised liquidation platform) directly through Telegram.
        It eliminates the need to trade from a desktop and provides convenient access to the user's trading account via Telegram.
        `,
      },
      {
        type: "text",
        cont: `
        Although much of the bot is already functional and at MVP standard, it has not been made public because the key management system is still incomplete.
        Currently, wallet keys are stored in plain text in the database, which pose a serious secruity risk as any data leak could potentially result in wallets being drained of their assets.
        `,
      },
    ],
  },
  {
    title: "Automated Liquidation Bot",
    pin: false,
    id: "1321",
    type: "Personal",
    date: "11/2023",
    by: "Wen Kang",
    stack: "TypeScript",
    img: "liquidationbot.png",
    linkName: ["GitHub"],
    linkUrl: ["https://github.com/blushingchives/orcabot"],
    content: [
      {
        type: "image",
        cont: `kujiraorca.png`,
      },
      {
        type: "subtitle",
        cont: `What is ORCA?`,
      },
      {
        type: "text",
        cont: `
        Kujira ORCA is a liquidation platform built on the Kujira Blockchain that democratises the liquidation. 
        Traditionally, liquidations are handled privately behind the scenes, but ORCA allows regular user to participate by bidding for liquidations.
        Users can place bids based on their preferred discount rates and ORCA will fill liquidation bids starting from the lowest discount upwards.
        If the liquidation amount is less than the total bids at a given discount rate, the amount is split proportionally. For example, if User A's contributes to 1/3 of the bid value at that rate, User A will recieve 1/3 of the liquidated assets.
        `,
      },
      {
        type: "text",
        cont: `
        To prevent bots from gaming the system and to give regular users a fair chance of being filled, ORCA enforces a mandatory 10 minutes cooldown before a liquidation bid becomes active.
        This prevents bots from rapidly withdrawing and placing bid to frontrun users.
        `,
      },
      {
        type: "subtitle",
        cont: `Algorithm`,
      },
      {
        type: "text",
        cont: `
        The algorithm for placing liquidation bids consists of 4 parts: Market Selection, Discount Selection, Bid Amount, Asset Resale.
        `,
      },
      {
        type: "text",
        cont: `
        Market Selection:
        The bot iterates through all leverage market, looking for positions that are close to liquidation (eg. within a 3% price move). 
        It then checks whether the estimated profit margin (fees + slippage + liquidation rate) exceeds the mandatory profit margin, ensuring each bid remains profitable.
        The bot ranks each market by profitability, allowing it to bid on multiple markets as long as sufficient capital is available.
        `,
      },
      {
        type: "text",
        cont: `
        Discount Selection:
        The bot determines which discount rate to place liquidation bids at. It prioritises bids that are likely to be fully filled, avoiding partially filled ones.
        First, the bot calculates the total close-to-liquidatable assets on the market (y) and compares this with the sum of bids at each discount rate (xₙ, where n is the discount rate).
        If xₙ > y, the bot bids at discount rate n-1, undercutting the lowest active rate and ensuring its bids are filled first.
        if xₙ < y, the bot bids at the highest discount rate that still guarantees a full fill. 
        This approach maximises profit while ensuring bids are regularly filled.
        `,
      },
      {
        type: "text",
        cont: `
        Bid Amount:
        The bot determines the bid size by evaluating the total value of all close-to-liquidatable positions. 
        It starts with the most profitable market and gradually allocates capital to subsequent markets if funds remain.
        `,
      },
      {
        type: "text",
        cont: `
        Asset Resale part:
        To lock in profits, the bot immediately resells liquidated assets once a bid is filled
        Although placing limit orders could reduce fees and potentially yield higher returns if the asset rebounds, the bot opts for a market sell to secure profits instantly.
        `,
      },
    ],
  },
  {
    title: "NPortal (Final Year Project)",
    pin: true,
    id: "3",
    type: "School",
    date: "03/2023",
    by: "Wen Kang, Dong En, Balqis, Zane",
    stack:
      "React | TypeScript | Java | PostgreSQL | OctaPlanner (a Java framework) | Docker | Linux | Bash | Microservice",
    img: "nportal.png",
    linkName: ["What is OctaPlanner?"],
    linkUrl: ["https://www.optaplanner.org/"],
    content: [
      {
        type: "subtitle",
        cont: `Problem Statement`,
      },
      {
        type: "text",
        cont: `
        The current timetable planning process in Ngee Ann Polytechnic is an incredibly time-consuming task requiring several lecturers to manually plan and account for every single constraint.
        The current system involves working on multiple Excel sheets that do not support concurrent editing or versioning, so lecturers need to make a new copy of the Excel sheet every time they made edits and upload them onto a shared network drive.
        Furthermore, due to the lack of proper documentation and the complex nature of the timetabling process, it requires planning staff to have prior experience with the Excel sheets and makes onboarding new planning staff difficult.
        Therefore with everything combined, the current timetabling process is very inefficient, difficult and time-consuming. 
        `,
      },
      {
        type: "subtitle",
        cont: `Two Part Solution`,
      },
      {
        type: "text",
        cont: `
        NPortal is a comprehensive web-platform designed to revolutionize the teaching allocation 
        process at Ngee Ann Polytechnic. The application mimics an Excel sheet, but builds on it by providing multi-user editing, edit history, filters, and much 
more. The application helps to centralise, digitalise, and streamline current workflow which significantly reduces 
the time spent on teaching allocation. As a pilot project, 
NPortal is poised to help the timetabling team operate more efficiently and effectively, 
saving valuable time and resources in the process. 
 `,
      },
      {
        type: "text",
        cont: `
The other part of NPortal is its focus on fully automating the timetabling process. 
Through research and analysis of the planning processes, it was identified that timetable planning is an NP-hard problem. So the team decided to use OctaPlanner, a Java-based framework that is built to solve these types of problems.
        `,
      },
      {
        type: "subtitle",
        cont: `NPortal Portal, reimagining current processes`,
      },
      {
        type: "image",
        cont: `nportalarchitecture.png`,
      },
      {
        type: "text",
        cont: `
              NPortal uses a microservice architecture where each service is distinct and is containerised using Docker, ensuring consistency between development and production environments. 
        `,
      },
      {
        type: "text",
        cont: `
The system consists of one frontend service that serves the React frontend, and four backend services that each handles the authentication, change logs, lecturer allocation, small automation (micro-functions that export system data into legacy data formats).
        `,
      },
      {
        type: "subtitle",
        cont: `Octaplanner, fully automating current processes`,
      },
      {
        type: "text",
        cont: `
        Due to the NP-hardness of this process and Ngee Ann Polytechnic's current workflow, it is extremely time intensive and manual, needing multiple lecturers multiple weeks to process all the information.
        Therefore, the ultimate goal of NPortal is to automate the whole timetabling process, consisting of lecturer-module allocation and module-student allocation.
        `,
      },
      {
        type: "text",
        cont: `
        To solve these types of NP-hard problems, OctaPlanner, a Java-based framework was used. OctaPlanner works by running through and grading every possible iteration that fulfils the problem constraints, then returning the final iteration that has the best grade, which should in theory be the best possible allocation. 
        However, due to the sheer number of constraints, it is nearly impossible to get a perfect grade and will have several cases where constraints aren't met, like 2 lessons occupying the same timeslot. In cases where constraints arn't met, OctaPlanner will highlight them and the planning team will have to manually intervene to deconflict.
        `,
      },
      {
        type: "text",
        cont: `
        Some lecturer-module allocation constraints includes: Lecturer's teaching modules, lecturer's block off timings (timings they are not available), module capacity, classroom size, lesson length, lessons ending before 4pm, whether a certain module needs to be scheduled before another module in the week, and more. 
        `,
      },
      {
        type: "text",
        cont: `
        Some module-student allocation constraints includes: Grade point average (GPA), elective ranking, lesson capacity, prerequisites (Networking1 needs to be taken before Networking2), lesson timings, and more. 
        `,
      },
      {
        type: "text",
        cont: `
        Since the development of the NPortal application and the research into the usage of OctaPlanner was conducted in parellel, it was chosen that the data used in OctaPlanner will be modeled after the existing data formats instead of the revised data format used in the NPortal application. This was because the final database design of NPortal was still not finalised and using the existing data format would allow us to back-train with previous semester's results.
        Since the legacy data format was used, the data had to be processed first as data had many invalid data, duplicate fields, outdated data, or data that just does not make sense.
        `,
      },
      {
        type: "text",
        cont: `
After processing data, each constraint is modeled
        Since the legacy data format was used, the data had to be processed first as data had many invalid data, duplicate fields, outdated data, or nonsensical.
        `,
      },
      {
        type: "subtitle",
        cont: `Current Progress, after graduation`,
      },
      {
        type: "text",
        cont: `
Due to the complexity and potential usefulness of this project, the lecturer in charge continued working on NPortal by taking in new waves of Final Year Project students every year. As of 2025, two years after the founding team graduated, two other teams have already worked on NPortal and continued to improve it.
        `,
      },
    ],
  },
  {
    title: "PFD Project (OCBC)",
    pin: false,
    id: "4",
    type: "School",
    date: "02/2022",
    by: "Wen Kang, Keerthana, Jin Yang, Yun Cong, Tung Xuan",
    stack:
      "Android (Java) | Flask | Python | Firebase | Azure WebApp | Azure PostgreSQL Database | Discord Bot API | Twillio API | Telegram Bot API | Retool",
    img: "OCBC_hackathon.png",
    linkName: [],
    linkUrl: [],
    content: [
      {
        type: "subtitle",
        cont: `Week 1`,
      },
      {
        type: "image",
        cont: `ATEAM.JPG`,
      },
      {
        type: "text",
        cont: `This is the 1st week of Portfolio Development (PFD). Initially, I wanted to choose “Safe and seamless
                    joint-account creation” which is an OCBC sponsored challenge statement. However, the MS Teams channel was
                    already full 15 minutes before briefing stated, so I ended up choosing “Fail-safe fund transfer experience.`,
      },
      {
        type: "text",
        cont: `During the team building exercise, my solution was one of the top voted. As a result, I was appointed to be
                    a team leader. When it was time to choose teammates, I chose teammate with the adequate skill needed for the
                    solution. In addition, I made sure that our team was well rounded with students who have taken different
                    modules.`,
      },
      {
        type: "text",
        cont: `During the 2nd session, my team started to ideate for more ideas for the solution. This session was very
                    successful as we were able to figure out all the features should have. Furthermore, the work was allocated
                    fairly where each teammate has almost the same about of work. For this project, I was allocated the back-end
                    as I was familiar with back-end frameworks such as python and NodeJS.`,
      },
      {
        type: "subtitle",
        cont: `Week 2`,
      },
      {
        type: "image",
        cont: `INFRASTRUCTURE.JPG`,
      },
      {
        type: "text",
        cont: `During the 1st session, my team met up to further discuss our solution. We came up with a model on how our solution’s infrastructure would look like. By drawing out the solution infrastructure, we were able to better visualize our solution. In addition, the teammates in charge of the front-end managed to mock up an Adobe XD of our app.`,
      },
      {
        type: "text",
        cont: `This was also the time where I had to figure out how I should build the back-end. Initially, I wanted to go with NodeJS but I decided of use Python as all my teammates understood the language. To host the code, Flask which is a web framework was used. Flask allows users to connect to a server via HTTP requests such as GET and POST.`,
      },
      {
        type: "text",
        cont: `To host this server, I chose to use Azure as the GitHub Student Pack offers free credits that would allow me to host the server for free. During testing, I found out Postman which is a API testing tool cannot connect to servers hosted on local host. To solve this, I used Ngrok which is a software that exposes local server ports to the internet, allowing Postman to connect to my local server via the internet.`,
      },
      {
        type: "text",
        cont: `When our group was presenting our solution to the OCBC coach, we received valuable feedback that we used to improve our solution.`,
      },
      {
        type: "subtitle",
        cont: `Week 3`,
      },
      {
        type: "image",
        cont: `PFDCODE.JPG`,
      },
      {
        type: "text",
        cont: `The due date for the assignment is getting closer. I have started to build the required APIs need for the Android App. This is because the Android team needs my APIs to begin their work, as our solution includes both a front-end and back-end portion. As a result, I begin to build the required APIs that are needed for our features that were decieded in week 2.`,
      },
      {
        type: "text",
        cont: `In addition, I had to work with Tung Xuan who was in-charge of the notification and OTP system. To integrate his portion with mine, I had to provide him with an API endpoint where the android app can request for a one-time password. By working together to implement this feature, the feature was completed very quickly.`,
      },
      {
        type: "text",
        cont: `Furthermore, after helping Tung Xuan with the one-time password (OTP) system, I also helped the Android team develop the one-time password page. This was fairly difficult as there are several steps that must be taken to authenticate the user's OTP. Firstly, the mobile device must request for an OTP from the server. Secondly, the server will generate and send the OTP to the user, then create a unique key which will be returned to the user. Thirdly, the user will input their OTP into the app where the OTP and unique key will then be sent to the server for authentication. Lastly, if the OTP is correct, the server will give an OK sign to the mobile application.`,
      },
      {
        type: "subtitle",
        cont: `Week 4`,
      },
      {
        type: "image",
        cont: `dbchange.png`,
      },
      {
        type: "text",
        cont: `During the 1st team meeting of the week on Wednesday, We demonstrated our application to each other. During this, we noticed many problems and areas of improvements of the application. One of the largest problems is that the database was responding very slowly. This could be because of multiple factors which include long query time to our back-end server or long query time to the database. By running the back-end API on Postman, we noticed that the problem was not the query time of the back-end server, but it was the query time of the database.`,
      },
      {
        type: "text",
        cont: `This is because Firebase which is a NoSQL database was originally used for our solution's database. As our data is relational in nature, querying relational data on a NoSQL database takes every long and usually takes multiple queries. As a result, as a team, we decided to change our database to Supabase, which is a SQL database that runs on PostgreSQL. By switching to a SQL database, the querying time improved exceptionally especially for the query that gets all transactions.`,
      },
      {
        type: "text",
        cont: `Through this experience. I have learnt the importance of ensuring that the correct database is picked before a project is started. This is because a wrong database could lead to problems down the road like long query times. Luckily, this problem was discovered early and only delayed project development for a day.`,
      },
      {
        type: "subtitle",
        cont: `Week 5`,
      },
      {
        type: "image",
        cont: `solution.JPG`,
      },
      {
        type: "text",
        cont: `During the 1st Hackathon day, My team and I had several goals we plan to finish such as finishing development and testing. During the 1st day, I had several errors in my back-end code, so I worked on my portion during the morning session. In the afternoon, my team brainstormed several new ideas that could be implemented in our solution, then started to implement them. By the end of the day, we finished development of our prototype but have not tested our application for bugs and errors.
                `,
      },
      {
        type: "text",
        cont: `For the 2nd day, our team planned to finish the presentation slides and finish testing our solution. During the morning, my team and I began to make our slides for our Hackathon presentation. Our presentation includes a description of our solution and a demostration of our solution. During the afternoon session, our team meet up and begin to start testing our application, where we found alot of errors. Although many errors were discovered, the testing session was still very successful as majority of the bugs and errors were fixed.`,
      },
      {
        type: "text",
        cont: `For the Hackathon presentation with OCBC judges, I (Wen Kang) presented the slides, while my friend performed a live demostration of our solution. After the presenation, the OCBC staff provided very insightful feedbacks and improvements. After both OCBC challenge statements has been presented, the OCBC judges announced at my group won the "Top Solution" prize for our challenge statement. This was a surprise as the other teams brought forward amazing ideas during their presentation. Such as Lim Xiang's group's facial recognition for authentication.`,
      },
      {
        type: "text",
        cont: `Throughout this 3 day Hackathon, I have learnt alot more about project management and team leading. I realised that the team was more productive during f2f meetings as compared to online meetings as errors and miss-understanding brought up could be immediately rectified. I believe that this Hackathon experience has made me more interested in Information Technology and I look forward to attending future Hackathons such as Hacktoberfest which is hosted by DigitalOcean in the month of October.`,
      },
      {
        type: "subtitle",
        cont: `Week 12`,
      },

      {
        type: "text",
        cont: `After a long 7 week break from our 1st hackathon, it was time to continue with the PFD Assignment. Over the 7 weeks, our team decided not to work on the project as many of our teammates had exams and projects to submit. On the first Wednesday of the week, our team met up in class face-to-face where we discuss the improvement that will be implemented. We looked back at our lecturers' and OCBC coachs' feedback during the hackathon and had to brainstorm how to improve our current application.`,
      },
      {
        type: "text",
        cont: `By considering the feedbacks given and brainstorming ourselves, we have came up with several different features/improvements that can be implemented.`,
      },
      {
        type: "text",
        cont: `Firstly, we plan to implement scheduled transaction, which would allow users to schedule a trasaction at a later date.`,
      },
      {
        type: "text",
        cont: `Secondly, Giro transaction will allow users to connect themselves with a billing organisation, which will allow the billing organisation to initiate a transaction to pay bills or taxes.`,
      },
      {
        type: "text",
        cont: `Thirdly, a QR code transfer method will be implemented. This would allow users to scan a recipient's QR code to transfer money, reducing the need to fill in the recipient's account number, IC number or phone number.`,
      },
      {
        type: "text",
        cont: `Fourthly, a discord notification system will be implemented that will notify users about errors and transactions made.`,
      },
      {
        type: "text",
        cont: `Fifthly, we will be changing our code architechure to allow multiple account holders to hold several bank accounts such as savings account, checking account or retirement account.`,
      },
      {
        type: "text",
        cont: `Sixthly, the database will be migrated to Azure's PostgreSQL database (This will be explain in later weeks).`,
      },
      {
        type: "text",
        cont: `Seventhly, a CRUD application will be built which would allow OCBC staff and developers to access the database to troubleshoot issues.`,
      },
      {
        type: "text",
        cont: `Eightly, a MAC address tracking will be implemented so that the system will be able to track if the account has been accessed from another device and notify users about unauthorised logins.`,
      },
      {
        type: "text",
        cont: `Ninethly, NFC transaction was will allow users to transfer money by tapping each other's phone. This would allow money to be transfered very quickly as the recipient's information does not need to be typed in.`,
      },
      {
        type: "text",
        cont: `Lastly, more validation will be applied to the existing code base and the newly implemented features`,
      },
      {
        type: "subtitle",
        cont: `Week 13`,
      },
      {
        type: "image",
        cont: `PFD_Week13.JPG`,
      },
      {
        type: "text",
        cont: `Between week 12 and 13, I have almost finished migrating the database to Azure PostgreSQL. This was a difficult process as the database had to be first set up, then the connection with the database with the server had to be revamped. This means that every code in the database had to be refactored so that it can work with the new database.`,
      },
      {
        type: "text",
        cont: `Furthermore, as Azure's database using a Infrastructure as a Service (IaaS) model, it does not come with a front-end application to interact with the database. So, I used Retool, which is an online CRUD application builder to quickly prototype a CRUD application to interact with the new database.`,
      },
      {
        type: "text",
        cont: `During the first lesson of the week on Wednesday, we had a meeting with Mr Hendri (OCBC coach), where we showcased our new improvements and features we planned to implemented. After the meeting, Mr Hendri recommended me implement a SQL database feature called "Transactions", which is a SQL function that ensures that consequtive queries either fail together or pass together. This ensures that partial queries such as adding transaction record and updating account balance are not performed seperately.`,
      },
      {
        type: "subtitle",
        cont: `Week 14`,
      },
      {
        type: "image",
        cont: `PFD_Week14.JPG`,
      },
      {
        type: "text",
        cont: `For this week, nothing was really planned. Our team continued with our development, and met up during the Wednesday and Friday lesson to update each other about our progress.`,
      },
      {
        type: "text",
        cont: `This was when Tung Xuan told me that he was done with his Discord Notification and needed help in hosting the Discord Bot. Firstly, I tried hosting it on Azure's webapp service. However, the application seems to keep crashing. Trying to troubleshoot the error, I then tried to host the Discord Bot on Heroku servers, which is another web hosting service. However, the same error occured where the application kept crashing.`,
      },
      {
        type: "text",
        cont: `After trying to troubleshoot and fix the problem for several days, I finally noticed the error. The error was due to the in-compatability between Flask and Discord.py which caused the server to continuously crash. As there was no documentation or stackoverflow posts on how to fix this issue, I had to further investigate on the issue and come up with a solution myself.`,
      },
      {
        type: "text",
        cont: `After investigating more, I notice the problem was caused as both Flask and Discord.py are trying to open a webserver which causes some conflict where the Discord session will be closed if the session has been open for too long. To solve this, I had to work around the problem and implement the Discord bot in a non-ideal method. Instead of leaving the Discord session always open (which is the intended usecase), I only open the session when I need to use the Discord Bot and close it immediately afterwards. Although this isnt the proper way to use the Python Module, by implementing this way, the errors stop occuring.`,
      },
      {
        type: "subtitle",
        cont: `Week 15`,
      },
      {
        type: "image",
        cont: `PFD_Week15.JPG`,
      },
      {
        type: "text",
        cont: `In Week 15, I have completed most of my work. Which include migrating the database and creating the CRUD application. Since some front-end functions are reliant on the back-end server, I had to create the nessasary functions to retieve data from the database. This included the relationship change between Account Holder and Bank Account from 1-1 to 1-m.`,
      },
      {
        type: "text",
        cont: `Furthermore, since the submission date is just 1 week away, we met up more frequently to ensure that everyone was up-to-date and finishing their features.`,
      },
      {
        type: "text",
        cont: `In one of the meeting, Yun Cong told the team that he did not have time to develop all the features he was allocated to. As a result, Jin Yang took initiative and volunteered to take up that feature. As Jin Yang was unfamilier with the feature, Yun Cong and the team helped him understand how the feature should be implemented.`,
      },
      {
        type: "subtitle",
        cont: `Week 16`,
      },
      {
        type: "image",
        cont: `PFD_Week16.JPG`,
      },
      {
        type: "text",
        cont: `Week 16 is the submission week and Chinese New Year. Since there is an Assignment due at the end of the week, the whole team had their priorities straight as we had to meet during the Chinese New Year period to ensure that the application has been finished and tested.`,
      },
      {
        type: "text",
        cont: `On Monday, which is the eve of Chinese New Year, we met in the morning. As some team members still had development work to do, me and Tung Xuan started on the slides. The slides include 4 main portions, the challenge statement, past features, new features/improvements and our pre-recorded demonstration.`,
      },
      {
        type: "text",
        cont: `On Wednesday, all our development work was done and everyone started to work on the slides and test the application. Again, me and Tung Xuan worked on the slides, while Jin Yang, Keerthana and Yun Cong tested the Android application.`,
      },
      {
        type: "text",
        cont: `On the last day (Friday), our team did one last check and submitted our work. Furthermore, Keerthana also recorded the demonstration video, which includes all our new features we have implemented for this assignment.`,
      },
      {
        type: "subtitle",
        cont: `Final thoughts`,
      },
      {
        type: "image",
        cont: `PFD_WeekFinal.JPG`,
      },
      {
        type: "text",
        cont: `To conclude through this 10 weeks of development (week 1-5 and 12-16), I have learnt how to manage a team to plan, build and improve on a project. As a team leader, I had to take initiative to push my teammates, keep track of date lines, understand both front-end and back-end fully and more.`,
      },
      {
        type: "text",
        cont: `PFD has thought me use pick up new skills and use technologies to solve real-world problem. From this module, I learnt how to use Azure's webapp and database services, use Flask to host a server. Furthermore, I have also learnt how to develop a solution with both fron-end and back-end elements seperated.`,
      },
      {
        type: "text",
        cont: `I have also learnt to trust my teammates that they are able to implement their respective features. As this semester has been the hardest and most busy for me and the PFD project is very large, the project had to be seperated into disctince sections where it is difficult for me to keep track of the Android team's progress.`,
      },
      {
        type: "text",
        cont: `By trusting and working with my teammates, I believe that we achieve more together as compared if we worked seperately. To conclude, I really enjoy this PFD experience and hope to attend more external hackathons like the Shoppee Code League in the future.`,
      },
    ],
  },
  {
    title: "Anonymous Telegram ChatBot",
    pin: false,
    id: "6",
    type: "Personal",
    date: "10/2021",
    by: "Wen Kang",
    stack: "Flask, Python, Heroku, FaunaDB",
    img: "telegram-bot2.png",
    linkName: ["Chat bot", "Video Demonstration"],
    linkUrl: [
      "https://t.me/TestingBot123321Bot",
      "https://www.youtube.com/watch?v=ASjI1eDL0-s",
    ],
    content: [
      {
        type: "image",
        cont: `tele.JPG`,
        alt: "Anonymous Telegram chat demo",
      },
      {
        type: "text",
        cont: `When users normally chat on telegram, their names and telephone numbers will be displayed to the other recipients. However, by using a chatbot as an intermediary, users can remain anonymous while chatting with each other.`,
      },
      {
        type: "text",
        cont: `When the user starts the bot, the server will only store the user's telegram ID as identification and as a means of partnering up users. When the system searches for available partners, 2 users will never be partnered together more than once. This means that each partner will be unique.`,
      },
      {
        type: "text",
        cont: `As anonymous chats may lead to unpleasant experiences, some features have been implemented to negate these effects. Firstly, by default have all images and stickers are blocked, however, it can be enabled whenever wanted. Secondly, there is a report feature where users can report the most recent user they have chat to. chat to.`,
      },
      {
        type: "text",
        cont: `As this is a passion project, many aspects of the bot may be buggy and unfinished. In addition, the report feature has been implemented, but there is currently no GUI to evaluate these reports.`,
      },
      {
        type: "text",
        cont: `When users normally chat on telegram, their names and telephone numbers will be displayed to the other recipients. However, by using a chatbot as an intermediary, users can remain anonymous while chatting with each other.`,
      },
      {
        type: "text",
        cont: `When the user starts the bot, the server will only store the user's telegram ID as identification and as a means of partnering up users. When the system searches for available partners, 2 users will never be partnered together more than once. This means that each partner will be unique.`,
      },
      {
        type: "text",
        cont: `As anonymous chats may lead to unpleasant experiences, some features have been implemented to negate these effects. Firstly, by default have all images and stickers are blocked, however, it can be enabled whenever wanted. Secondly, there is a report feature where users can report the most recent user they have chat to. chat to.`,
      },
      {
        type: "text",
        cont: `As this is a passion project, many aspects of the bot may be buggy and unfinished. In addition, the report feature has been implemented, but there is currently no GUI to evaluate these reports.`,
      },
    ],
  },
  {
    title: "TracknShare",
    pin: false,
    id: "7",
    type: "School",
    date: "8/2021",
    by: "Wen Kang, Alan, Mahshuk",
    stack: "Android (Java), Firebase",
    img: "tracknshare.png",
    linkName: ["Google Play Store", "Github"],
    linkUrl: [
      "https://play.google.com/store/apps/details?id=sg.edu.np.tracknshare",
      "https://github.com/NPLeeWenKang/TracknShare",
    ],
    content: [
      {
        type: "image",
        cont: "tracknshareplaystore.jpg",
      },
      {
        type: "text",
        cont: `TracknShare is an Android mobile application built using Java that allows users to track their runs and
                share them with others. Using Firebase Authentication and Realtime Database, users can track and share their
                runs on any device.`,
      },
      {
        type: "text",
        cont: `When users start their runs via the app, the GPS location will be periodically captured, which will later be
                used when plotting the run on the map. In addition, the GPS location data also allows statistics such as
                distance, speed, and calories burnt to be calculated and displayed to the user.`,
      },
      {
        type: "text",
        cont: `After the runs have been stored, users can create and share posts about their runs where other users can
                view details about that run such as location, distance, and much more.`,
      },
    ],
  },
  {
    title: "Luminate",
    pin: false,
    id: "9",
    type: "School",
    date: "2/2021",
    by: "Wen Kang, Keerthana",
    stack: "Javascript, Firebase, OpenTrivia Database",
    img: "luminateicon2.png",
    linkName: ["Github", "Website"],
    linkUrl: [
      "https://github.com/NPLeeWenKang/ID-Asgn3-GP4",
      "https://npleewenkang.github.io/ID-Asgn3-GP4/",
    ],
    content: [
      {
        type: "image",
        cont: "luminate2.PNG",
      },
      {
        type: "text",
        cont: `
                Luminate is a project done by my friend and I for our school assignment. Since this is the first time I am working with another person on a coding project, we had to ensure that we are both understood what is needed to be done to ensure that our code was in sync. As a result, we decieded to use Github. This allowed us to contribute to the project whenever we want and ensures that we always have access to the latest version of the project. Since this is the first time using Github for collaborations, it was difficult for both of us to learn how to use it.
                `,
      },
      {
        type: "text",
        cont: `
                After figuring out how Github works, we begun to split the work. My friend worked on the front-end, while I worked on the back-end. To ensure that our user data can be accessed on different devices, I decieded to use Firebase Authentication and Firebase Realtime Database. To increase the functionality of the website, I used a Trivia Quiz API. This allowed users to take auto-generate quizzes and allow quiz creators to use questions from a "Question Bank". To view our website, feel free to click the link above.
                `,
      },
    ],
  },
  {
    title: "Bow With You",
    pin: false,
    id: "10",
    type: "Personal",
    date: "11/2020",
    by: "Wen Kang",
    stack: "Reactjs, Firebase",
    img: "box-with-you.png",
    linkName: ["Github"],
    linkUrl: ["https://github.com/SpaceyCodes/Box-With-You"],
    content: [
      {
        type: "image",
        cont: `DiscordReplica2.png`,
      },
      {
        type: "text",
        cont: `
                Box With You is a React project (WIP). After learning React, I wanted to work on a fairly big project. As I discovered that React was used to make Discord, I felt that that would be an ideal project to embark on. To make the application, I am using Cloud Firestore as my database and using Fireabase authentication as my method of authenticating users.
                `,
      },
      {
        type: "text",
        cont: `
                During development, I encountered many problems, however after many attempts of googling, I finally figure the solutions. Some of the many problems that I had to solve was, authenticating users, allowing users to chat and making sure that the whole app was efficient. Even-though efficiency is one of my top priorities, it was difficult to maintain it, as it is difficult to remain efficient while developing a large app. Since I did not use any State Manager, I was physically climbing up and down the tree. So to solve this, I decieded to use a State Manager like Redux. By using Redux, I am able to better manage my states more efficiently.
                `,
      },
    ],
  },
  {
    title: "Todo Master",
    pin: false,
    id: "11",
    type: "Personal",
    date: "11/2020",
    by: "Wen Kang",
    stack: "Reactjs, Firebase, react-beautiful-dnd",
    img: "todomaster.png",
    linkName: ["Website"],
    linkUrl: ["https://todo-app-bb61a.firebaseapp.com/"],
    content: [
      {
        type: "image",
        cont: "Todomasterimg.PNG",
      },
      {
        type: "text",
        cont: `
                Todo Master is a note taking web app. To learn React, I decieded to undertake a project to learn more about it. At the initial stage, I was following a tutorial. However, since I was progressing fairly quickly, I decieded to not follow the tutorial and make the web application by myself. As React is fairly similar to Flutter, I was familiar familiar with States and Components. In addition, as React is a Javascript library, I did not have to learn Javascript. So in general, it was simple to get into React.
                `,
      },
      {
        type: "text",
        cont: `
                To ensure that the data is stored between sessions, I used Firebase Realtime Database. I also used Firebase to authenticate my users. To allow for a more seamless user experience, I chose to use React-Beautiful-dnd which is a npm package that helps to ensure that the uses is able to drag and drop the elements in the application.
                `,
      },
    ],
  },
  {
    title: "QR code scanner",
    pin: false,
    id: "12",
    type: "Personal",
    date: "11/2020",
    by: "Wen Kang",
    stack: "Flutter, Dart",
    img: "qrcode.png",
    linkName: ["Github"],
    linkUrl: ["https://github.com/SpaceyCodes/Qr_Code_Scanner"],
    content: [
      {
        type: "image",
        cont: `qrcode-image.png`,
      },
      {
        type: "text",
        cont: `
                Flutter is Google's UI toolkit for building mobile applications for IOS and Android. Since Flutter compiles into both IOS and Android, only 1 codebase is needed. Flutter is writen in Dart. After learning Flutter, I wanted to embark on a small project, so I chose to make a QR code scanner. As I was new to Flutter, I needed to problem solve a lot and familiarise myself with the syntax.
                `,
      },
      {
        type: "text",
        cont: `
                After scanning the QR code, the app would save the 'favourite' links. To do this, I used the phone's internal storage, therefore you do not need to be online to store or retrieve the database.
                `,
      },
    ],
  },
];
const projectData = { Posts };
export default projectData;
