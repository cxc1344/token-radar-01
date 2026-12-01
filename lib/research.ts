// Per-protocol web research overlay (verified & cleaned).
// Every row carries protocol-specific farm steps and token/parent verification with source URLs.
// buildBoard/buildRadar combine this overlay with the live snapshot's numbers on every run.

export interface ResearchVerification {
  reasoning: string;
  source_urls: string[];
  tier: string;
  verdict: string;
}

export interface ResearchRow {
  farm_steps: string[];
  verification: ResearchVerification | null;
}

export const RESEARCH_ROWS: Record<string, ResearchRow> = {
 "steakhouse-financial": {
  "farm_steps": [
   "No named points or token-incentive programme for Steakhouse Financial itself was found as of this check -- its own site and docs describe fee-based vault curation (10% performance fee on High Yield vaults) with no airdrop or points system; watch its official Kitchen blog and X account for any future announcement. Cost: no cost to monitor. Time: 10 minutes to review.",
   "Deposit into a Prime Vault (formerly branded 'Steakhouse'), e.g. the Steakhouse USDT vault on Ethereum or Steakhouse USDG vault, which target blue-chip collateral like wstETH and tokenized BTC with a 7-day timelock and Aragon DAO guardian veto. Cost: $50 of capital and about $4 of gas on Ethereum. Time: 15 minutes to set up.",
   "Alternatively deposit into a High Yield vault (formerly branded 'Smokehouse', e.g. bbqUSDC) on Base, which accepts a broader exotic-collateral universe and charges a 10% performance fee with only a 3-day timelock -- riskier but documented in Steakhouse's own product docs. Cost: $50 of capital and about $1-2 of gas on Base. Time: 15 minutes to set up.",
   "On Solana, use the Kamino-hosted Steakhouse USDC or Steakhouse USD1 High Yield vault, where Kamino names Steakhouse Financial as an official risk contributor managing the vault's collateral mix of core markets and RWA pools. Cost: $50 of capital and under $1 of Solana gas. Time: 10 minutes to set up.",
   "Check which underlying markets the vault is allocating to via Steakhouse's own Collateral Risk Framework notes before committing more capital, since curation (not token rewards) is this protocol's entire business model. Cost: no extra cost, just review time. Time: 15 minutes.",
   "Hold the vault position through at least one full fixed-rate cycle -- Prime vaults target 4-6 month durations while High Yield vaults target up to 3-month durations, per Steakhouse's own current-product-lines doc -- rather than an arbitrary 30-day hold. Cost: the $50 stays deposited. Time: up to 3-6 months depending on vault.",
   "Before withdrawing, check the vault directly on app.steakhouse.financial or kamino.com (never a third-party aggregator) since Steakhouse is the exclusive vault partner for Coinbase's DeFi Lend integration and runs its own dashboard, not a points portal. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Steakhouse Financial is an independent DeFi advisory/curation firm (legally Steakhouse Financial Ltd., founded 2022-2023 by Mark Phillips, Sebastien Derivaux and Adrian Cachinero Vasiljevic; vaults are curated by Carniceria Tropical Inc., Panama) that builds and curates lending vaults on top of third-party protocols like Morpho and Kamino. Its own docs explicitly state 'We do not control or operate DeFi protocols including Morpho, nor do we maintain or host any version of these DeFi protocols,' and no STEAK token, parent-protocol token, or rebrand relationship was found -- this looks like a genuine independent, not-yet-tokenized business.",
   "source_urls": [
    "https://www.steakhouse.financial/about",
    "https://www.steakhouse.financial/docs/documents/disclaimers/vaults",
    "https://forum.morpho.org/t/key-information-on-steakhouse-branded-vaults/1343",
    "https://morpho.org/stories/steakhouse",
    "https://www.steakhouse.financial/docs/products/vault-products/current",
    "https://gov.kamino.finance/t/introducing-steakhouse-financial-as-official-risk-contributors/653",
    "https://kamino.com/earn/curators/steakhouse"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "gauntlet": {
  "farm_steps": [
   "Gauntlet is an independent risk-curation firm (founded 2018) with no token of its own; its flagship product is the Gauntlet USD Alpha vault (ticker gtUSDa), built on Base atop Morpho markets on Mainnet and Base. Cost: $50 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Deposit USDC into gtUSDa via the Gauntlet App (app.gauntlet.xyz). Supply and any rewards are non-custodial and withdrawable any time, per Gauntlet's own July 2025 'Gauntlet Rewards' post. Cost: $50 of capital and about $3-5 of gas. Time: 15 minutes.",
   "Gauntlet runs a named incentive programme called 'Gauntlet Rewards': USDC incentives streamed continuously via the Sablier protocol to gtUSDa suppliers, with no manual claim action needed while supply stays locked. Cost: no extra cost beyond the deposit; incentives accrue automatically. Time: ongoing, checked in 5 minutes.",
   "Beyond gtUSDa, Gauntlet curates three named lending-vault tiers on Morpho: Gauntlet Prime (lowest risk), Gauntlet Balanced, and Gauntlet Frontier (higher-yield, higher-volatility markets). Pick one on the Gauntlet App and note which tier you chose in your log. Cost: about $3-6 of gas to move into a second vault tier. Time: 15-30 minutes.",
   "Gauntlet's vaults span Mainnet, Base, Optimism, Unichain, Katana, Polygon, Arbitrum and Hyperliquid per its own lending-vaults page; make one qualifying deposit or rebalance on a second chain the manifest lists, such as Arbitrum or Optimism. Cost: about $2-4 of gas for the cross-chain action. Time: 10-15 minutes.",
   "Hold the gtUSDa position at least 30 days, longer than this board's 7-day TVL change window (Gauntlet's own 7d change here is +5.6%), so your deposit is captured across multiple snapshots if a token or allocation ever gets announced. Cost: the $50 stays deposited, earning the vault's quoted APY. Time: 30 days.",
   "No GAUNTLET token or airdrop has been announced as of this check; Gauntlet is pre-token on DefiLlama. Watch Gauntlet's own VaultBook (vaultbook.gauntlet.xyz) and @gauntlet_xyz on X for any future announcement rather than trusting third-party claim sites. Cost: no fee to watch; never pay to claim. Time: 5 minutes a week to check."
  ],
  "verification": {
   "reasoning": "Gauntlet is a genuinely independent quantitative risk-management firm founded in 2018 by Tarun Chitra and Rei Chiang, which raised a $125M Series C led by SBI Holdings; it acts as a third-party vendor/curator to many protocols (Aave, Compound, Uniswap/Unichain, Morpho) rather than being owned by or rebranded from any of them. No evidence was found of a GAUNTLET token, a parent-protocol link, or a rebrand relationship to an already-tokenized project; DefiLlama and Gauntlet's own site confirm it remains pre-token.",
   "source_urls": [
    "https://www.gauntlet.xyz/",
    "https://www.gauntlet.xyz/vaults/lending",
    "https://www.gauntlet.xyz/resources/the-ticker-is-usdc-introducing-gauntlet-rewards",
    "https://www.gauntlet.xyz/resources/gauntlet-usd-alpha-is-live-the-best-risk-adjusted-yield-on-stablecoins-across-chains-now-available-to-everyone-in-defi",
    "https://www.gauntlet.xyz/resources/gauntlet-closes-125-million-series-c",
    "https://cointelegraph.com/news/crypto-quant-firm-gauntlet-valued-at-1b-following-series-b",
    "https://www.theblock.co/news/business/2024-02-22-gauntlet-announces-exit-from-aave-as-risk-manager-278526",
    "https://vaultbook.gauntlet.xyz/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "veda": {
  "farm_steps": [
   "Veda's core product is the BoringVault, the vault standard it says it invented; it has no native platform points programme of its own disclosed in its docs as of this check, so treat this as pure vault farming rather than a points race. Cost: no cost to confirm. Time: 10 minutes to read docs.veda.tech.",
   "Deposit into a Veda-powered vault on EtherFi Liquid (e.g. the eBTC vault, the first vault token Veda onboarded as collateral on Aave's main market) rather than a generic vault, since eBTC is a named, documented product. Cost: $50 of capital and about $4-8 of gas on Ethereum. Time: 15-20 minutes to set up.",
   "Alternatively route the same $50 into Veda's Kinetiq Earn vault on Hyperliquid L1, which runs a kHYPE DeFi strategy, to diversify across two of Veda's real chains instead of concentrating on one. Cost: about $1-3 of gas on Hyperliquid L1. Time: 15 minutes.",
   "If chasing Kraken-side exposure instead, note Veda also powers Kraken's xStocks yield vaults (SPYx, QQQx, NVDAx launched with curator Sentora) and Kraken DeFi Earn vaults curated by Chaos Labs and Sentora -- these are centralized-exchange wrapped access, not a wallet-direct farm, so only use them if you already hold Kraken xStocks. Cost: no extra on-chain cost if already on Kraken. Time: 10 minutes to check eligibility.",
   "Make one more qualifying action directly on a Veda vault contract (not just through EtherFi or Kraken's wrapper) at least weekly, since DefiLlama's TVL snapshot that ranks Veda (currently down 8.29% over 7 days) is what any future scoring would reference. Cost: about $2-3 of gas per action. Time: 10 minutes a week.",
   "Hold the vault position at least 30 days, since Veda has operated multichain vaults for over two years with no disclosed season or epoch structure -- there is no published 'season' to time around, so duration alone is the only lever available. Cost: the $50 stays deposited. Time: 30 days.",
   "No VEDA token or confirmed airdrop exists as of this check (only speculative points-tracking sites mention a possible future distribution); log your wallet, vault name (BoringVault/eBTC/Kinetiq Earn), chain, and dates now so you can verify eligibility against Veda's own official channel if it ever announces one. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Veda is an independent vault-infrastructure company founded by the team behind Seven Seas Capital (a DeFi yield fund), not a subsidiary or rebrand of any already-tokenized protocol; it is itself the infrastructure provider BEHIND other protocols' consumer-facing products (EtherFi Liquid, Kraken DeFi Earn/xStocks, Lido Earn, Kinetiq Earn) -- the reverse of the excluded pattern -- and it is listed on DefiLlama as its own standalone protocol. No VEDA token exists or has been confirmed; only third-party airdrop-speculation sites mention a possible future points-based distribution, with no parent-token link found in official docs, blog, or press coverage.",
   "source_urls": [
    "https://docs.veda.tech/",
    "https://veda.tech/console",
    "https://veda.tech/about",
    "https://veda.tech/blog/2-years-building-multichain-vault-technology-the-veda-story",
    "https://app.blockworks.com/projects/veda/about",
    "https://hackernoon.com/defi-investment-firm-seven-seas-capital-launches-ethereum-yield-fund",
    "https://airdrops.io/veda/",
    "https://kinetiq.xyz/docs/earn",
    "https://veda.tech/blog/veda-powers-krakens-push-into-xstocks-yield-with-sentora",
    "https://veda.tech/blog/kraken-defi-earn-veda-vaults-exceed-100m-total-deposits",
    "https://veda.tech/solutions/solutions-overview-for-etherfi",
    "https://defillama.com/protocol/veda?denomination=USD"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "usdd": {
  "farm_steps": [
   "Open the JustLend DAO app and mint USDD through its own Vault module (lock TRX, sTRX, USDT or USDC as collateral) rather than buying USDD on an exchange, so the position counts as real protocol usage. Cost: $50 of collateral and about $3-5 of gas on Tron. Time: 15 minutes to set up.",
   "Alternatively use USDD's own Peg Stability Module (PSM) to swap USDT or USDC for USDD at a fixed 1:1 ratio, USDD's documented stable-swap mechanic distinct from the collateralized Vault path. Cost: about $2-4 of gas for the swap. Time: 10 minutes.",
   "Deposit the minted USDD into JustLend DAO's named 'USDD V2.0 Supply Mining' activity, which is currently in its 24th four-week phase (started Nov 7, 2026) and is USDD's own official incentive programme. Cost: no extra cost beyond the USDD already minted. Time: 5 minutes.",
   "Hold the supply-mining deposit for one full phase (JustLend's own cadence is exactly 4 weeks per phase) so the position is captured for an entire named mining round rather than a partial one. Cost: capital stays locked, no added gas. Time: 4 weeks (one full Supply Mining phase).",
   "Check the official USDD Treasury dashboard to see if multichain yield has crossed the documented $10M reserve threshold that triggers JST buyback-and-burn; as of USDD's Q3 2026 report this had not triggered ($0 JST burned that quarter), so do not expect a bonus payout beyond mining rewards. Cost: free to check. Time: 5 minutes.",
   "At the end of the mining phase, claim rewards only from the JustLend DAO interface itself or the USDD Treasury dashboard link, since USDD's reward flow is explicitly JST-denominated via the TRON DAO Reserve/JustLend buyback mechanism, not a separate token airdrop. Cost: gas only, about $1-2 on Tron. Time: 10 minutes.",
   "Log the wallet, the Vault or PSM transaction hashes, the Supply Mining phase number you entered (e.g. Phase 24), and the Treasury dashboard snapshot date, so the activity can be tied to USDD's own four-week mining cadence rather than an arbitrary schedule. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "USDD is issued by the TRON DAO Reserve, founded by TRON's Justin Sun, whose native TRX token (already trading) is USDD's core mint/burn collateral; USDD's own governance and revenue flow (buyback-and-burn above a $10M treasury threshold) is explicitly routed into JST, the JustLend DAO governance token which already trades on major exchanges. This matches the excluded pattern: USDD is TRON's/JustLend's own stablecoin product, not an independent pre-token protocol.",
   "source_urls": [
    "https://cointelegraph.com/price-indexes/usdd",
    "https://www.businesswire.com/news/home/20220420005462/en/TRON-Founder-H.E.-Justin-Sun-Announces-the-Launch-of-USDD-A-Decentralized-Stablecoin",
    "https://www.kucoin.com/news/insight/USDD/6b06f3f69f9fb00007f7523f",
    "https://www.kucoin.com/news/insight/JST/6acf74280948b600075b514e",
    "https://www.gate.com/learn/articles/how-just-defi-ecosystem-works",
    "https://developers.tron.network/docs/tron-economic-model",
    "https://support.justlend.org/hc/en-us/articles/64031862108313-JustLend-DAO-Launches-USDD-V2-0-Supply-Mining-Activity-Phase-24th",
    "https://app.blockworks.com/report/usdd-2-0-new-horizons",
    "https://www.kucoin.com/news/insight/USDD/6a44719660992200078159cb",
    "https://medium.com/@usddio/usdd-2-0-beta-officially-launches-experience-enhanced-features-and-win-your-share-of-400-000-jst-0d6fb1751efd"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "upshift": {
  "farm_steps": [
   "Upshift runs a named points programme (Season 1 ran roughly 3 months from April 1 2026, now in Season 2) tracked at its own points dashboard on upshift.finance -- connect a wallet there first since points, not a confirmed token, are the only documented reward today. Cost: no cost to connect and check eligibility. Time: 10 minutes.",
   "Deposit at least 10 USDC into a named Upshift vault such as upUSDC (the Pendle-linked vault carrying a reported 10x points multiplier) or the sUSDe Growth Vault run by curator Monarq, on Ethereum. Cost: $40-$50 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "If chasing a different band, note Upshift's own menu: Cash vaults hold VanEck VBILL, BlackRock BUIDL, Franklin BENJI or Ondo OUSG; Core holds Sentora USD or earnAUSD; Enhanced runs market-neutral USDC/ETH strategies -- pick the band matching your risk, not a generic 'pool'. Cost: no extra cost beyond the deposit above. Time: 10 minutes to compare bands.",
   "Complete a weekly bonus mission for an instant points top-up (bridging, staking or voting), and use the Season 2 referral mechanic (15% of a referred friend's points plus a 5% boost to them) if you bring another wallet in. Cost: about $2-$5 of gas per mission. Time: 10-15 minutes a week.",
   "Hold the vault position through at least one full points epoch: Season 1 alone lasted about 3 months, so plan to hold well beyond Upshift's weekly multiplier recalculations tied to vault TVL milestones ($100M and $150M bands). Cost: capital stays deposited, no added cost. Time: at least 4-12 weeks depending on season length.",
   "For Hyperliquid exposure specifically, note Upshift also runs a separate, named Frontier vault on HyperEVM (built with D3) that accrues 'Frontier Points', usable for priority name registration, distinct from the main Upshift Season points -- track the two separately if you farm both. Cost: $40+ of HYPE plus HyperEVM gas (a few dollars). Time: 15 minutes to set up, tracked separately thereafter.",
   "Before withdrawing, check only Upshift's own points dashboard and vault page on upshift.finance for claim instructions -- no token or airdrop has been officially confirmed as of this check, so treat any third-party site promising an Upshift token claim as a scam. Cost: no fee to check, never pay to claim. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Upshift is built on top of August Digital's prime brokerage infrastructure (confirmed on both upshift.finance's 'who does what' blog post and augustdigital.io, which states 'Upshift, built on prime brokerage August, lets retail access the high-yield strategies used by institutions'), but August Digital itself has no trading token (it is private institutional infrastructure, also listed token-less on DefiLlama) -- so this is an infrastructure dependency, not a rebrand of, or governance link to, an already-tokenized protocol. No evidence was found of any parent protocol with a live token; Upshift's own points programme (Seasons 1-2) is explicitly 'not officially confirmed as leading to a token airdrop' per third-party trackers, consistent with genuine pre-token status.",
   "source_urls": [
    "https://www.upshift.finance/",
    "https://www.upshift.finance/blog/who-does-what-in-an-onchain-vault",
    "https://augustdigital.io/",
    "https://defillama.com/protocol/august-digital",
    "https://www.drops.bot/airdrops/upcoming/upshift",
    "https://www.upshift.finance/blog/frontier-hyperliquid-vault",
    "https://medium.com/@Monarq_Mgmt/inside-the-upshift-vault-marketplace-782f8c2e48d2",
    "https://airdrops.io/upshift/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "bittensor-dtao": {
  "farm_steps": [
   "Bittensor dTAO is DefiLlama's own name for Bittensor's native Subtensor AMM pools (SubnetTAO reserves across all netuids), not a separate app -- so 'farming' it means staking TAO into a subnet's alpha-token pool directly on the Bittensor chain itself via Subtensor. Cost: no extra gas beyond the chain's own staking extrinsic fee. Time: 10 minutes to read the dTAO whitepaper and understand alpha pricing.",
   "Use the official Bittensor Trade workspace at bittensor.ai/dtao or the taostats.io Staking App to buy a subnet's alpha token against TAO, since there is no third-party dApp separate from Bittensor's own Subtensor chain for this. Cost: at least a few TAO (TAO price varies; budget the TAO equivalent of about $40-$50) plus the native staking fee. Time: 15 minutes to connect a wallet and stake.",
   "No separate named points or airdrop programme for 'Bittensor dTAO' was found as of this check -- dTAO is simply Bittensor's Feb 2025 dynamic-emission mechanism, and the only on-chain reward is the subnet's own emission split (18% owner / 41% miners / 41% validators and stakers). Cost: no cost to confirm; just check taostats.io or bittensor.com for any new announcement. Time: 5 minutes to check official channels before assuming a reward exists.",
   "Pick a specific subnet alpha pool (e.g. the Chutes subnet, netuid 64, which DefiLlama tracks separately) and hold the staked alpha position, since your share of subnet emissions depends on your staked alpha relative to other stakers in that subnet's validator set. Cost: the staked TAO/alpha remains locked in the position. Time: hold for at least the ~56-day age this listing has shown so far, to span multiple snapshot periods.",
   "Because TAO itself already trades with a large market cap, any dTAO 'farming' here is really staking Bittensor's own existing token into its own existing AMM -- there is no new token to await, so treat this as yield/governance participation in Bittensor, not a pre-token airdrop farm. Cost: no additional cost beyond the stake already placed. Time: ongoing; review monthly alongside TVL snapshots on defillama.com/protocol/bittensor-dtao.",
   "Track your position with taostats.io's portfolio and tax-report tools (the official Bittensor block explorer since 2022) rather than a third-party tracker, and only ever claim or restake through taostats.io or bittensor.ai -- never a link claiming to unlock a separate dTAO reward. Cost: free to use the explorer and dashboard. Time: 10 minutes to set up a watched wallet."
  ],
  "verification": {
   "reasoning": "DefiLlama's own methodology for the 'Bittensor dTAO' listing states its TVL is simply the TAO reserve of Bittensor's native Subtensor AMM pools (SubnetTAO across all netuids) -- i.e. this is Bittensor's own built-in dynamic-emission/subnet-token exchange mechanism (the Feb 2025 'Dynamic TAO' upgrade), not an independent third-party protocol. Bittensor's own docs (bittensor.ai/learn/tao-and-dtao, bittensor.com/dtao-whitepaper) confirm dTAO alpha tokens trade against TAO in an AMM that is part of the Subtensor chain itself, exactly the XRPL-DEX pattern of a chain's own built-in exchange being listed separately. TAO, Bittensor's native token, already trades with a substantial market cap, so this listing is excluded as the same entity under a different DefiLlama category label.",
   "source_urls": [
    "https://defillama.com/protocol/bittensor-dtao",
    "https://bittensor.ai/learn/tao-and-dtao",
    "https://bittensor.com/dtao-whitepaper",
    "https://bittensor.ai/dtao",
    "https://taostats.io/docs/understanding-taostats/taostats-pro/taostats-staking-app"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "onre": {
  "farm_steps": [
   "OnRe's core product is ONyc, a multi-collateral yield-bearing dollar asset minted on its own app at app.onre.finance by depositing USDC, USDT, or sUSDe into OnRe's reinsurance collateral pool on Solana. Cost: $35 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Opt into OnRe's own named rewards programme, 'OnRe Points', launched Sept 11, 2025 — it pays 1 point per ONyc held per day at the Base Holding tier, tracked live in the OnRe app. Cost: no extra cost beyond gas already paid. Time: 5 minutes to check in to the app.",
   "Push past base holding into OnRe Points' 2x tier by providing ONyc liquidity on the specific Solana DEXs OnRe names: Kamino, Orca, or Raydium (the OnYC pools actually listed on CoinGecko/DefiLlama). Cost: about $3-6 of extra gas plus LP slippage. Time: 15-20 minutes.",
   "For the 3x multiplier, supply ONyc as collateral on Kamino or Loopscale (OnRe's own named lending partners), or go further into jrONyc risk tranching, which OnRe/partners advertised near 19.94% APY in Oct 2026. Cost: about $5 of gas; capital at tranche risk. Time: 20-30 minutes.",
   "For the top 4x multiplier, hold or LP YT-ONyc (Yield Tokens) on Exponent, or deposit into the 'OnRe Growth' vault that Loopscale launched on Exponent Finance v2 with an initial $10M USDC capacity. Cost: $35 of capital already deployed, plus ~$3 gas. Time: 15 minutes.",
   "Because OnRe tracks points daily but bonus campaigns and tier changes are announced on its own channels, re-check your position against OnRe's cadence weekly rather than assuming a fixed season length was published. Cost: about $2 of gas for any weekly top-up. Time: 10 minutes a week.",
   "Log your wallet, mint date, and chosen multiplier tier (holding, LP, lending, or YT-ONyc) against OnRe's own transparency dashboard at app.onre.finance/earn/transparency so you can verify points and reinsurance NAV match what OnRe reports. Cost: nothing but the time to log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "OnRe is a Bermuda-licensed reinsurer (IIGB and DABA licenses from the Bermuda Monetary Authority) operating as an independent Segregated Accounts Company managed by its own founders (Dan Roberts, Ayyan Rahman); its backers (RockawayX, Forward Industries, Ethena, Solana Ventures) are investors, not a parent protocol with an already-trading token, and no evidence of rebranding, subsidiary status, or shared tokenomics with another tokenized protocol was found. Note: CoinGecko/Raydium/Orca show an ONYC token already trading (~$263M mcap) even though this DefiLlama snapshot lists mcap_usd as null/pre-token — this is a DefiLlama data-lag issue, not a parent-protocol relationship, so it does not change the verdict on the actual verification question asked.",
   "source_urls": [
    "https://www.onre.finance/",
    "https://docs.onre.finance/",
    "https://www.coingecko.com/en/coins/onyc",
    "https://www.globenewswire.com/news-release/2025/09/11/3148615/0/en/onre-launches-points-program-turn-your-defi-activity-into-rewards.html",
    "https://www.crunchbase.com/person/dan-roberts",
    "https://blog.loopscale.com/posts/onre",
    "https://cryptobriefing.com/loopscale-earn-solana-usdc-vault/",
    "https://www.kucoin.com/news/insight/ORCA/6ac9096938a2640007935b6c",
    "https://solanacompass.com/news/onre-liquidity-engine-launches-for-onyc-capital-backed-rfq-quotes-routed-by-titan"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "nonce-capital": {
  "farm_steps": [
   "Nonce Capital's own site lists exactly three live products -- Liquid ETH ($313.6M), Liquid USD ($107.4M) and Liquid BTC ($20.4M) vaults -- so pick one of those three named vaults rather than a generic 'pool'. Cost: no cost to research. Time: 10 minutes to read nonce-capital.xyz.",
   "Deposit into the Liquid ETH or Liquid USD vault on Ethereum (Nonce Capital's primary chain per DefiLlama); these are ether.fi Liquid Boring Vaults that Nonce Capital curates, not Nonce Capital's own token contract. Cost: $40 of capital and about $4-6 of gas on Ethereum mainnet. Time: 15 minutes to set up.",
   "No named Nonce Capital points, rewards, or incentive programme was found as of this check (its site mentions only 'Strategy Router,' 'Risk Engine' and 'Yield Output,' no season or points name) -- do not invent one; watch its official X/site for any future announcement. Cost: no extra cost to check. Time: 5 minutes to verify monthly.",
   "If you want exposure on a second chain, note Nonce Capital also curates Optimism vaults holding Midas-issued Liquid Reserve and Liquid RWA tokens per DefiLlama's methodology -- a second, chain-distinct deposit rather than a duplicate of the Ethereum one. Cost: $40 of capital and about $1-2 of gas on Optimism. Time: 15 minutes to set up.",
   "DefiLlama's TVL snapshots for Nonce Capital are daily UTC values (its page shows a full Nov 2026 daily series); hold the position for at least 30 of those daily snapshots before judging any outcome. Cost: the $40-80 stays deposited. Time: 30 days.",
   "Before withdrawing, check the vault's NAV directly on nonce-capital.xyz or the underlying ether.fi/Midas vault dashboard it curates -- never a third-party aggregator claiming a reward on Nonce Capital's behalf, since no such reward programme is documented. Cost: no fee to check, never pay to claim. Time: 10 minutes.",
   "Log the wallet, deposit date, which named vault (Liquid ETH, Liquid USD, Liquid BTC) and chain (Ethereum or Optimism) you used, since Nonce Capital's category is Risk Curator: the real risk you're logging is in ether.fi/Midas's underlying strategy, not Nonce Capital's code alone. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Nonce Capital's own site and DefiLlama describe it as an independent DeFi risk curator that manages allocation/risk parameters for OTHER protocols' vaults -- specifically ether.fi's Liquid Boring Vaults (Liquid ETH, Liquid USD, Liquid BTC) and Midas-issued tokenized funds, built on Veda Labs' curation infrastructure alongside peer curators Gauntlet, Steakhouse Financial, K3 Capital, Sentora Curator and Re7 Labs. This is a service-provider relationship (the same role Gauntlet or Steakhouse play for many protocols), not evidence that Nonce Capital is a subsidiary, rebrand or product line of ether.fi, Midas or Veda, and no source ties Nonce Capital's own equity or any future token to those protocols' tokens.",
   "source_urls": [
    "https://nonce-capital.xyz/",
    "https://defillama.com/protocol/nonce-capital",
    "https://veda.tech/ecosystem/nonce-capital"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "opentrade": {
  "farm_steps": [
   "OpenTrade (opentrade.io) runs no named points or airdrop programme as of this check -- its own site talks only about TVL, institutional partners and yield, with no XP/points language. The one documented action is depositing into one of its real product lines: Single Asset Vaults (money market funds, ETFs, commercial paper), Managed RWA Strategies, or On Chain Managed Strategies (SOL staking). Cost: $0 to research, free to read the site. Time: 10 minutes.",
   "Go to OpenTrade's permissionless on-chain route, its Decentralized Vaults, rather than the API-only institutional integration, since that is the path an individual wallet can actually reach without a business partnership agreement. Cost: under $5 of gas to connect a wallet. Time: 15 minutes.",
   "Deposit a stablecoin (OpenTrade names USDT, USDC, USD and EURC on its digital-asset-platforms page) into a Decentralized Vault on one of its three live DefiLlama-tracked chains -- Avalanche, Ethereum or Plume Mainnet -- choosing whichever chain has the lowest gas for you. Cost: $40 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "OpenTrade's own reporting charges a 0.50% p.a. management fee (0.10% advisor + 0.20% platform + 0.20% liquidity) on total collateral per its DefiLlama methodology page, so expect that yield drag rather than any bonus points to show up in your position. Cost: 0.50% p.a. fee, no extra gas. Time: ongoing, no action needed.",
   "Hold the deposit through at least one full UTC calendar month, since OpenTrade's own DefiLlama fee/revenue history is reported in UTC monthly buckets (e.g. Nov 2026), so a position spanning a full month shows up cleanly in that public record. Cost: capital stays locked, no added cost. Time: about 30 days.",
   "Because no named rewards programme exists today, watch OpenTrade's own Resource blog (opentrade.io/resource) and its LinkedIn/X for any future token or incentive announcement rather than trusting a third-party airdrop-checker site claiming OpenTrade points exist. Cost: free to monitor. Time: 5 minutes a week.",
   "Log the chain used (Avalanche, Ethereum or Plume Mainnet), the specific OpenTrade product (Single Asset Vault, Managed RWA Strategy, or On Chain Managed Strategy/SOL staking), the deposit date and amount, since OpenTrade offers no in-app points dashboard to track this for you. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "OpenTrade is an independently founded London company (Open Trade Technology Ltd, founders Dave Sutter, Jeff Handler, Tom Niermann) backed by a16z crypto, Circle, Notion Capital, Mercury Fund, AlbionVC and CMCC Global as investors, not as a parent protocol -- its about page and funding announcements describe it as standalone stablecoin-yield infrastructure with no token of its own. It uses Circle Research's open-source Perimeter Protocol codebase (a tool freely usable by any builder, not a token-holding parent) and partners with Plume's Nest vaults, but neither relationship makes OpenTrade a subsidiary or rebrand of an already-tokenized protocol; a search for an OpenTrade points/rewards programme or parent-token link returned nothing tying it to one.",
   "source_urls": [
    "https://www.opentrade.io/",
    "https://www.opentrade.io/about",
    "https://www.opentrade.io/digital-asset-platforms",
    "https://decrypt.co/199291/opentrade-launches-tokenized-treasury-bills-on-protocol-developed-by-circle",
    "https://github.com/circlefin/perimeter-protocol/blob/master/README.md",
    "https://defillama.com/protocol/opentrade",
    "https://www.kucoin.com/news/insight/BTC/69fb66e92f8d6c00073296b4"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "plume-vaults": {
  "farm_steps": [
   "Plume Vaults is the rebranded Nest protocol: deposit USDC, USDT, or Plume's own pUSD stablecoin into a named vault such as BlackOpal LiquidStone II or the FALX Structured Credit Facility on Plume Mainnet to receive a vault token. Cost: $40 of capital and about $3 of gas. Time: 15 minutes to set up.",
   "Opt into the Plume Nest Points Program (PNP) — the protocol's own named rewards scheme, now in a later season after Season 1 ran Nov 2025 to Mar 2026 with ~$20M net new TVL and 85,000+ wallets. Points (PP) accrue from vault deposits and activity. Cost: no extra cost beyond the deposit. Time: 5 minutes to register.",
   "If you want extra yield exposure, mint the nBASIS vault token and bring it to Pendle (the protocol explicitly runs 'Loop' and 'Borrow' features powered by Morpho, and yield-splitting powered by Pendle) to earn Nest Points by holding or trading YT-nBASIS. Cost: about $5 to $10 of gas for the bridge/mint. Time: 20 minutes.",
   "Check your Plume Points balance stays above the 10,000 PP threshold Plume itself published as the Season 2 airdrop-registration minimum, since PNP pays out in PLUME — the same token that already trades, confirming this is Plume's own loyalty layer, not an independent project. Cost: no cost to check your balance. Time: 10 minutes.",
   "Hold the vault position for a full PNP season rather than a generic 30 days, since Plume's own Season 1 ran about 5 months (Nov 2025 to Mar 2026) before rotating into Season 2's 150,000,000 PLUME incentive pool. Cost: capital stays deposited, no added fee. Time: several months, matching PNP's own season length.",
   "Before withdrawing, use only Plume's own redemption flow at app.plume.org — instant redemption with a small liquidity fee, or standard redemption with no fee that settles within about an hour (longer-duration vaults can take 30 to 90 days) — never a third-party claim link. Cost: small liquidity fee only if using instant redemption. Time: 10 minutes to redeem.",
   "Log the wallet, the vault name (e.g. Plume PRIME or Plume ONyc), the PNP season, and your Plume Points balance after each check, since DefiLlama already flags this entity as pre-token even though its own PLUME governs it — track it to avoid double-counting on a Plume-tagged board. Cost: no cost, just the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Plume Vaults is explicitly documented on its own site as the rebrand of 'Nest': 'Nest is now Plume Vaults. Same product, same vaults, same non-custodial setup, now under the Plume brand.' It runs natively on Plume Mainnet (confirmed by DefiLlama's Plume Mainnet fee rankings listing Plume Vaults as the top fee earner), and Plume Network's native PLUME token already trades live on CoinGecko and Coinbase with an active market cap. Its own rewards programme, the Plume Nest Points Program, pays out directly in PLUME, so this pre-token leaderboard entry is in fact governed by and monetized through an already-tokenized parent chain/entity.",
   "source_urls": [
    "https://plume.org/vaults",
    "https://app.plume.org/how-it-works",
    "https://defillama.com/fees/chain/plume-mainnet",
    "https://www.coingecko.com/en/coins/plume",
    "https://plume.org/blog/meet-the-new-nest-real-yield-real-ownership",
    "https://plume.org/blog/plume-nest-points-season-1-is-ending-what-comes-next-for-nest",
    "https://plume.org/blog/now-live-real-yield-with-nest-nbasis-on-pendle",
    "https://www.bitrue.com/blog/plume-network-season-2"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "symbiotic": {
  "farm_steps": [
   "Symbiotic runs a named incentive programme called 'Symbiotic Points' (live since June 2024, now in 'Points Season 2' launched after its January mainnet core-contract deployment) -- deposit ETH or an LST into one of its 100+ vaults on Ethereum to start accruing points. Cost: $40 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Points only accrue on actively delegated collateral, not idle pre-deposit balances, per Symbiotic's own blog -- so after depositing, check the vault's delegation status on the official app and migrate from a pre-deposit vault to an actively-delegated one if needed to capture the points multiplier. Cost: about $3-5 of gas for the migration transaction. Time: 10-20 minutes.",
   "Symbiotic's real named products beyond restaking are Liquid Lane (RFQ-based T+0 liquidity for RWAs/private credit/tokenized funds), Credit (shared collateral for underwritten credit), and Insurance (underwriting backed by shared collateral) -- pick one named product line and note which vault/curator backs it in your log. Cost: no added cost beyond initial gas. Time: 10 minutes to review.",
   "Several real networks already pay native-token external rewards through Symbiotic vaults as of the 'External Rewards' launch: Hyperlane pays $HYPER, Tanssi and Cycle Network pay their own native tokens, and Spark runs an 'Overdrive' campaign pairing SPK staking with Spark Points -- pick a vault that routes to one of these and confirm the reward token on its dashboard before depositing further. Cost: $3-6 of gas to check and confirm. Time: 15-30 minutes.",
   "Make one additional qualifying action (a deposit, delegation change, or claim) on Symbiotic's own app at symbiotic.fi at least weekly, since points allocations are computed per-network pro-rata to vaults and depositors and are diluted when a network's target stake is exceeded. Cost: about $2-3 of gas per week. Time: 10 minutes a week.",
   "Hold the position through at least one full Points Season (Symbiotic has run Season 1 since June 2024 and launched Season 2 at its January mainnet deployment), since seasons -- not arbitrary 30-day windows -- are the unit Symbiotic itself uses to allocate points. Cost: capital stays locked/delegated in the vault. Time: one full points season (weeks to months, per Symbiotic's own cadence).",
   "Track points and any external token rewards only via Symbiotic's own front-end at symbiotic.fi or its public Dune dashboard referenced in its 'External Rewards Are Now Live' post -- never a third-party claim site -- and log the vault, network, and reward token (points, $HYPER, SPK, etc.) you actually earned. Cost: no fee to check; never pay to claim. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Symbiotic is an independently VC-backed shared-security/restaking protocol seeded by Paradigm and Cyber.Fund (the latter founded by Lido co-founders, but Cyber.Fund is only an investor, not Lido itself). No official source links Symbiotic's governance or token plans to any existing tokenized protocol (e.g. LDO); it runs its own 'Symbiotic Points' programme and has not yet issued a token, matching a genuine pre-token project rather than a rebrand or subsidiary of an already-tokenized entity.",
   "source_urls": [
    "https://www.paradigm.xyz/writing/symbiotic",
    "https://www.gate.com/learn/articles/paradigm-and-lido-supported-symbiotic-re-staking-protocol/3440",
    "https://blog.symbiotic.fi/external-rewards-are-now-live/",
    "https://symbiotic.fi/",
    "https://defillama.com/protocol/symbiotic",
    "https://www.coingecko.com/learn/earn-symbiotic-points-airdrop"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "rockawayx": {
  "farm_steps": [
   "No RockawayX-named points or airdrop programme was found as of this check; RockawayX is a curator, not a token issuer, so the only documented action is depositing into one of its own named vaults, e.g. the RockawayX EUROP Vault on Kamino or a RockawayX USDC vault on Morpho. Cost: $40 of capital and about $3-5 of gas depending on chain. Time: 15 minutes to set up.",
   "On Ethereum/Base, deposit into a RockawayX-curated Morpho vault such as the RockawayX USDC Yield vault (ERC4626 shares, ticker roxUSDCy) rather than a generic lending pool, since Morpho vault shares are what DefiLlama's TVL snapshot actually tracks. Cost: $40 of capital and about $4 of gas. Time: 15 minutes.",
   "On Solana, instead use the RockawayX SOL vault on Kamino Finance, which curates exposure across SOL liquid-staking-token collateral markets rather than a single pool, matching RockawayX's own 'disciplined rebalancing strategy' description. Cost: about $40 of capital and under $1 of Solana fees. Time: 10 minutes.",
   "On BNB Chain, check Lista DAO for the RockawayX-curated USDT vault feeding Pendle PT-collateral lending markets, launched April 2026 alongside Gauntlet's own Lista vaults; this is a named, citable product rather than a generic stablecoin pool. Cost: about $40 of capital and $1-2 of BNB gas. Time: 15 minutes.",
   "Hold the position across at least two of RockawayX's own TVL snapshots (DefiLlama shows this protocol's TVL moving day to day, e.g. -2.5% over the last 7 days) so activity is captured more than once before you consider unwinding. Cost: the ~$40 deposit stays locked, no added cost. Time: at least 7 days.",
   "Before withdrawing, check the vault's own dashboard on the host protocol (Morpho, Kamino or Lista) for curator fee terms, since RockawayX is explicitly a 'market-neutral' curator that takes a performance cut, not a protocol issuing its own reward token. Cost: no fee to check; only the host protocol's own performance fee applies on withdrawal. Time: 10 minutes.",
   "Log which host protocol and vault (e.g. Morpho roxUSDCy, Kamino rockawayx-sol, or Lista's RockawayX USDT PT vault) you used, since RockawayX itself runs six+ chains of curated vaults and the specific vault name is the only way to reconcile your position later. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "RockawayX is the on-chain curation arm of Rockaway Capital, a Prague-based VC/engineering firm (formerly Rockaway Blockchain Fund, founded 2018, rebranded 2022) with its own Credit Fund, VC I/II funds and Infrastructure division; it curates vaults on OTHER protocols' money markets (Morpho, Kamino, Lista DAO) rather than being a rebrand, subsidiary or sub-product of any already-tokenized protocol. No evidence tied it to an existing trading token, and RockawayX itself has never issued one.",
   "source_urls": [
    "https://www.rockawaycapital.com/en/fund/rockawayx",
    "https://www.prnewswire.com/news-releases/rockaway-blockchain-fund-rebrands-to-rockawayx-301668783.html",
    "https://forum.morpho.org/t/introducing-rockawayx-vaults-on-morpho/2214",
    "https://kamino.com/earn/lend/rockawayx-europ/vault-overview",
    "https://blog.lista.org/rockawayx-curated-pt-vaults-now-live-on-lista",
    "https://defillama.com/protocol/rockawayx",
    "https://tori-a4f37b86.mintlify.app/resources/integrations"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "hive-protocol": {
  "farm_steps": [
   "Hive Protocol's own DefiLlama page describes it as 'Stake BTC, safeguard B², and receive $B2 Tokens' -- so its one documented action is depositing BTC into this staking/security product on the BSquared (B2) chain to earn $B2, not a separate unlisted token. Cost: under $3 of gas for the first transaction. Time: 5 minutes.",
   "Bridge BTC onto BSquared (B2) chain, where Hive Protocol (rank 13, $199M TVL per the snapshot) actually runs, and use Hive's staking flow directly rather than a wrapped-asset bridge-only deposit. Cost: $35 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "No separate named points or incentive programme for Hive Protocol itself was found beyond the stake-and-earn-$B2 mechanic described on its DefiLlama listing; treat $B2 token rewards as the entire documented incentive, and watch BSquared Network's official X/docs for any new named campaign. Cost: no extra cost beyond the staking deposit. Time: 10 minutes to check official channels.",
   "Because rewards pay out in $B2 (BSquared Network's own already-traded token), check the current $B2 price and BSquared's own tokenomics page before sizing the position, since the farmed asset is liquid and sellable immediately, unlike a pre-token airdrop point. Cost: no added cost, just research time. Time: 10 minutes.",
   "Hold the BTC stake through at least one of Hive Protocol's own TVL snapshots (the manifest shows a -10.2% 7-day change, so TVL is actively shifting) to capture a full cycle of $B2 reward accrual before deciding whether to unstake. Cost: the $35 stays staked, no added cost. Time: 7 to 30 days depending on desired snapshot coverage.",
   "Log the wallet, stake date, and $B2 reward amounts paid by Hive Protocol on BSquared in a simple farm log, since the reward is already a tradeable token rather than a future airdrop claim, so the log is for P&L tracking, not a points-claim reminder. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "DefiLlama's own protocol page for Hive Protocol (chains: BSquared) describes it with the tagline 'Stake BTC, safeguard B², and receive $B2 Tokens' -- i.e. Hive is BSquared Network's own BTC-staking/security product that pays rewards directly in $B2, the token of BSquared Network (B2), which already trades on exchanges (Binance, Bybit, Gate, etc.) and has its own tokenomics and B² Hub/Mining² ecosystem. This is the same pattern as Flux Finance/ONDO: a protocol built by, and distributing, an already-listed parent chain's token rather than one of its own.",
   "source_urls": [
    "https://defillama.com/protocol/hive-protocol",
    "https://altfins.com/crypto-screener/b2-bsquared_network",
    "https://www.bitrue.com/blog/alwhat-is-bsquared-network-tokenomics",
    "https://getblock.io/marketplace/projects/bsquared/"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "r25": {
  "farm_steps": [
   "R25's own site brands itself a vault-infrastructure layer ('On-chain Vault Infrastructure for the Next Generation of Finance') with 'R25 Studio' for curators; its real deposit asset is rcUSD, a USDC-backed stablecoin, with rcUSDp as the staked yield-bearing receipt. Cost: under $3 of gas for the first transaction. Time: 5 minutes.",
   "No single named points/airdrop programme (e.g. no 'R25 Points') was found as of this check. R25's documented incentive is a vault-level 'launch incentive campaign' that boosted Axil Prime Credit's (APC) advertised ~14.3% APY on Pharos, not a token-airdrop points ledger. Cost: $35 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Deposit into R25's actual named products: Axil Prime Credit (APC), a 3-month USDC vault on Pharos targeting ~14.3% yield from emerging-market consumer credit, or stake rcUSD into rcUSDp on Sui, which is the exact pool DefiLlama uses to compute R25's TVL. Cost: $35 to $50 minimum deposit plus about $4 of gas. Time: 15 to 20 minutes.",
   "R25 runs on Pharos, Sui, and Polygon (its first EVM partner for rcUSD+); confirm the chain matches the vault you chose (APC is Pharos-only) before bridging funds, since the same rcUSD branding appears across more than one chain. Cost: about $3 to $6 of gas for the extra bridging step. Time: 15 to 30 minutes.",
   "Hold the Axil Prime Credit position for its full stated 3-month vault term (not an arbitrary 30-day rule) since APC is structured as a fixed 3-month USDC vault with a subscription cap, and early exit before that term is not how the product is designed to pay out. Cost: the deposited capital stays locked for the vault's term. Time: about 3 months.",
   "Check R25's real app surfaces -- its site at r25.xyz, its Binance Wallet DeFi listing as 'the first RWA Curator Partner,' and its Utila/Yield.xyz institutional gateway -- for any future reward or token announcement, rather than assuming one exists today. Cost: no cost to check. Time: 10 minutes.",
   "Log the vault name (APC or rcUSD/rcUSDp), chain (Pharos, Sui or Polygon), deposit date and the 3-month APC maturity date in a farm log, since R25's own DefiLlama TVL snapshot cadence is daily and the APC product itself resolves on a fixed 3-month clock. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "R25 is described by Investing.com/Yahoo Finance as tracing 'its origins to Ant Financial's protocol development' and as 'Ant Group-backed,' but Ant Group/Ant Financial has no publicly tradeable crypto token of its own -- the ANT ticker on exchanges belongs to unrelated projects (Aragon, tokenized Anthropic stock, meme coins), none of which are issued by or governed by Ant Group. R25's own site (r25.xyz) and Chainlink/DefiLlama profiles describe it as an independent on-chain vault-infrastructure protocol (rcUSD/rcUSDp, R25 Studio, Axil Prime Credit) with no parentProtocol link to any already-trading token found in good-faith searching, so it reads as a genuine not-yet-tokenized project despite the Ant-linked corporate lineage.",
   "source_urls": [
    "https://r25.xyz/",
    "https://uk.finance.yahoo.com/news/exclusive-ant-group-backed-r25-122007894.html",
    "https://defillama.com/protocol/r25",
    "https://www.chainlinkecosystem.com/ecosystem/r25",
    "https://thefintechtimes.com/r25-brings-tokenised-consumer-credit-vault-to-binance-wallet/",
    "https://www.binance.com/en-AE/square/post/345379681919089",
    "https://utila.io/blog/secure-access-to-apc-rwa-vault-utila-r25",
    "https://www.coingecko.com/en/coins/aragon",
    "https://finance.yahoo.com/markets/crypto/articles/own-buy-ant-onchain-205657278.html",
    "https://www.theblock.co/news/markets/2025-11-13-r25-launches-yield-bearing-rwa-stablecoin-protocol-polygon-378646"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "hyperithm": {
  "farm_steps": [
   "No named points, rewards, or incentive programme for Hyperithm itself was found as of this check (searches on Hyperithm's own site and docs, plus third-party airdrop trackers, turned up nothing); the only documented action is depositing into one of its named Morpho vaults, e.g. Hyperithm USDC Apex or Hyperithm cbBTC Apex. Cost: under $3 of gas to check. Time: 10 minutes to research.",
   "Deposit into the Hyperithm USDC Apex vault on Morpho, deployed on Ethereum and also on Monad, which Hyperithm curates as a third-party risk manager allocating to isolated lending markets. Cost: $50 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Alternatively deposit into the Hyperithm USDC Apex Vault on Kamino Finance on Solana, Hyperithm's named cross-chain curator product that launched with about 6.77% APY on USDC at inception. Cost: $50 of capital and under $1 of Solana fees. Time: 10 minutes to set up.",
   "If you hold XRP, note Hyperithm is the named risk curator (not the issuer) for Midas' mXRP product on the XRPL EVM via Axelar; mXRP is Midas' token, so farming it credits Midas and Axelar, not a future Hyperithm token. Cost: no cost unless you bridge XRP. Time: 5 minutes to note.",
   "Hold the Apex vault position through at least one full epoch of DefiLlama's TVL snapshot cadence used on this board (the listing already shows 543 days of age and a -4.4% 7-day TVL change) so your deposit is captured in more than one snapshot. Cost: capital stays deposited, no extra cost. Time: at least 30 days.",
   "Check vault performance only from the curator dashboard on app.morpho.org or kamino.com (not a third-party aggregator) before withdrawing, since Hyperithm publishes its own risk notes and allocation history per vault there. Cost: no fee to check. Time: 10 minutes.",
   "Log the wallet, vault name (Apex or Core, and which chain), deposit date, and the fact that no Hyperithm-specific rewards programme existed as of this check, so you can revisit if Hyperithm later announces one on hyperithm.com. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Hyperithm Co., Ltd. is an independently founded (January 2018, Tokyo/Seoul) digital asset manager backed by Coinbase Ventures, Hashed, Samsung Next and Kakao Investment, with its own regulated fund business (e.g. Hyperithm Digital Asset Quant Fund) separate from any already-tokenized protocol. It acts as a third-party risk curator for other protocols' vaults (Morpho 'Apex'/'Core' vaults, Kamino Finance, and Midas' mXRP), but curating someone else's vault is not ownership or rebranding, and no evidence ties Hyperithm itself to an existing token or parent chain.",
   "source_urls": [
    "https://www.hyperithm.com/",
    "https://www.hyperithm.com/about",
    "https://kamino.com/earn/lend/hyperithm-usdc-apex/vault-overview",
    "https://app.morpho.org/ethereum/vault/0xCdbe4A5B5bAd2BC04492052Df2F881B5727d034d",
    "https://app.morpho.org/ethereum/vault/0x0229dB3921dE71CFa43Cfe9fb6A87b403647A9ae/hyperithm-usdc-core",
    "https://www.axelar.network/blog/mxrp-institutional-yield",
    "https://blockchainreporter.net/midas-partners-with-hyperithm-and-axelar-to-launch-mxrp-for-defi-yield/",
    "https://solanacompass.com/news/kamino-finance-adds-hyperithm-as-curator-for-new-usdc-apex-vault-on-solana",
    "https://defillama.com/protocol/hyperithm"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "k3-capital": {
  "farm_steps": [
   "No named points or token-incentive programme for K3 Capital was found as of this check (Nov 30, 2026 [post-snapshot check]) across its site, GitHub, or partner announcements — the only documented action is depositing into one of its own curated vaults, such as the sBOLD vault on Ethereum (built on Liquity's BOLD stablecoin) or the Institutional Yield Vault on Monad (AUSD-denominated, with Galaxy/Accountable). Cost: $0, research only. Time: 15 minutes to read K3 Capital's own docs and recent announcements.",
   "Note that K3 Capital's sBOLD vault on Ethereum was exploited on Nov 18, 2026 [post-snapshot check] for about $3.43M via a missing-input-validation bug in its swap function; K3 Capital publicly offered a 15% bounty for returned funds. Avoid depositing new capital into sBOLD specifically until K3 Capital confirms the vault is remediated and re-audited. Cost: $0, due-diligence only. Time: 10 minutes to check K3 Capital's incident updates.",
   "If you still want on-chain exposure, deposit a small amount into K3 Capital's Institutional Yield Vault on Monad (the Galaxy/Accountable single-borrower vault using AUSD) rather than the compromised sBOLD vault, and record the vault address and tx hash. Cost: $40 of capital and about $3 of gas on Monad. Time: 15 minutes to deposit and confirm.",
   "Track K3 Capital's own TVL snapshot, which DefiLlama records daily (e.g. $171.95m on Nov 30, 2026 [post-snapshot check], down from an all-time high of $1.469b on Oct 15, 2025); check back at least once over that same daily cadence to see if your position is still reflected before assuming any future reward eligibility. Cost: $0, just checking the dashboard. Time: 5 minutes per check.",
   "Hold the position for at least 30 days — longer than K3 Capital's own daily TVL snapshot cycle — so your deposit shows up in more than one recorded TVL snapshot, since that history is the only on-chain record of participation absent any announced rewards programme. Cost: capital stays deposited, no extra cost. Time: 30 days.",
   "Before withdrawing, check K3 Capital's own channels (its site k3.capital, its GitHub org K3-Capital, or its named partner pages like Accountable's blog) directly for any newly announced token, airdrop, or points programme rather than trusting a third-party aggregator claiming eligibility. Cost: $0 to check, never pay a fee to claim. Time: 10 minutes.",
   "Log the wallet address, deposit date, vault name (sBOLD vs. Institutional Yield Vault), chain (Ethereum vs. Monad), and tx hashes, since K3 Capital currently runs no named points programme and this log is your only record if one is announced later. Cost: $0, just the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "K3 Capital is an independent on-chain asset/risk-management firm founded by Kiril Nikolov, operating since 2021 with its own domain (k3.capital), GitHub org, and ~$570M+ in managed delta-neutral strategies; DefiLlama lists it as a standalone Risk Curators protocol with no parentProtocol peer among tokenized projects. Its named products (the sBOLD vault built on Liquity's BOLD, the Institutional Yield Vault with Galaxy/Accountable on Monad, and the gAUSD tokenized fund share) are its own, not a sub-brand of an already-tokenized protocol like Euler, Midas, Liquity or Galaxy, which are merely partners/integrations. No evidence of a rebrand, subsidiary link, or governance tie to an existing token was found.",
   "source_urls": [
    "https://defillama.com/protocol/k3-capital",
    "https://www.k3.capital",
    "https://github.com/K3-Capital",
    "https://www.chainlinkecosystem.com/ecosystem/k3-capital",
    "https://markets.businessinsider.com/news/stocks/k3-capital-extends-a-credit-facility-to-galaxy-through-accountable-s-vault-infrastructure-on-monad-1036366966",
    "https://www.kucoin.com/news/flash/k3-capital-launches-institutional-yield-vault-with-galaxy-and-accountable-on-monad-network",
    "https://tokenterminal.com/explorer/projects/k3capital/gausd",
    "https://www.certora.com/blog/provable-sbold-exploit-leftover-approval-attack",
    "https://www.binance.com/de/square/post/11-19-2026-k3-capital-details-sbold-theft-recovery-plan-offers-15-bounty-389996093966937"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "lightning-network": {
  "farm_steps": [
   "No named points or token rewards programme for 'Lightning Network' itself was found as of this check -- Lightning Labs' own products page (lightning.engineering) lists Taproot Assets, Pool, Loop and the Lightning Network Daemon (LND), none advertising a points system. Cost: no cost to verify. Time: 10 minutes to check.",
   "The one documented action is opening a real payment channel and routing Bitcoin sats through it on the Bitcoin base chain, which is the only chain DefiLlama credits with this protocol's $218M TVL. Cost: $35-$50 of capital plus on-chain funding fee. Time: 20 minutes to open a channel.",
   "Use Lightning Labs' own LND node software or Pool (their liquidity marketplace) to lease or provide channel liquidity rather than a generic placeholder wallet, since Pool is a named, real Lightning Labs product for exactly this. Cost: $50-$100 of channel liquidity. Time: 30 minutes to set up a Pool account.",
   "Track node and channel health on a real public dashboard such as Amboss or 1ML (both index real Lightning nodes), not a generic 'protocol dashboard', since Lightning Network has no in-house analytics page of its own. Cost: free to check. Time: 10 minutes a week.",
   "Route at least a few real payments weekly to earn routing fees, the network's only native yield mechanic (there is no token emission); DefiLlama's TVL for Lightning Network was down 10.1% over the last 7-day snapshot, so check fee income against that volatility. Cost: about $2-$5 of routed value and fees per week. Time: 15 minutes a week.",
   "Because Lightning Labs is a privately held, VC-funded company (Series B, $70M, 2022) with no announced equity or token sale, do not pay anyone claiming to pre-sell a 'Lightning Network token' -- watch only Lightning Labs' own engineering blog for any future announcement. Cost: no cost, just vigilance. Time: 5 minutes a week to check the blog.",
   "Log the channel open date, routed payments, and fee income earned in a farm log, keeping the position open past the next few weekly DefiLlama TVL snapshots so activity is captured in more than one before deciding whether to unwind. Cost: nothing but time. Time: 5 minutes to log, 30+ days held."
  ],
  "verification": {
   "reasoning": "Lightning Network is an open Bitcoin Layer-2 payment protocol (BOLT spec) with no governing company, foundation, or official token; multiple sources confirm 'no governing body, no token, and no foundation with binding authority'. The principal company behind its reference implementation, Lightning Labs, is a private VC-funded firm (Series B, $70M, 2022) with no public stock or crypto token and no announced token plans. A token called 'LNT' (Lightning Network Token) surfaced in web searches, but it is an unrelated third-party Ethereum-based community project (btclnt.com) with no organizational tie to Lightning Labs or the Lightning Network protocol itself, so it does not establish a parent-protocol relationship.",
   "source_urls": [
    "https://en.wikipedia.org/wiki/Lightning_Network",
    "https://www.spark.money/tools/bitcoin-l2-governance-comparison",
    "https://lightning.engineering/products",
    "https://pitchbook.com/profiles/company/226768-42",
    "https://www.crunchbase.com/organization/lightning/company_financials",
    "https://settervc.com/company/lightning-labs",
    "https://iq.wiki/wiki/lnt",
    "https://defillama.com/protocol/lightning-network"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "lofty": {
  "farm_steps": [
   "Lofty tokenizes fractional shares (from $50) of real U.S. rental properties held in Wyoming LLCs, all tracked on Algorand; open an account at lofty.ai and fund an Algorand-compatible wallet before browsing its 100+ property marketplace. Cost: under $5 of gas to set up an Algorand wallet. Time: 15 minutes to create account and wallet.",
   "Buy at least $50 of fractional shares in one active listing on Lofty's own marketplace (single-family, multi-family, vacation or commercial rentals across roughly 40 U.S. markets) so you hold a real tokenized property position, not a placeholder asset. Cost: $50 of capital plus about $2 of Algorand gas. Time: 10 minutes to complete a purchase.",
   "Opt into Lofty's named 'Property Offer Rewards' programme: place a buy or sell limit order near the midpoint on a currently-rewarded property listed on the lofty.ai/lp-rewards page; no separate opt-in is required beyond placing the order itself. Cost: no extra fee beyond the order's own capital. Time: 5 minutes to place a qualifying limit order.",
   "Keep the limit order funded (not card-backed) so it stays eligible: Lofty samples the order book roughly every 2 minutes and pays USD rewards straight to your Lofty wallet automatically at 5 minutes past every hour, with no manual claim step. Cost: no added cost; rewards accrue hourly on-chain. Time: ongoing, checked in 2 minutes a day.",
   "Collect daily rental income distributions, which Lofty pays into investor accounts roughly once a day when a held property is producing rent, separate from the hourly LP rewards pool. Cost: no added cost; income comes from your existing position. Time: 2 minutes a day to check rent payouts.",
   "There is no LOFTY crypto token and no public evidence Lofty is a rebrand or subsidiary of another tokenized protocol (it is an independent, Y Combinator-backed company founded in 2018); watch lofty.ai's own blog and the Algorand Foundation governance forum for any future token or incentive announcement rather than assuming one. Cost: no cost to monitor official channels. Time: 5 minutes a week to check for updates.",
   "Log the property you bought into, the wallet address, the dates of each LP-rewards snapshot payout and rent distribution, and the lofty.ai/lp-rewards dashboard reading, so the position can be tracked across Lofty's own hourly and daily payout cadences. Cost: no cost, just record-keeping. Time: 5 minutes to log."
  ],
  "verification": {
   "reasoning": "Lofty is an independent, Y Combinator-backed company founded in 2018 by Jerry Chu, Max Ball and Mark Keane that built its own fractional U.S. real-estate tokenization marketplace on Algorand; no public source ties it to any already-tokened protocol, and a search for a 'Lofty parent company/subsidiary' relationship turned up only an unrelated Australian hotel-acquisition firm of the same name. No LOFTY crypto token exists; the project's only crypto-native incentive found is an Algorand Foundation governance grant ('GP11 DeFi Rewards: Lofty') paid in ALGO, which is an ecosystem grant to Lofty, not evidence Lofty is secretly another protocol.",
   "source_urls": [
    "https://algorand.co/case-studies/lofty-transform-real-estate-industry",
    "https://www.lofty.ai/lp-rewards",
    "https://www.lofty.ai/how-it-works",
    "https://www.lofty.ai/blog/is-lofty-legit",
    "https://forum.algorand.co/t/gp11-defi-rewards-lofty/11405",
    "https://www.ycombinator.com/launches/LGz-lofty-the-nasdaq-for-real-estate"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "b14g": {
  "farm_steps": [
   "b14g runs its self-custodial BTC restaking via the Merge Marketplace, where BTC stakers create orders that CORE holders fill to unlock dual-staking boost tiers; open an order there at app.b14g.xyz rather than a generic 'stake' button. Cost: $40 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "b14g issues dualCORE, its own liquid auto-compounding receipt token for the BTC+CORE dual-stake position (trades on CoinGecko as DUALCORE); hold the dualCORE receipt rather than letting it sit unclaimed in the app. Cost: no extra cost beyond the initial stake. Time: 5 minutes to confirm receipt.",
   "No named points or rewards programme (no 'Season 1' or airdrop points system) is documented on b14g's own Medium or docs.b14g.xyz as of this check; the only confirmed mechanic is dual-staking yield plus the dualCORE receipt, so do not assume a points campaign exists. Cost: nothing extra to verify this. Time: 10 minutes to check docs.b14g.xyz and the b14g Medium.",
   "b14g suffered a 97M CORE exploit on Oct 31, 2026 and opened a weekly claims portal for the 68.15M CORE repayment plan; before restaking, check that portal and b14g's own status updates, since funds were paused and are being returned in tranches. Cost: no fee to check the claims portal. Time: 10 minutes.",
   "Make one more qualifying action directly in the Merge Marketplace or an Observer Node delegation at least weekly, since b14g's TVL swings fast (it fell from $349m ATH to about $132m by Nov 30, 2026 [post-snapshot check]), so inactive positions are easy to lose track of. Cost: about $2-5 of gas a week. Time: 10 minutes a week.",
   "Hold the Merge Marketplace position for at least 30 days, longer than a single DefiLlama daily UTC TVL snapshot, so this specific order shows up as sustained activity rather than a one-day deposit-withdraw. Cost: the $40 stays staked. Time: 30 days.",
   "Log the wallet, the order ID from the Merge Marketplace, the dualCORE balance, and the b14g claims-portal status in a farm log, since the CORE exploit repayment is still tranche-based and worth tracking separately from any future reward. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "b14g is an independently branded Bitcoin restaking dApp (own site app.b14g.xyz, docs.b14g.xyz, @b14g_network Twitter, Discord, Telegram) that is built on top of the Core blockchain the same way many third-party dApps integrate with Core (CertiK, RootData and CoreDAO's own ecosystem posts treat it as a separate project, not an official CoreDAO product). Its only trading token, dualCORE, is a liquid-staking receipt for its dual-stake vault (comparable to stETH), not a governance/equity token of b14g itself, so it does not match the 'secretly already tokenized parent' pattern. No evidence of a parent company, acquisition, or rebrand linking b14g to any other already-tokenized protocol was found.",
   "source_urls": [
    "https://defillama.com/protocol/b14g",
    "https://medium.com/b14g/beyond-core-dual-staking-3df268fdb7af",
    "https://medium.com/b14g/dualcore-dual-staking-rewards-51793c9748a3",
    "https://skynet.certik.com/projects/b14g",
    "https://ja.rootdata.com/projects/detail/b14g?k=MTQ2ODQ%3D",
    "https://www.coingecko.com/en/coins/b14g-dualcore",
    "https://econotimes.com/b14g-Opens-Weekly-Claims-for-68-15-Million-Core-CORE-Repayment-Plan-1777807",
    "https://thedefiant.io/news/defi/b14g-s-recorded-tvl-nearly-halved-to-135m-by-nov-24"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "lagoon": {
  "farm_steps": [
   "Lagoon (built by Hopper Labs) is ERC-7540 vault infrastructure with no points/rewards programme named on lagoon.finance as of this check -- the only documented action is depositing into one of its 82+ live vaults, such as RockSolid rETH Vault or Gami USDC, and watching Lagoon's own X/Twitter for any future incentive announcement. Cost: under $3 of gas to check the site and connect a wallet. Time: 10 minutes.",
   "Deposit into Tulipa USDC, a named Tulipa Capital-curated vault on Lagoon that showed an 8.5% 30D net APR and $8.7M deposited on lagoon.finance; this is a real, named product, not a placeholder pool. Cost: $35 of capital and about $4 of gas on Ethereum. Time: 15 minutes to set up.",
   "Alternatively deposit into 9Summits Flagship ETH or DAMM ETH Algo Fund, two other named curator vaults on Lagoon (curators 9Summits and DAMM Capital), to diversify which curator strategy you are exposed to rather than relying on one. Cost: $35 of capital and about $3-5 of gas. Time: 15 minutes.",
   "Check Lagoon's own vault dashboard for NAV, 30D Net APR and the curator's strategy notes before committing more; Lagoon reports it has distributed $2.6M+ in fees and has 15,000+ unique depositors, so the vault you choose should show real deposited-TVL and APR figures, not estimates. Cost: no extra cost, just time to read. Time: 15 to 20 minutes.",
   "Hold the vault shares for at least one full calendar month, since DefiLlama's own Lagoon TVL history is tracked in UTC daily and monthly snapshots (e.g. Oct 31, 2026: $157.43m to Nov 30, 2026 [post-snapshot check]: $149.39m), so a position spanning a full month-end-to-month-end period is counted in more than one public snapshot. Cost: the $35 stays deposited; no added cost. Time: about 30 days.",
   "When withdrawing, use Lagoon's ERC-7540 asynchronous request-based redemption flow directly on lagoon.finance (deposits/withdrawals are request-then-settle, not instant), rather than any third-party aggregator claiming to speed up or unlock the withdrawal. Cost: about $3-6 of gas for the redemption request and claim. Time: 10 to 15 minutes, settlement may take longer.",
   "Log the vault name (e.g. Tulipa USDC or RockSolid rETH Vault), the curator, the chain used, deposit/withdrawal transaction hashes and dates, since Lagoon itself has no token or points page to track this for you -- only its own vault-level NAV and fee data on lagoon.finance and DefiLlama. Cost: nothing but the time to write it. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Lagoon (lagoon.finance) is ERC-7540 tokenized vault infrastructure built by Hopper Labs (github.com/hopperlabsxyz), confirmed by Nethermind's audit writeup and an Arbitrum Foundation grant report describing 'Lagoon Finance (built by Hopperlabs)'. Searches for a Hopper Labs token, parent-company token, or any pre-existing tokenized entity behind Lagoon turned up no evidence -- other protocols (Usual Money, Flint) build vaults ON TOP of Lagoon as infrastructure, but that makes them Lagoon's customers, not the reverse, and no already-trading token was found for Lagoon or Hopper Labs itself.",
   "source_urls": [
    "https://lagoon.finance/",
    "https://defillama.com/protocol/lagoon",
    "https://github.com/hopperlabsxyz/lagoon-v0",
    "https://github.com/hopperlabsxyz",
    "https://nethermind2023.webflow.io/blog/securing-lagoons-asynchronous-erc-7540-vaults-as-the-protocol-scaled-from-v1-to-v5",
    "https://forum.arbitrum.foundation/t/grant-report-decentralized-permissionless-asset-management-framework/28717"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "clearstar": {
  "farm_steps": [
   "Clearstar runs no proprietary 'Clearstar points' programme as of this check; rewards instead come from Merkl-powered campaigns on its named Morpho vaults (e.g. Clearstar Core USDC, Clearstar cbAssets V2). Deposit into one of these vaults on Base or Katana and watch clearstar.xyz for any future named programme announcement. Cost: $40 of capital and about $3-5 of gas. Time: 15 minutes to set up.",
   "Pick a real, named product: the Clearstar Reactor USDT V2 vault on Katana or the Clearstar Fusion vault on Base (ETH, via Euler), both documented on Morpho's campaign pages, rather than an unnamed generic pool. Cost: $35-50 of capital and about $2-4 of gas. Time: 15-20 minutes.",
   "If you hold XRP, use earnXRP, the XRP-denominated yield vault Clearstar co-built with Upshift and Flare, instead of a generic lending pool, since this is Clearstar's own named product on the Flare chain. Cost: $30 of XRP and under $1 of Flare gas. Time: 10-15 minutes.",
   "Check Clearstar's own VALIS risk-intelligence platform notes and its published APB risk ratings on clearstar.xyz before depositing, since Clearstar's stated job is curating which Morpho, Euler or IPOR markets a vault allocates to. Cost: no cost, just reading time. Time: 10-15 minutes.",
   "Make one more qualifying deposit or claim on your chosen Clearstar vault weekly; any active Merkl campaign on that vault (visible at campaigns.morpho.org) is the only confirmed reward mechanism found, not a Clearstar-branded token. Cost: about $2-3 of gas per week. Time: 10 minutes a week.",
   "Hold the position at least 30 days, longer than the 7-day TVL change window DefiLlama tracks for Clearstar (-10.1% at last snapshot), so your activity spans multiple TVL snapshots rather than one noisy week. Cost: capital stays deposited, no extra cost. Time: 30 days.",
   "Before withdrawing, claim any Merkl rewards only from campaigns.morpho.org or clearstar.xyz directly, and log the vault name (Clearstar Core, Reactor, Fusion, cbAssets or earnXRP), chain and dates, since no separate Clearstar rewards dashboard exists today. Cost: no fee to check or claim. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Clearstar Labs (founded 2022, Swiss) originated to serve DeFi yield to clients of Clearsight Investments AG, a traditional Swiss registered investment adviser founded in 2008 with no crypto token of its own; no evidence links Clearstar to any already-tokenized crypto protocol as a rebrand, subsidiary, or sub-product. Searches for a Clearstar/Clearsight token, parent-protocol disclosure, or rebrand history found none, so this looks like a genuine pre-token curator rather than a hidden extension of an existing tokenized project.",
   "source_urls": [
    "https://clearstar.xyz/",
    "https://forum.morpho.org/t/introducing-clearstar-labs/1614",
    "https://forum.summer.fi/t/rfc-include-clearstar-curated-vaults-as-new-sources-of-yield-for-the-current-vault-products/453",
    "https://www.alchemy.com/dapps/clearstar",
    "https://www.privateequityinternational.com/institution-profiles/clearsight-investments.html",
    "https://www.moneyhouse.ch/de/company/clearsight-investments-ag-3979167361",
    "https://flare.network/news/earnxrp-launches-on-flare-the-first-xrp-denominated-yield-product",
    "https://forum.morpho.org/t/announcing-clearstar-openeden-usdc-vault-exclusive-collaboration-boosted-rewards/1615",
    "https://campaigns.morpho.org/opportunities/6060587376943257287",
    "https://campaigns.morpho.org/opportunities/1628037327786300595"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "saturn": {
  "farm_steps": [
   "Saturn runs its own named points programme: Season 1 was called Gravity Points (ended Aug 8, 2026) and Season 2, called Orbital Points, runs Aug 9 to Dec 8, 2026 (or until Saturn's TVL hits $1B). Go to app.saturn.credit and connect a fresh wallet to start earning Orbital Points. Cost: under $3 of gas to connect and approve. Time: 10 minutes.",
   "Swap USDC for Saturn's own stablecoin, USDat, on app.saturn.credit. USDat is Saturn's non-yielding dollar token backed by tokenized Treasuries; simply holding it earns a 5x Orbital Points multiplier per Saturn's published Season 2 rates. Cost: $40 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Stake USDat into sUSDat, Saturn's yield-bearing vault token whose return is routed through Strategy's STRC preferred stock via Ondo's tokenized STRCon. Holding sUSDat earns a 1x Orbital Points multiplier (lower than plain USDat, but adds real yield exposure). Cost: about $3 of gas; no extra capital if converting the existing $40. Time: 10 minutes.",
   "For higher points, deposit the USDC/USDat or USDC/sUSDat pair into Saturn's listed Curve pool, which Saturn's own Season 2 multiplier table pays at 25x Orbital Points, the richest rate Saturn publishes. Cost: about $5 to $8 of gas for the LP deposit. Time: 20 minutes.",
   "Keep the position open through Saturn's own Season 2 end date of December 8, 2026 (or the announced STRN token-generation event, whichever comes first per the Saturn Foundation's own September 25, 2026 statement), since points accrue continuously until that snapshot. Cost: the ~$40 stays deposited; no added cost. Time: up to the Dec 8, 2026 snapshot (about 8 days from today).",
   "When Saturn opens STRN claim registration, use only the official claim.saturn.credit page (confirmed by airdrops.io as Saturn's listed registration site) to confirm your wallet -- never a third-party link asking for a fee or seed phrase. Cost: no fee to register; never pay to claim. Time: 10 minutes.",
   "Log your wallet address, deposit/stake/LP transaction hashes, and your Orbital Points balance from Saturn's own app dashboard, since Season 2 points (not a flat deposit) determine the STRN allocation at snapshot. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Saturn is a standalone team (co-founder Kevin Li, ex-Artemis/M31 Capital) that raised an $800K angel round from YZi Labs and Sora Ventures to build its own dual-token system, USDat and sUSDat, and has announced its own STRN token with a Q4 2026 TGE target via the Saturn Foundation. It partners with Ondo Finance (whose tokenized STRCon backs the sUSDat yield product) and uses Strategy's STRC as an underlying yield source, but these are commercial/collateral partnerships and investments, not evidence Saturn is Ondo's or Strategy's own product, a rebrand, or a subsidiary -- no source found describes Saturn as governed by or belonging to an already-tokenized protocol.",
   "source_urls": [
    "https://defillama.com/protocol/saturn",
    "https://www.theblock.co/press-releases/saturn-raises-800k-from-yzi-labs-and-sora-ventures-to-build-usdat-a-11-yield-bearing-stablecoin-protocol-backed-by-michael-saylors-digital-credit-385808",
    "https://saturn.credit/",
    "https://usethebitcoin.com/airdrop/saturn-airdrop-guide/",
    "https://www.kucoin.com/blog/saturn-partners-with-ondo-to-bring-institutional-tokenized-assets-into-strc-structured-products",
    "https://airdrops.io/saturn-credit/",
    "https://www.kucoin.com/news/flash/saturn-plans-tge-in-q4-2026-allocates-up-to-5-supply-for-second-season"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "tori-finance": {
  "farm_steps": [
   "Tori Finance's own named rewards programme is 'Cores': Cores accrue at 30 per dollar per day (doubled during the pre-deposit phase) for holding trUSD or staking strUSD on Ethereum. Earn Cores by acquiring trUSD and staking into strUSD on the official app at tori.finance. Cost: $50 of capital and about $5-8 of gas on Ethereum. Time: 20 minutes to swap and stake.",
   "Swap USDC or USDT for trUSD, Tori's synthetic dollar backed by delta-neutral carry trades (money-market and equity arbitrage positions), not fiat reserves. This is the first qualifying action the Cores programme tracks. Cost: $50 of USDC/USDT and about $3 of gas. Time: 10 minutes.",
   "Convert trUSD to strUSD (the ERC-4626 staked receipt whose exchange rate rises as strategies earn) in a single transaction, since staking is one of the two explicit Cores-accruing actions named in Tori's own docs. Cost: about $2-4 of gas, no protocol fee to stake. Time: 5 minutes.",
   "If still inside the original pre-deposit window's mechanics, note Tori's pre-deposit vault carried a documented $50M cap, waived fees and a 30-day hard lock-up; otherwise hold strUSD through at least one of HT Digital's weekly signed reserve letters so your position overlaps a verifiable transparency cycle. Cost: no added cost beyond the $50 already staked. Time: 30 days minimum to match Tori's own lock/letter cadence.",
   "Optionally deposit into the RockawayX-curated 'Tori Ecosystem Vault' if still live and listed in-app, since RockawayX is named in Tori's own docs as the independent party sampling proof-of-reserves for that specific vault. Cost: variable, at least the gas for an extra deposit (~$3). Time: 10 minutes to check and deposit if available.",
   "When ready to exit, request unstaking from strUSD back to trUSD and expect Tori's own stated 7-day cooldown while cash moves from institutional custodians back on-chain; swapping at market price instead skips the cooldown but forgoes queued Cores. Cost: no fee for the cooldown path, small slippage if swapping instead. Time: 7-day cooldown or immediate market swap.",
   "Log the wallet, trUSD/strUSD transaction hashes, and dates against Tori's own Cores dashboard in the app, since no separate token has been announced for Tori as of this check -- only the Cores points programme exists publicly. Cost: no cost, just the record-keeping. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Tori Finance is operated by Tori Labs (Cayman Islands), founded by Samed Duzcay, and backed by investors such as ScaleX Ventures and Delphi Digital -- these are funding/advisory relationships, not a parent-protocol link. No evidence of a rebrand, subsidiary relationship, or 'built by the team behind an already-tokenized protocol' pattern was found; it issues its own synthetic dollar trUSD/strUSD and runs its own unlaunched 'Cores' points programme rather than being governed by another project's existing token.",
   "source_urls": [
    "https://docs.tori.finance/",
    "https://tori.finance/",
    "https://www.iq.wiki/en/wiki/tori-finance",
    "https://coinlaunch.space/projects/tori-finance/",
    "https://www.scalexventures.com/companies/tori",
    "https://thedefiant.io/news/press-releases/tori-brings-institutional-trades-on-chain-fills-50m-before-launch",
    "https://airdrops.io/tori-finance/",
    "https://www.bitrue.com/blog/tori-finance-cores-airdrop-season-1-pre-deposit"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "galaxy-curation": {
  "farm_steps": [
   "Galaxy Curation (branded 'Galaxy Curator') runs vault curation on Morpho across Arc and Ethereum, plus Kamino vaults on Solana; set up a fresh wallet funded only for this, since the real named vaults (Galaxy USDC, Galaxy EURC, Galaxy WETH Quality) are on curation.galaxy.com and app.morpho.org/curator/galaxy. Cost: under $3 of gas for the first transaction. Time: 10 minutes.",
   "Deposit into the Galaxy USDC Vault on Arc (listed live at curation.galaxy.com/vaults/usdc-arc), one of Galaxy's 'Quality' tier vaults built for capital preservation using blue-chip Morpho markets. Cost: $30 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "As an alternative or addition, deposit into the Galaxy EURC Vault (curation.galaxy.com/vaults/eurc-arc) or an 'Enhanced' tier vault like Galaxy USDC Enhanced, which trades the Quality tier's blue-chip-only collateral for exposure to restaking tokens and Pendle/Ethena products for higher yield. Cost: $20 to $30 of capital and about $4 of gas. Time: 15 minutes.",
   "No named points or token-incentive programme was found for Galaxy Curation as of this check -- its only documented action is depositing into its own Morpho- or Kamino-curated vaults for the posted APY; watch galaxy.com/newsroom and curation.galaxy.com for any future rewards announcement before assuming one exists. Cost: no extra cost beyond the deposit already made. Time: 5 minutes to check.",
   "Make at least one more deposit, withdrawal or vault-switch action on Galaxy Curation itself weekly, since DefiLlama's board tracked this protocol with an 11.2% 7-day TVL swing, meaning on-chain activity here is visible on a roughly weekly cadence. Cost: about $2 to $4 of gas a week. Time: 10 minutes a week.",
   "Hold the Galaxy USDC or EURC vault position for at least 60 days, well past the 7-day TVL-change window DefiLlama already reports for this protocol, so your activity shows up across several of those weekly snapshots rather than just one. Cost: the $30 to $50 stays deposited. Time: 60 days.",
   "Before withdrawing, check your position directly on curation.galaxy.com or app.morpho.org/curator/galaxy (never a third-party claim site), then log the wallet, vault name (Galaxy USDC/EURC/USDT), chain (Arc, Ethereum or Solana) and dates for your own record. Cost: no fee to check, never pay to claim. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Galaxy Curation (publicly branded 'Galaxy Curator') is confirmed by Galaxy Digital's own newsroom and by DefiLlama's protocol page to be Galaxy Digital's (Nasdaq: GLXY) institutional vault-curation business built on Morpho and Kamino. However GLXY is Nasdaq-listed equity, not a DeFi governance/utility crypto token -- CoinGecko explicitly states GLXY tokens are 'currently unavailable to trade on exchanges' in the crypto sense, and SEC filings describe 'tokenized GLXY' as simply an on-chain wrapper of the same stock, issued via Superstate/Robinhood/Kraken. This differs from the excluded examples (ApeX Omni/APEX, Flux/ONDO), where the parent entity's token is a bona fide already-trading crypto-native token; no such crypto-native parent token exists for Galaxy Curation, so it looks like a genuine pre-token DeFi product rather than a disguised rebrand of an already-tokenized protocol.",
   "source_urls": [
    "https://defillama.com/protocol/galaxy-curation",
    "https://www.galaxy.com/newsroom/galaxy-launches-institutional-vault-curator",
    "https://www.galaxy.com/curation",
    "https://app.morpho.org/curator/galaxy",
    "https://www.galaxy.com/newsroom/galaxy-curation-adds-two-institutional-vaults-on-kamino",
    "https://curation.galaxy.com/vaults/usdc-arc",
    "https://curation.galaxy.com/vaults/eurc-arc",
    "https://curation.galaxy.com/vaults/usdt-solana",
    "https://www.coingecko.com/en/coins/galaxy-digital-inc-class-a-common-stock",
    "https://www.sec.gov/files/ctf-written-input-galaxy-digital-041426.pdf"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "valos": {
  "farm_steps": [
   "Valos (run by Helsinki-based Lumen Digital Oy, CEO Henri Nieminen) has no named points or rewards programme on its own site valos.io; the one documented action is depositing Agora's AUSD into its ERC-4626 vUSD Private Credit Vault on Monad. Cost: $30 of AUSD and about $4 of gas on Monad. Time: 15 minutes to deposit.",
   "Mint vUSD by depositing AUSD into Valos's institutional credit vault, launched Feb 17, 2026 on Accountable's YieldApp marketplace with $100M allocated and a $200M capacity target. Cost: $30 of capital, ~$3 gas. Time: 10 minutes.",
   "Track your vUSD share value via convertToAssets(totalSupply()), the exact NAV method DefiLlama cites for Valos's TVL, instead of trusting a dashboard number alone. Cost: no extra cost, just a block explorer read. Time: 5 minutes.",
   "Valos's loan book health is disclosed continuously through Accountable's Data Verification Network rather than quarterly audits; check that live DVN disclosure before adding more AUSD. Cost: free to check. Time: 10 minutes.",
   "Hold vUSD at least as long as one full DefiLlama monthly snapshot window (Valos's TVL moved from $111.55m on Jul 31, 2026 to $106.65m by Nov 30, 2026 [post-snapshot check]) so your deposit is captured in more than one snapshot. Cost: the $30 stays deposited. Time: about 30-60 days.",
   "No VALOS token exists; a separate token called YVALOS is issued by the third-party platform YieldFi for a delta-neutral vault it manages using Valos's strategy, and is not Valos's own token, so do not mistake it for a Valos airdrop claim. Cost: no fee, never pay to 'claim'. Time: 5 minutes to verify.",
   "Log your wallet, deposit date, AUSD amount, and the vUSD NAV on valos.io or Monad's explorer in a farm log, since no official Valos points programme exists as of this check to track for you. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Valos is an independent Helsinki-based institutional digital-asset credit manager (operating via Lumen Digital Oy, CEO Henri Nieminen) running its own vUSD private-credit vault on Monad; its infrastructure partners Monad, Agora (AUSD) and Accountable (DVN/YieldApp) are unrelated service providers, not a parent entity, and Valos's own site (valos.io) and press material show no VALOS token or governance token of its own. A similarly-named token, YVALOS, is issued by the separate platform YieldFi for a vault it manages using Valos's strategy -- it is YieldFi's wrapper token (near-zero market cap, no trading volume), not a Valos-issued token, so it does not establish that Valos itself already has a trading token.",
   "source_urls": [
    "https://valos.io/",
    "https://defillama.com/protocol/valos",
    "https://defillama.com/rwa/asset/VUSD",
    "https://www.prnewswire.com/news-releases/valos-launches-first-real-time-verified-credit-vault-with-100m-allocated-200m-target-302689544.html",
    "https://ja.rootdata.com/projects/detail/valos?k=MjM4MzE%3D",
    "https://www.coinbase.com/price/yieldfi-valos",
    "https://www.monad.xyz/blog/valos-accountable-institutional-credit-vault-monad"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "axis": {
  "farm_steps": [
   "Axis issues its own synthetic dollar USDx and a staking vault token sUSDx; the protocol runs on Ethereum (with a planned Plasma deployment) and is operated by Coordinate Labs Pte. Ltd. Mint or acquire USDx and hold it in a fresh wallet dedicated to this farm. Cost: about $3 of gas to set up the wallet. Time: 5 minutes.",
   "Stake USDx into Axis's own sUSDx ERC-4626 vault, the yield-bearing position that captures returns from Axis's cross-exchange arbitrage engine (DefiLlama lists sUSDx at roughly $54m TVL, its largest tracked pool). Cost: $30 of USDC/USDx converted plus about $4 of gas. Time: 15 minutes to set up.",
   "If you want vault-level exposure instead, deposit USDT, USDC or USDx into the Axis Origin Vault, Axis's own $50M-cap pre-deposit vault hosted on the Upshift vault infrastructure, rather than staking USDx directly. Cost: $30 of capital and about $4 of gas. Time: 15 minutes.",
   "Axis's Origin Vault tracks allocation through a named points programme called Coordinates; depositors earn Coordinates for the whole time funds sit in the vault, with reported periods of a 2x boost rate. Check the vault dashboard for the current multiplier before committing capital. Cost: no extra cost to check the multiplier. Time: 10 minutes.",
   "Axis's own DefiLlama TVL history shows daily UTC snapshots and a jump from about $68m to $82m around Nov 25, 2026 [post-snapshot check]; hold the sUSDx or Origin Vault position through at least two of these snapshot dates so activity is captured more than once. Cost: the $30 position stays deployed, no added cost. Time: at least 14 days to span two snapshots.",
   "Axis has not confirmed a governance/rewards token as of this check beyond USDx/sUSDx and the Coordinates points system -- do not assume an airdrop exists. Watch Axis's official X account and the Upshift Origin Vault page directly for any future token or Coordinates-conversion announcement. Cost: no fee to watch official channels; never pay to claim. Time: 5 minutes a week to check.",
   "Log the wallet address, deposit date, the vault used (sUSDx vs. Origin Vault on Upshift), and the Coordinates balance shown on Axis's own dashboard so you can prove continuous participation if a Coordinates-to-token conversion is later announced. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Axis is a quantitative/basis-trading yield protocol operated by Coordinate Labs Pte. Ltd. (Singapore), issuing its own USDx synthetic dollar and sUSDx staking vault, funded by a $5M strategic round led by Galaxy Ventures with FalconX/OKX Ventures/CMT Digital/Maven 11/GSR participation -- all investors, not a parent entity. Its Origin Vault runs on Upshift, a third-party white-label vault infrastructure provider used by many unrelated protocols, which is a partner integration rather than a parentProtocol/subsidiary/rebrand relationship. A same-named 'Axis Robotics' token (AXIS, on Base, an AI/robotics data network) already trades, but that is an unrelated project with a name collision, not this Ethereum basis-trading Axis. No evidence was found tying this Axis/USDx to any other already-tokenized protocol.",
   "source_urls": [
    "https://alearesearch.substack.com/p/axis-arbitrage-yield-without-the",
    "https://web3-ethereum-defi.readthedocs.io/vaults/axis/index.html",
    "https://www.openzeppelin.com/news/axis-coordinate-v2-contracts-audit",
    "https://backpack.exchange/price/eth/axis-usd",
    "https://www.theblock.co/price/axis-usd",
    "https://www.upshift.finance/blog/axis-origin-vault",
    "https://defillama.com/protocol/axis",
    "https://airdrops.io/axis/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "ember": {
  "farm_steps": [
   "Ember Protocol is incubated by Bluewater Labs and built by the Bluefin/Firefly Protocol team, so no separate Ember token or points programme exists as of this check; its exposure runs through Bluefin's own already-trading BLUE token via the eBLUE Vault. Watch Ember's and Bluefin's official X/docs for any future standalone programme announcement. Cost: no cost to simply watch. Time: 5 minutes to check official channels.",
   "Deposit into a real, named Ember vault rather than a generic pool: options documented on learn.ember.so/learn.bluefin.io include the eBLUE Vault, the suiUSDe Vault (with Ethena), the R25 rcUSD Vault, and the Premium+ RWA Vault (PPLUS) on Sui via trade.bluefin.io/ember. Cost: $30-50 of capital plus about $3-5 of gas on Sui. Time: 15 minutes to set up.",
   "Pick the chain deliberately: Ember's own docs list live deposits on Ethereum, Base, Pharos and Sui, with Canton and Solana support 'coming soon' — choose Sui if you want the Bluefin-linked vaults (eBLUE, suiUSDe), or Ethereum/Base if you want the RWA/private-credit vault layer instead. Cost: gas varies: under $1 on Sui vs $3-10 on Ethereum/Base. Time: 10 minutes to pick and bridge.",
   "If using an RWA-layer vault (private credit/fund portfolios tokenized per Ember's three-layer model), complete any KYC/permissioned onboarding step Ember's 'Everything Vault Layer' requires before the deposit is accepted, since some vaults are explicitly permissioned rather than permissionless. Cost: no extra cost beyond the deposit, but KYC time varies. Time: 15-30 minutes for identity checks.",
   "Because Ember vaults use a share-price (ERC-4626-style, per its GitHub 'Ember-Vaults' repo) accounting model rather than a points ledger, track your position by share-price appreciation, not by snapshot timing — check it against the vault's published NAV at least weekly. Cost: about $1-2 of gas if you re-check on-chain. Time: 10 minutes weekly.",
   "Hold the position through at least one full OtterSec-audited vault cycle (Ember's vault contracts, audited by OtterSec per ember.so/documents/ember_otterSec_sep_25.pdf, use request-based withdrawals) rather than withdrawing immediately, since redemption is not instant on every vault. Cost: capital stays deposited; no added fee to wait. Time: matches the vault's own withdrawal request window, typically days.",
   "Log the exact vault name used (e.g. eBLUE Vault, R25 rcUSD Vault, suiUSDe Vault), the chain, and the deposit/withdrawal transaction hashes, since Ember has no public points dashboard today — your own record is the only tracker until/unless Bluewater Labs announces one. Cost: no cost beyond the log itself. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Ember Protocol is explicitly described on Bluefin's own docs (learn.bluefin.io) as 'incubated by Bluewater Labs' and by Token Terminal as 'Built by the Firefly Protocol/Bluefin team.' Bluefin's Legacy Vaults were migrated into Ember with the launch of an 'eBLUE Vault' on Ember, directly tying Ember's vault product to Bluefin's own BLUE token, which already trades on Bitrue, CoinDCX and other exchanges. This matches the exact excluded pattern: a pre-token product that is really a sub-product of a team/protocol whose token already trades.",
   "source_urls": [
    "https://learn.bluefin.io/bluefin/structured-vaults/introduction",
    "https://learn.ember.so/",
    "https://tokenterminal.com/explorer/projects/ember/about",
    "https://learn.bluefin.io/bluefin/bluefin-rewards-programs/legacy-vaults/migration-to-ember-protocol-vaults",
    "https://www.bitrue.com/blog/bluefin-blue-listing-on-bitrue",
    "https://www.businesswire.com/news/home/20260211361691/en/SUI-Group-Launches-eSUI-suiUSDe-with-Ethena-and-Advances-Institutional-Adoption-Through-the-suiUSDe-Vault-on-Ember-Protocol-and-Bluefin",
    "https://www.theblock.co/press-releases/r25-and-ember-protocol-debut-exclusive-vault-on-sui-via-topnod-wallet-383307",
    "https://www.kucoin.com/news/flash/sui-ecosystem-expands-defi-activity-with-new-products-and-liquidity"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "curvance": {
  "farm_steps": [
   "Curvance runs isolated 'Market Manager' lending markets on Monad mainnet with ERC4626 'cToken' vault shares; deposit into one of these cTokens (e.g. a stablecoin or WETH market) rather than a generic placeholder pool. Cost: $30-50 of capital and about $3-5 of MON gas. Time: 15 minutes to set up.",
   "Try Curvance's own named Earn Vault product, hyAUSD (High Yield AUSD), which deposits Agora's AUSD stablecoin pro-rata across whitelisted Curvance isolated markets sharing that asset -- a real, named vault, not a generic farm. Cost: $30 of AUSD and about $3 of gas. Time: 15 minutes.",
   "Curvance enforces its own documented 20-minute account hold after any deposit or borrow during which repay/withdraw can be blocked, so borrow conservatively against your collateral and wait out that window before testing a repay, rather than assuming instant exit. Cost: about $3-6 of gas for the borrow/repay pair. Time: 20+ minutes (Curvance's own hold period) plus setup.",
   "No named points or rewards programme exists today: Curvance's own Terms of Use Section 17 (effective 22 Nov 2025, reviewed through Nov 2026) states the operator has not issued a governance or utility token, and no CVE contract appears in Curvance's maintained Monad deployment registry. Cost: no cost -- this is a documentation check. Time: 10 minutes to read the terms and registry.",
   "Curvance's documented (but unlaunched) token design is CVE locked into veCVE for up to a 12-month term, with emissions voted on in biweekly epochs and an early-exit penalty starting at 80% of locked CVE decaying to zero at maturity -- do not lock real funds into a mechanism that does not exist on-chain yet. Cost: $0 -- do not lock anything until a real CVE contract is published. Time: 5 minutes to review the veCVE design docs.",
   "Since no CVE snapshot, eligibility checker or claim page exists, watch Curvance's own channels -- curvance.com, docs.curvance.com and blog.curvance.com -- for a first-party token-generation-event announcement before trusting any third-party 'claim' link. Cost: no cost to check official channels. Time: 5 minutes a week.",
   "Log your wallet, each Monad transaction hash, the specific Curvance market or hyAUSD vault used, and the date, tying your record to Curvance's own 20-minute hold mechanic so you know exactly when you are free to unwind the position. Cost: no cost beyond the log itself. Time: 5 minutes per update."
  ],
  "verification": {
   "reasoning": "Curvance is an independent lending protocol founded by Chris Carapola, publicly seed-funded in Dec 2023 by Wormhole, Offchain Labs, F-Prime Capital, Auros and others -- it is not a rebrand, subsidiary or sub-product of any already-tokenized protocol. Its CVE/veCVE token is a long-documented but still-unlaunched design: Curvance's own Terms of Use (Section 17, effective Nov 2025, reviewed Nov 2026) state no governance or utility token has been issued, and no CVE contract appears in its maintained Monad registry, so there is no existing tradeable token this entity secretly rides on.",
   "source_urls": [
    "https://boxmining.com/curvance-cve-token-airdrop-guide/",
    "https://docs.curvance.com/app/developer-docs/lending-protocol",
    "https://docs.curvance.com/app/developer-docs/earn-vaults",
    "https://curation.yearn.fi/report/curvance-hyausd/",
    "https://www.theblock.co/news/deals/2023-12-05-curvance-seed-round-266047",
    "https://www.fprimecapital.com/company/curvance/",
    "https://curvance.com/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "doppler-finance": {
  "farm_steps": [
   "Doppler Finance's own token XDP already launched on Sept 28, 2026 and trades on OKX, KuCoin, Coinbase and Backpack, so this is not a pre-token farm -- treat any further points as a bonus on top of an already-liquid asset, not a pre-TGE bet. Cost: no cost, this is a status check. Time: 5 minutes.",
   "Deposit XRP into Doppler's own XRP Vault on the XRP Ledger, Doppler's native chain for its XRPfi product; yield is denominated in XRP and auto-compounds, and deposits also start earning Doppler Points (DP). Cost: $50 of XRP plus under $1 of XRPL network fees. Time: 15 minutes to set up.",
   "Alternatively deposit RLUSD into Doppler's RLUSD Vault (same Doppler Vaults product, stablecoin-denominated) if you'd rather avoid XRP price exposure while still earning Doppler Points. Cost: $50 of RLUSD plus under $1 of network fees. Time: 15 minutes.",
   "Join Doppler Points Season 3, the protocol's named ongoing rewards programme: vault deposits earn DP at 0.01 DP per $1 deposited per hour, accruing automatically with no extra clicking needed. Cost: no added cost beyond the vault deposit already made. Time: passive, accrues hourly.",
   "For a bigger multiplier, buy a small amount of XDP and use Doppler's XDP Staking feature (launched Oct 16, 2026 alongside DP Season 3): staked XDP earns Doppler Points at 0.2 DP per $1 per hour, a 20x boost over plain vault deposits. Cost: $30-50 of XDP plus gas on Base, where XDP trades. Time: 10 minutes to stake.",
   "Respect Doppler's own 7-day withdrawal waiting period on vault and staking positions (withdrawals batch-process around 01:00 UTC) before pulling funds, since unstaked/withdrawing XDP stops earning DP during that window. Cost: no extra cost, just the wait. Time: 7 days minimum before funds are liquid again.",
   "Log your XRP/RLUSD vault deposit size, your XDP staking amount, and your DP balance from Doppler's own points dashboard; Doppler has already run three DP seasons and converted Season 1-2 points into the Genesis Airdrop, so future seasons may do the same. Cost: nothing but your own notes. Time: 5 minutes per week."
  ],
  "verification": {
   "reasoning": "Doppler Finance already has a live, trading token: XDP launched on September 28, 2026 (confirmed by Doppler's own blog post 'Introducing XDP' and its 'XDP: First Month Recap'), and now trades on OKX, KuCoin, Coinbase, Backpack and is tracked on CoinGecko/CoinMarketCap with a real market cap (~$16M per BeInCrypto). This DefiLlama 'pre-token' leaderboard snapshot (mcap_usd: null) is simply stale -- the protocol is not secretly tied to a different parent's token, it is its own already-tokenized entity, which excludes it from a genuine pre-token radar the same way a parentProtocol link would.",
   "source_urls": [
    "https://blog.doppler.finance/blog/introducing-xdp",
    "https://blog.doppler.finance/blog/xdp-first-month-recap",
    "https://it.beincrypto.com/price/doppler-finance/",
    "https://defillama.com/protocol/doppler-finance",
    "https://docs.doppler.finance/",
    "https://docs.doppler.finance/points/doppler-points",
    "https://docs.doppler.finance/product/doppler-vaults/xrp-vault",
    "https://blog.doppler.finance/blog/introducing-xdp-staking-dp-season-3"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "armitage-by-wintermute": {
  "farm_steps": [
   "Armitage's own docs name two live vault tiers on Ethereum: Prime (blue-chip Morpho collateral like cbBTC, capital preservation) and Select (same base markets plus a few higher-yield additions, ~6% net APY per third-party review). Pick one tier to match your risk appetite before depositing. Cost: no cost, just reading time. Time: 10 minutes.",
   "Deposit into a specific named Armitage vault such as Wintermute USDC Prime or Wintermute USDC Select on Ethereum via Morpho, following Armitage's own 'How to deposit' guide (approve, deposit, confirm vault shares appear). Cost: $30-$50 of capital and roughly $4-$8 of Ethereum gas. Time: 15-20 minutes to set up.",
   "As of this check, no named Armitage points, XP, or token-rewards programme was found on armitage.wintermute.com or in Wintermute's own announcement post; the documented mechanic is plain vault yield from Morpho lending, not an airdrop farm. State this honestly rather than inventing a programme name. Cost: no extra cost beyond the deposit. Time: 5 minutes to verify on the docs page.",
   "If you want yield-bearing exposure tied to Wintermute's Wildcat credit activity, note the vaults also allocate to a tokenized v-wmtUSDC position (Wintermute's own uncollateralized Wildcat borrow wrapped as Morpho collateral) — this is a real, named mechanism disclosed by Armitage, not a generic lending pool. Cost: included in the same deposit, no added cost. Time: 5 minutes to read the allocation notes.",
   "Hold the position and periodically check Armitage's own 'Updates' page (armitage.wintermute.com/updates), where the team posts named risk disclosures (e.g. Ethena/Binance exposure checks) roughly monthly — use that cadence, not an invented snapshot schedule, to decide when to re-check your position. Cost: the capital stays deposited, no added cost. Time: check monthly, ~5 minutes each time.",
   "Before withdrawing, use Armitage's own vault page on armitage.wintermute.com/vaults/ethereum/ (not a third-party aggregator) to confirm current share value and redeem; never pay a third party claiming to 'unlock' a reward, since no token or claim exists for this product today. Cost: no fee to check or withdraw. Time: 10 minutes.",
   "Log the vault name (e.g. Wintermute USDC Select), wallet, deposit/withdraw transaction hashes, and the date you checked the Armitage Updates page, since there is no points dashboard to screenshot — your own log is the only record of this farm given no named rewards programme exists yet. Cost: nothing but the time to log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Armitage is openly and explicitly Wintermute's own vault-curation sub-brand ('Armitage is the specialized vault curation arm of Wintermute'), confirmed on its own docs and in Wintermute's launch press release, so the corporate affiliation itself is fully disclosed rather than secret. However, Wintermute is a private algorithmic trading firm with no publicly traded crypto token (only pre-IPO equity interest exists on platforms like Nasdaq Private Market), and the 'ARM...' tickers found on CoinGecko (e.g. ARMUSDCS, ARMCWBTC) are Morpho vault share/receipt tokens, not a governance or utility token representing Wintermute or Armitage itself. Since there is no already-tradable parent protocol token to point to, this does not match the excluded pattern (e.g. ApeX Omni/APEX, Flux/ONDO) even though the sub-brand relationship is clear, so the verdict is clear rather than excluded.",
   "source_urls": [
    "https://armitage.wintermute.com/docs/about",
    "https://wintermute.com/insights/news/wintermute-launches-armitage-bringing-its-defi-and-trading-expertise-to-vault-curation",
    "https://morpho.org/stories/armitage",
    "https://armitage.wintermute.com/docs/vaults/prime",
    "https://armitage.wintermute.com/docs/vaults/select",
    "https://armitage.wintermute.com/docs/deposit-guide",
    "https://armitage.wintermute.com/updates",
    "https://www.coingecko.com/en/coins/wintermute-usdc-select",
    "https://www.coingecko.com/en/coins/wintermute-confidential-wbtc",
    "https://www.nasdaqprivatemarket.com/company/wintermute/",
    "https://forum.morpho.org/t/introducing-armitage-by-wintermute-vaults-on-morpho/2269"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "tydro": {
  "farm_steps": [
   "Tydro is the Ink Foundation's own white-label Aave v3 lending deployment on the Ink L2 (Kraken-incubated). Open app.tydro.com and connect a fresh wallet bridged to Ink before interacting with any lending market. Cost: under $5 of gas to bridge to Ink. Time: 10 minutes.",
   "Supply USDT0 or kBTC into one of Tydro's real named pools, such as aInkWlUSDT ($305M TVL) or aInkWlKBTC ($86M TVL), the largest active markets on the protocol per DefiLlama. Cost: $30-50 of capital and about $3-5 of gas. Time: 15 minutes to set up.",
   "Tydro V2 also runs a fixed-rate on-chain SOFR facility borrowing against kBTC collateral; open a small, conservative borrow there and repay it in full once, since lenders and borrowers both accrue Ink points on real usage, not just deposits. Cost: about $3 to $6 of extra gas. Time: 15 to 30 minutes.",
   "There is a confirmed, named programme: Ink's Season 1 and Season 2 points campaigns (covered by Kraken/Bitrue reporting) reward Tydro suppliers and borrowers with INK points toward a future INK token airdrop whose TGE date is still unannounced as of this check. Cost: no extra cost beyond normal gas. Time: ongoing, check weekly.",
   "Hold the Tydro position through at least one full UTC daily TVL snapshot cycle (DefiLlama tracks Tydro's TVL daily), and ideally several, since Ink's points are activity- and time-weighted rather than a single-click claim. Cost: capital stays locked, no added cost. Time: 7 to 30 days.",
   "Before withdrawing, check only Ink's own official points dashboard (inkonchain.com) or Tydro's own docs.tydro.com for any claim link; Tydro's docs explicitly warn tydro.com is the only official URL and the team will never ask for your private keys. Cost: no fee to check, never pay to claim. Time: 10 minutes.",
   "Log the wallet, deposit/borrow transactions, and whether Ink's INK TGE (still unconfirmed publicly as of this check) has been announced, since Tydro's own airdrop eligibility is explicitly tied to Ink's chain-wide token launch rather than a separate Tydro token. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Tydro is a white-label Aave v3 lending deployment built by the Ink Foundation (Kraken's OP-Stack L2) and run under its own 'Tydro Governance and Risk Stewards,' not under AAVE governance. Tydro depositors/borrowers earn points toward a future INK token airdrop (Ink Season 1/2 points programs), but multiple independent sources (dropstab.com, bitrue.com, eco.com, all checked Aug-Oct 2026) confirm the INK token itself has NOT launched and has no official TGE date. Kraken, the other parent, is a privately held exchange with no publicly traded token. Since no already-trading token governs or sits above Tydro, it does not match the excluded pattern (ApeX Omni/APEX, Flux/ONDO, etc.), despite being closely tied to Ink and Kraken.",
   "source_urls": [
    "https://tydro.com/",
    "https://docs.tydro.com/",
    "https://defillama.com/protocol/tydro",
    "https://dropstab.com/coins/ink",
    "https://www.bitrue.com/blog/what-is-ink-chain",
    "https://eco.com/support/en/articles/10370746-what-is-ink-blockchain-kraken-s-layer-2-explained",
    "https://www.tradingview.com/news/the_block:646d7f883094b:0-kraken-incubated-ethereum-l2-ink-rolls-out-tydro-a-white-label-instance-of-aave-v3-that-supports-the-ink-token/",
    "https://en.wikipedia.org/wiki/Kraken_(cryptocurrency_exchange)"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "noble": {
  "farm_steps": [
   "Noble (NASD Inc.) runs its own named rewards programme, the Noble Points Program, which paid USDN depositors in the Points Vault via time-based multipliers in Season 1 and a 2x/1x tier system in Season 2. Cost: no new capital, research only. Time: 15 minutes to read the programme rules.",
   "Deposit USDC on the Noble appchain (Cosmos SDK, IBC-enabled) and mint USDN, Noble's own yield-bearing stablecoin, through the Points Vault rather than the separate Boosted Yield Vault. Cost: $30 of capital and about $3-5 of gas. Time: 15-20 minutes to bridge and mint.",
   "Hold the USDN in the Points Vault for at least 30 days, Noble's own documented Season 1 minimum before any points accrue at all (1-29 days earned a 0x multiplier in the published schedule). Cost: the $30 position stays locked. Time: 30+ days, Noble's own stated threshold.",
   "Noble's Season 2 points structure replaced day-count multipliers with a 2x/1x tier: keeping your Season 1 ending USDN balance intact through Season 2 keeps the 2x rate, any withdrawal below that balance permanently drops you to 1x on that principal. Cost: no extra cost, just avoid withdrawing. Time: ongoing through Season 2.",
   "Watch for Noble's own 'Hyperliquid Vaults' launch, the stated trigger that ends Season 2 and finalizes point allocations, before assuming your projected NOBLE airdrop amount is locked in. Cost: no cost to monitor. Time: 5 minutes a week checking noble.xyz/blog.",
   "If eligible, complete Noble's own three-step NOBLE token claims process: link your Cosmos address to an Ethereum address (open since Oct 30), claim on TGE to that Ethereum address, then transfer to the Noble AppLayer, the new EVM Layer 1 Noble is migrating to. Cost: under $5 of gas for linking and claiming. Time: 10-15 minutes across the three steps.",
   "Log your wallet, deposit date, vault choice (Points vs Boosted Yield), and multiplier tier in a farm log, since Noble's own rules permanently zero out your 2x tier the moment you withdraw below your Season 1 balance. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Noble is an independent company (NASD Inc.), founded by Jelena Djuric, Stefan Coolican and John Letey, which raised a $15M Series A led by Paradigm and is building toward its own still-unlaunched NOBLE token (airdrop claims process open as of Oct 30 2026, TGE not yet occurred per Polymarket/Lines prediction markets). Its USDN stablecoin uses the M^0 protocol's $M as collateral and Wormhole NTT for bridging, but M^0 is a separate company/protocol with its own tokens ($M, $ZERO) -- Noble is a customer of that stack, not a rebrand, subsidiary, or sub-product of M^0 or any other already-tokenized protocol. No evidence found of a parent-protocol relationship.",
   "source_urls": [
    "https://www.noble.xyz/blog/accelerating-stablecoin-adoption",
    "https://fortune.com/crypto/2024/11/19/stablecoin-company-noble-raises-15-million-in-series-a-from-paradigm/",
    "https://betakit.com/noble-closes-15-million-series-a-to-fuel-the-growth-of-its-digital-asset-issuance-platform/",
    "https://www.noble.xyz/blog/points-program",
    "https://noble.xyz/blog/claims-process",
    "https://github.com/noble-assets/dollar",
    "https://www.theblock.co/news/ecosystems/2026-01-20-stablecoin-focused-noble-protocol-sunset-cosmos-appchain-launch-evm-layer-1-386361",
    "https://docs.noble.xyz/",
    "https://www.lines.com/prediction-markets/crypto/will-noble-launch-a-token-by"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "aegis-yusd": {
  "farm_steps": [
   "Aegis runs two live stablecoins from its own docs: YUSD (BTC-backed, delta-neutral via COIN-M futures) and jUSD (market-neutral, multi-venue funding/basis). Pick one and mint it on Ethereum or Binance Chain by depositing USDC/USDT/DAI into the Aegis Mint contract at aegis.im. Cost: $30-50 of stablecoin capital plus about $3-5 of gas on Ethereum (less on BNB Chain). Time: 15 minutes to mint.",
   "Stake the minted stablecoin into Aegis's own receipt tokens: sYUSD (auto-compounding) or sjUSD, as documented at docs.aegis.im/tokens/syusd-stablecoin. This is the only on-chain yield action Aegis documents today -- no separate 'farm' contract exists beyond this staking step. Cost: about $2-4 of gas to stake; no extra capital beyond the mint. Time: 5-10 minutes.",
   "Aegis's own docs state YUSD/jUSD balances are snapshotted every 8 hours and rewards become claimable every 7 days ('Weekly claim') directly from your Aegis profile -- so check in on that exact 7-day cadence rather than an arbitrary schedule. Cost: about $1-2 of gas per weekly claim. Time: 5 minutes once a week.",
   "A third-party tracker (Yield Collective newsletter, Oct 2025) reported an 'Aegis points' leaderboard run jointly with a partner called Pulse Infra, allocating 0.5% of total token supply for combined on-chain DeFi activity plus social ('mindshare') engagement -- this is not confirmed on Aegis's own site, so treat it as unverified until Aegis's own channel confirms it. Cost: no extra cost beyond normal staking gas. Time: 10 minutes to check aegis.im and its X account for confirmation.",
   "If you want to leverage the yield instead of just holding it, the same newsletter source names buying YT-sYUSD on Pendle as the route Aegis farmers were using to amplify points exposure -- verify the sYUSD pool still exists on app.pendle.finance before committing capital, since Pendle pools expire on fixed maturities. Cost: $20-40 of capital plus Pendle's own swap fee and gas. Time: 15-20 minutes to research the current pool maturity and swap.",
   "Aegis's own AEG governance token is described in docs.aegis.im only in future tense ('AEG will be... essential for governance') with no mint, ticker, or exchange listing live as of this check -- so there is no confirmed token-claim step yet; do not confuse it with the unrelated 'AEG' ticker on crypto.com, which is a different, already-renamed asset (Aegis Token -> Onsen Token). Cost: none -- this is a verification step, not a transaction. Time: 5 minutes to re-check docs.aegis.im before assuming a claim exists.",
   "Hold the sYUSD/sjUSD position across at least four of Aegis's own 7-day claim cycles (about 4 weeks) so your activity is captured in multiple snapshots, and log the wallet, mint date, chain (Ethereum vs Binance) and each weekly claim against Aegis's own profile dashboard at aegis.im. Cost: capital stays deposited; no added cost. Time: about 4 weeks, 5 minutes of logging per week."
  ],
  "verification": {
   "reasoning": "Aegis (aegis.im) is a standalone team founded in 2024 that raised its own $2M pre-seed (Businesswire, Feb 2025) and issues two stablecoins, YUSD and jUSD, under its own Aegis DAO governance structure. Its own docs describe a not-yet-launched governance token, $AEG ('will be... essential for governance'), with no evidence it is controlled by, or a sub-product of, any other already-tokenized protocol. A same-ticker 'AEG' found on crypto.com is an unrelated, already-renamed asset (the old 'Aegis Token' rebranded to 'Onsen Token'), not aegis.im's token, so it does not establish a parent-protocol link. No search turned up a parent company, acquirer, or sibling protocol whose already-trading token governs Aegis YUSD, so the protocol looks genuinely pre-token.",
   "source_urls": [
    "https://aegis.im/",
    "https://docs.aegis.im/tokens/yusd-stablecoin",
    "https://docs.aegis.im/tokens/aegis-governance-aeg",
    "https://docs.aegis.im/tokens/syusd-stablecoin",
    "https://docs.aegis.im/get-started/use-cases",
    "https://foundation.aegis.im/aegis-dao-guides/markdown",
    "https://www.businesswire.com/news/home/20250225888712/en/",
    "https://www.coingecko.com/en/coins/aegis-yusd",
    "https://www.coingecko.com/nl/coins/aegis-token-f7934368-2fb3-4091-9edc-39283e87f55d",
    "https://thelearningpill.substack.com/p/yield-collective-no8",
    "https://hashlock.com/wp-content/uploads/2025/06/Aegis-2nd-Smart-Contract-Audit-Report-Final-Report-v1.pdf"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "reti-pooling": {
  "farm_steps": [
   "Reti Pooling (Réti Open Pooling) is open-source Algorand staking-pool infrastructure built by TxnLab Inc. (now co-hosted under the algorandfoundation/reti GitHub org); as of this check it has no named points or rewards programme of its own, only native ALGO consensus rewards paid to stakers. Cost: under $3 of gas for the first transaction. Time: 5 minutes.",
   "Open the real Réti Staking Dashboard at reti.nodely.link (mirrors the open-source Réti Staking Dashboard repo) and join an existing staking pool under a validator, since Reti has no app of its own beyond this community-hosted UI. Cost: $25 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Pick a validator/pool that is not the Voi Network \"Voi Fountain\" Réti pool (which pays its own $aVOI bonus to ALGO stakers) so your farmed position is attributable to plain Reti consensus pooling, not a third party's incentive layer riding on top of it. Cost: about $3 to $6 of gas for the extra action. Time: 15 to 30 minutes.",
   "If your chosen validator has enabled Valar's xGov integration for Réti Pooling, cast or delegate an xGov governance opinion through it weekly; this is the one named, documented add-on program built on Reti, announced on the Algorand Forum in 2026. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the stake through at least one full Algorand governance period (roughly 3 months, the cadence Algorand itself uses for governance/xGov rounds referenced in Reti's own forum threads), since Reti itself has no separate season length to target. Cost: the $25 stays staked, no extra cost. Time: about 3 months.",
   "Before unstaking, re-check the official docs at txnlab.gitbook.io/reti-open-pooling and the algorandfoundation/reti GitHub repo for any newly announced token or rewards programme; none existed as of this check, so do not pay any third party claiming to unlock a Reti-specific reward. Cost: no fee to check, never pay to claim. Time: 10 minutes.",
   "Log the wallet, the validator/pool chosen, the ALGO consensus-reward amounts received, and whether Valar's xGov add-on was used, since Reti Pooling's own dashboard at reti.nodely.link is the only canonical place to verify this position's history. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Reti Pooling (a.k.a. Réti Open Pooling) is open-source Algorand staking-pool infrastructure built by TxnLab Inc. and now co-hosted under the algorandfoundation/reti GitHub org; TxnLab has no known tradeable token, and Reti itself mints no token, paying out only native ALGO consensus rewards. Third parties build on top of it (e.g. Valar's xGov integration, Voi Network's \"Voi Fountain\" pool which rewards its own $aVOI to ALGO stakers), but none of those make Reti a rebrand or subsidiary of an already-tokenized protocol -- it is genuine shared infrastructure, not a disguised product of one tokenized parent.",
   "source_urls": [
    "https://github.com/TxnLab/reti-docs",
    "https://github.com/algorandfoundation/reti",
    "https://www.txnlab.dev/",
    "https://reti.nodely.link/",
    "https://forum.algorand.co/t/valar-xgov-integration-for-reti-pooling/15302",
    "https://faucet.voirewards.com/",
    "https://defillama.com/protocol/reti-pooling"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "keyrock": {
  "farm_steps": [
   "Keyrock curates its own named vaults on Morpho -- the Keyrock USDC Vault and the Keyrock USDC Vault V2 -- rather than running a generic pool; deposit USDC into one of these two named vaults, reachable via curator.morpho.org, not a copy-cat site. Cost: $30 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "No named Keyrock points or airdrop programme was found as of this check; the only documented incentive is third-party Merkl reward campaigns (e.g. campaign #119367) layered on top of the Keyrock USDC Morpho V2 vault, so claim only through the official campaigns.morpho.org link, never a lookalike. Cost: no extra cost beyond the deposit. Time: 10 minutes to check.",
   "Keyrock runs this vault on both Ethereum and Circle's Arc chain (the stablecoin-native L1 Circle launched in 2026); if using Arc, bridge USDC in via the Arc Portal first, since Keyrock's Arc vault is a separate deployment from its Ethereum vault. Cost: about $5-$10 of bridging gas on top of the deposit. Time: 20 minutes.",
   "Keyrock's own TVL snapshot on DefiLlama has stayed almost flat near $83M through November 2026, so hold the position at least through one full UTC-day snapshot cycle, which is how DefiLlama (and any curator rewards tied to it) measures activity. Cost: the $30 stays deposited. Time: at least 24 hours, ideally several days.",
   "Make one more qualifying action in the Keyrock vault itself (an extra deposit, a partial withdraw-and-redeposit, or checking the vault's allocation changes, which Keyrock publishes on-chain per its Morpho governance forum post) at least once a week. Cost: about $2-$5 of gas a week. Time: 10 minutes a week.",
   "Before withdrawing, check Keyrock's own vault page on curator.morpho.org for its current allocation across Morpho Markets, since Keyrock is a risk curator whose job is allocating to other protocols -- log which markets it was using that week. Cost: no fee to check. Time: 10 minutes.",
   "Log the wallet, dates, and transactions against Keyrock's own name (not a generic 'curator' label), and watch Keyrock's official Twitter/X and keyrock.com for any future announcement of a named rewards programme or token, since none currently exists. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Keyrock is an independent, privately held digital-asset market maker incorporated in Brussels in 2017, funded through its own Series A/B/C rounds (investors including Ripple, SIX, Middlegame, SC Ventures) and has never issued a token (the ticker 'KEY' belongs to an unrelated, already-delisted coin, not Keyrock). Its DeFi footprint is simply its own treasury-curation product -- the Keyrock USDC Vault and Vault V2 on Morpho -- not a rebrand or sub-product tied to another protocol's token; its 2025-2026 acquisitions of Turing Capital and Fija Finance expanded its own business lines but introduced no tokenized parent entity.",
   "source_urls": [
    "https://defillama.com/protocol/keyrock",
    "https://keyrock.com/about-us/",
    "https://morpho.org/stories/keyrock",
    "https://campaigns.morpho.org/opportunities/16652249601734053509/campaigns/11936708312845231786",
    "https://www.binance.com/en/square/post/375466220020312"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "gami-labs": {
  "farm_steps": [
   "Gami Labs (gamilabs.io, CEO David Domper) runs its flagship stablecoin vault gamiUSDC plus co-curated products like Coinshift Prime and Coinshift High Yield; start by depositing into gamiUSDC, its most established public vault with the deepest TVL. Cost: $30 of capital and about $3-5 of gas. Time: 15 minutes to set up.",
   "On Stellar specifically, Gami runs the earnUSDC and earnXLM vaults (launched with a dedicated Stellar research paper) as an active curator inside the Stellar Development Foundation's ecosystem-growth initiative; deposit USDC or XLM into one of these two named vaults. Cost: $25 of capital and under $0.01 gas (Stellar fees are near-zero). Time: 10 minutes to set up.",
   "No named Gami Labs points programme, airdrop, or $GAMI token was found as of this check (searches for 'Gami Labs points' and '$GAMI token' turned up nothing); treat any deposit purely as yield farming today and watch gamilabs.io, @GamiLabs on X, or its LinkedIn for an official rewards announcement. Cost: no extra cost beyond the deposit already made. Time: 5 minutes to check channels.",
   "If you want exposure to Gami's co-curation model rather than its own brand, its Flare FXRP Yield Prime vault (Gami as strategy proposer via Zodiac roles in a Spectra-run Gnosis Safe) or its Silo-partnered vault on Avalanche are real, named alternatives worth comparing for risk and APY. Cost: $20-30 of capital and about $2-4 of gas depending on chain. Time: 20 minutes to research and deposit.",
   "DefiLlama's own snapshot history for gami-labs shows TVL recorded daily with a recent jump from about $60m to $67.2m between Nov 27 and Nov 28, 2026 [post-snapshot check]; hold your deposited position at least through two of these daily UTC snapshots so activity is captured more than once. Cost: capital stays locked in the vault, no added cost. Time: at least 2 days, ideally 7+.",
   "Before withdrawing, check the vault directly on gamilabs.io or the specific partner dashboard (Upshift for earnUSDC/earnXLM, Coinshift for its co-branded vaults) rather than any third-party aggregator, since Gami's custody runs through Fordefi MPC policies that only its own and partner dashboards reflect accurately. Cost: no fee to check, never pay a third party to 'unlock' funds. Time: 10 minutes.",
   "Log the wallet address, deposit date, which specific vault you used (gamiUSDC, earnUSDC, earnXLM, Coinshift Prime, etc.), and the daily TVL/APY you observed on DefiLlama's gami-labs page, so you can track performance or compare against a future named rewards programme if one launches. Cost: nothing beyond your time. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Gami Labs is an independent on-chain asset manager and vault curator led by CEO David Domper, running its own flagship gamiUSDC vault plus co-curated products (Coinshift Prime, Coinshift High Yield, earnUSDC/earnXLM on Stellar, a Silo-partnered vault on Avalanche, and Flare's FXRP Yield Prime). It partners with and co-signs alongside protocols like Coinshift, Silo, Upshift and Spectra, but no evidence was found that it is a subsidiary, rebrand, or sub-product of any single already-tokenized protocol, and no GAMI token or named points programme tied to it was found.",
   "source_urls": [
    "https://gamilabs.io/",
    "https://defillama.com/protocol/gami-labs",
    "https://www.fordefi.com/customer-stories/how-gami-labs-curates-institutional-vaults-with-fordefis-policy-engine",
    "https://gamilabsen.substack.com/p/stellar-research-paper",
    "https://criffy.com/protocols/gami-labs",
    "https://ja.rootdata.com/projects/detail/gami?k=MjQ4NjU%3D"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "liminal-basis": {
  "farm_steps": [
   "Liminal's own site describes it as 'Hyperliquid's Native Yield Layer' with two real product lines: Liminal Tokenized (xTokens such as xHYPE, xBTC, xLEND, plus the limUSD yield-bearing stablecoin) and Liminal Customized (self-custodial delta-neutral strategies run from your own Hyperliquid sub-account). Cost: no capital yet, just reading docs.liminal.money. Time: 10 minutes.",
   "Deposit USDC, USDT or USDT0 into Liminal Tokenized to mint limUSD or an xToken (e.g. xHYPE) on Hyperliquid L1, the only chain this strategy actually runs on per DefiLlama's currentChainTvls for Liminal Basis. Cost: $30 of capital and about $3-5 of gas on Hyperliquid L1. Time: 15 minutes to set up.",
   "Liminal's own FAQ states yield comes from funding rates, staking rewards and lending markets, and explicitly says returns are 'driven by market structure rather than token emissions or incentives' -- so there is no named points or rewards programme on docs.liminal.money or liminal.money as of this check. Cost: no extra cost; this is a documentation check. Time: 5 minutes.",
   "Because no official Liminal points programme exists, do not chase the unofficial 'Epoch 0' claims some third-party airdrop trackers mention; instead use Liminal's real Pendle integration, which lets xHYPE holders split into Principal Tokens and Yield Tokens to speculate on HYPE funding and kHYPE staking yield. Cost: no added cost beyond the Pendle PT/YT swap gas (~$2-4). Time: 15 minutes.",
   "Hold the xToken or limUSD position for at least one DefiLlama daily UTC snapshot cycle (DefiLlama records Liminal Basis TVL once per day), so any future retroactive review of on-chain activity has more than a single data point to look at. Cost: capital stays deployed, no new spend. Time: at least 24 hours, ideally several days.",
   "Watch Liminal's own official X/Twitter and docs.liminal.money for any future token or rewards announcement rather than trusting third-party 'airdrop checker' sites that speculate about Epoch 0 or referral commissions Liminal itself has not published. Cost: free to monitor. Time: 2 minutes a day.",
   "Log your wallet address, deposit date, which Liminal product you used (Tokenized vs Customized, and which xToken or limUSD), and the audit firm names Spearbit and Pashov that audited the xTokens contracts, so you can verify your own history against Liminal's public audit reports later. Cost: no cost, just note-keeping. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Liminal (liminal.money / docs.liminal.money) is an independent basis-trading / delta-neutral yield protocol built on top of Hyperliquid, not a rebrand or subsidiary of Hyperliquid itself or of any other already-tokenized protocol -- its own FAQ states returns come from funding rates, staking and lending markets 'rather than token emissions or incentives,' and no team, investor, or parentProtocol link to an existing token (e.g. HYPE) was found. Its yield-bearing products (limUSD, xHYPE, xBTC, xLEND) are ERC-4626 yield tokens, not governance tokens, and no confirmed token or official points programme exists yet, so it reads as a genuine pre-token project.",
   "source_urls": [
    "https://liminal.money/",
    "https://docs.liminal.money/",
    "https://defillama.com/protocol/liminal-basis",
    "https://airdrops.io/liminal/",
    "https://www.drops.bot/airdrops/upcoming/liminal"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "project-x": {
  "farm_steps": [
   "Project X's official site is prjx.com (X handle @prjx_hl), a concentrated-liquidity AMM DEX on Hyperliquid's HyperEVM. Many lookalike clone domains exist (prjx.exchange, prjcx.exchange, prjx.cash, pjrx.co, prjxr.org, prjx.us.com): only connect a wallet at prjx.com itself, verified via @prjx_hl. Cost: no capital, just a few minutes of checking. Time: 10 minutes.",
   "Project X ran a named points programme (1,000,000 PRJX points distributed daily, LPs earning points per $100 deposited) through 2025, but per airdrops.io (Jul 24, 2026) that daily programme was retired, no new season announced, and no PRJX token has launched. Treat any 'active season' claim elsewhere as unverified. Cost: no cost to check. Time: 10 minutes.",
   "Deposit into Project X's largest real pool on HyperEVM, WHYPE-USDC (about $15m TVL per DefiLlama, its biggest single pool), rather than a thin pool, since this pool stayed liquid through Project X's TVL swing from its $123.59m Oct 2025 all-time high down to about $30-34m now. Cost: $30 of capital and about $3-5 of HyperEVM gas. Time: 15 minutes to set up.",
   "Route at least 3 swaps through Project X's own swap interface at prjx.com itself, not an aggregator, so the volume attributes to Project X directly; the protocol already earns real fee revenue (about $230k revenue in Nov 2026 per DefiLlama) from exactly this kind of swap activity. Cost: about $3 to $6 of gas for the extra swaps. Time: 15 to 30 minutes.",
   "Project X previously ran a one-off 'Cashdrop' (per drops.bot) paying $1,000,000 in USDC to the top 10,000 PRJX point earners instead of a token, with a stated commitment to at least $500,000 more in rewards afterward but no PRJX token confirmed. Re-check prjx.com and @prjx_hl weekly for any new named reward announcement. Cost: the $30 stays deposited, no extra cost. Time: weekly check, 5 minutes each.",
   "DefiLlama's own TVL snapshot for Project X is a daily UTC value, the same series used to compute this board's rank 39 and its -2.4% 7-day change; hold the position at least 7 full UTC days so the deposit shows in a full week of Project X's own tracked TVL history before unwinding. Cost: no added cost, capital stays in the pool. Time: 7 days.",
   "Log the wallet address, deposit date, the specific prjx.com pool used (WHYPE-USDC), and the fact that no active PRJX points programme or token was confirmed as of this check, so you can tell later if a real PRJX announcement from @prjx_hl supersedes this note. Cost: nothing but the time to write it. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Project X (PRJX) is an independent, pre-token DEX on Hyperliquid's HyperEVM with no DefiLlama parentProtocol and no tokenomics or governance link to any live token. Its founding team previously built Pacmoon, a Blast-chain meme project, but PAC's FDV has collapsed to roughly $35,000 (effectively worthless) and PAC does not govern, back, or economically tie into Project X or a PRJX token -- this is founder-team overlap on an unrelated dead project, not the ApeX/Ondo/XRPL pattern of a live token already governing this product. No token, equity, or subsidiary relationship to any currently-trading protocol was found.",
   "source_urls": [
    "https://defillama.com/protocol/project-x",
    "https://www.hypurr.co/ecosystem-projects/project-x",
    "https://www.binance.com/en/square/post/27095393799737",
    "https://www.gate.com/learn/articles/can-project-x-a-grassroots-company-replicate-the-growth-trajectory-of-hyperliquid/10520",
    "https://www.kucoin.com/news/insight/HYPE/6a8c03dc2c319100070eb080",
    "https://airdrops.io/project-x/",
    "https://www.drops.bot/airdrop/project-x-cashdrop",
    "https://blastscan.io/token/0x5ffd9ebd27f2fcab044c0f0a26a45cb62fa29c06"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "infinifi": {
  "farm_steps": [
   "Deposit USDC into infiniFi's own deposit flow to mint iUSD, its receipt token, on Ethereum (the protocol also lists Base and Monad/Arbitrum deployments) rather than a generic unnamed vault. Cost: $30 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Stake iUSD into siUSD, infiniFi's own liquid staked token, to keep exposure to its fractional-reserve yield while staying instantly convertible back to iUSD, per infiniFi's docs. Cost: about $2 of gas for the staking transaction. Time: 10 minutes.",
   "Note infiniFi already ran its own named Points Program through Season 1 and Season 2, which fed a Nov 17, 2026 [post-snapshot check] INFI airdrop (8.3% of supply); no new season is currently announced, so there is no live points programme to farm today. Cost: no cost, informational check only. Time: 5 minutes to review docs.infinifi.xyz.",
   "If yield for governance weight matters, lock iUSD into liUSD-xw, infiniFi's own locked-position token, which grants illiquid returns and governance actions per its tokenomics docs. Cost: about $3 of gas to lock. Time: 10 minutes.",
   "Re-deposit or restake at least one yield payout rather than withdrawing, since infiniFi's fractional-reserve model (it amplifies returns sourced from Pendle, Ethena and Aave integrations) rewards continued, not one-off, participation. Cost: about $3 to $6 of gas for the extra action. Time: 15 to 30 minutes.",
   "Hold the iUSD/siUSD position for at least 30 days, well past the weekly cadence infiniFi used for its own past Season 1/Season 2 points snapshots, so activity would register in more than one measurement window. Cost: the $30 stays deposited. Time: 30 days.",
   "Watch infiniFi's own docs.infinifi.xyz Rewards & Incentives page and its X account for any new named season or programme announcement, since INFI already launched Nov 17, 2026 [post-snapshot check] and no successor programme is documented as of this check. Cost: no cost to check. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "infiniFi (InfiniFi Labs, CEO Rob Montgomery) is an independently funded fractional-reserve banking protocol that raised its own seed/pre-seed rounds (Electric Capital, Pantera Capital, Framework Ventures, New Form Capital) and runs its own token stack (iUSD, siUSD, liUSD). It merely integrates with Pendle, Ethena, Aave and Morpho as external yield sources, which is a partnership, not ownership. It already launched its own native INFI token via airdrop on Nov 17, 2026, so no evidence ties it to another protocol's existing token as a hidden subsidiary or rebrand.",
   "source_urls": [
    "https://docs.infinifi.xyz/",
    "https://infinifi.xyz/",
    "https://github.com/InfiniFi-Labs/infinifi-protocol",
    "https://iq.wiki/wiki/infinifi",
    "https://chainwire.org/2026/11/17/infinifi-launches-airdrops-infi-token-expanding-protocol-utility-and-institutional-participation/",
    "https://www.kucoin.com/news/flash/infinifi-launches-infi-token-expands-institutional-participation",
    "https://www.kucoin.com/news/flash/infinifi-secures-over-3m-in-new-funding-round-led-by-electric-capital",
    "https://airdrops.io/infinifi/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "arrakis-modular": {
  "farm_steps": [
   "Arrakis Modular's real product is Arrakis Pro, built on a 'Meta Vault' standard; public (community) vaults like ArrakisMetaVaultPublic let anyone deposit, unlike the issuer-only Private vaults. Use the Public Vault Router V2 flow described in Arrakis's own docs to deposit into an existing public vault on Ethereum or Base. Cost: $30-50 of capital and about $5-8 of gas on Ethereum (less on Base/Arbitrum). Time: 20 minutes to find a public vault and deposit.",
   "No named points or airdrop programme is documented for Arrakis Modular as of this check (Nov 2026). Arrakis's own prior governance token, $SPICE, was teased with a 2022 Gelato lockdrop and a 2023 airdrop guide but never actually launched to trade; DefiLlama still lists Arrakis as token_status 'pre-token'. Do not assume SPICE will ever arrive. Cost: no cost; this step is a research check, not a transaction. Time: 10 minutes to re-check arrakis.finance and its X account for any TGE news.",
   "Arrakis V3 ('Arrakis Modular') is the successor to Arrakis V1 (G-UNI) and V2, which Spacing Guild GmbH formally deprecated on June 15, 2026; make sure any position you open is in a current Modular vault, not a legacy V1/V2 vault, since those are now unmaintained with all privileged roles renounced to the zero address. Cost: no extra cost beyond verifying the vault address on docs.arrakis.finance before depositing. Time: 10 minutes to confirm the vault is on the current Modular deployment list.",
   "Take one additional on-chain action beyond the deposit itself, e.g. a withdraw-and-redeposit cycle through the Public Vault Router, since Arrakis Modular vaults run named strategies (Bootstrap, Flagship, Treasury Diversification) that auto-rebalance only for issuer vaults; a plain LP deposit alone just sits as idle activity otherwise. Cost: about $3-6 of gas for the extra router transaction. Time: 15-20 minutes.",
   "Hold the position through at least one of Arrakis's own chain deployments' weekly cycles (Arrakis Modular is live on Ethereum, Base, Arbitrum, Plasma, Robinhood Chain and BSC per DefiLlama) so activity spans more than a single snapshot of the $48M TVL figure cited on this board. Cost: the deposited capital stays locked in the vault; no added cost. Time: at least 30 days.",
   "Before withdrawing, check arrakis.finance/blog and the project's docs.arrakis.finance site directly for any newly announced rewards or SPICE-related programme, since none exists publicly today; never pay a third party claiming to unlock a reward on Arrakis's behalf. Cost: no fee to check; never pay to claim. Time: 10 minutes.",
   "Log the vault address (ArrakisMetaVaultPublic or Private), the chain used, the strategy label if shown (Bootstrap/Flagship/Treasury Diversification), and transaction hashes, so you can prove continuous participation if Arrakis ever revives a SPICE-style token plan. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Arrakis Modular (V3) is developed by Spacing Guild GmbH as the direct successor to its own earlier Arrakis V1 (G-UNI) and V2 protocols, which were formally deprecated on June 15, 2026 -- this is self-succession within the same team, not a rebrand of a different already-tokenized protocol. Arrakis did tease a governance token, $SPICE, with a 2022 Gelato lockdrop and a 2023 airdrop guide, but extensive searching found no evidence SPICE ever actually launched or trades today; DefiLlama's own snapshot still records Arrakis as pre-token with no mcap. No connection was found to any other already-tokenized protocol's ecosystem (no parent company, no 'powered by X token' relationship), so the ApeX/Flux/Bitlayer-style exclusion pattern does not apply here.",
   "source_urls": [
    "https://arrakis.finance/blog/v1-v2-deprecation",
    "https://docs.arrakis.finance/token-issuers",
    "https://docs.arrakis.finance/text/arrakisModular/quickstart/quickstartPublic.html",
    "https://docs.arrakis.finance/text/arrakisModular/deployments.html",
    "https://boxmining.com/arrakis-finance-token-airdrop/",
    "https://defillama.com/protocol/arrakis-finance",
    "https://www.coingecko.com/en/coins/spice-2"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "tulipa-capital": {
  "farm_steps": [
   "Tulipa Capital runs no named points or token programme as of this check; its own site frames it as an institutional risk curator, not a self-serve farm, so the only honest action is depositing into one of its own public vaults, like the Tulipa USDC vault built on Lagoon infrastructure. Cost: $25 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Tulipa Capital is a curator, not the underlying market: it allocates vault capital into ARKs on other protocols, such as the Gearbox USDC Pool it got onboarded as a Higher-Risk Vault ARK on Summer.fi in August 2025. Note which underlying market your deposit is routed to. Cost: about $3 to $6 of gas to check allocations. Time: 15 to 30 minutes.",
   "Tulipa Capital also curates cross-chain deployments like the TAC (Telegram Application Chain) vault built with Upshift and coordinated through Turtle Club for Resolv exposure; if your farm plan spans chains, pick one of Tulipa's actual listed chains (Ethereum, Base, Berachain, Avalanche, BOB, Binance, Monad, TAC) rather than an unsupported one. Cost: about $2 to $5 of gas depending on chain. Time: 10 to 20 minutes.",
   "Make one more qualifying action on the specific Tulipa-curated vault at least weekly, since no public TULIP token or season has been announced and the vault's own TVL (around $47.6M on Nov 30, 2026 [post-snapshot check] per DefiLlama) is the only on-chain signal of activity. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the position at least 30 days, which is longer than the daily UTC snapshot cadence DefiLlama uses to track Tulipa Capital's TVL, so your deposit is captured across many snapshots in case a retroactive programme is ever announced. Cost: the $25 stays deposited. Time: 30 days.",
   "Before withdrawing, check the vault's own transparency page (e.g. tulipa-usdc.tulipa.capital, which Tulipa publishes itself with sourced figures) rather than a third-party aggregator, since Tulipa explicitly states partner dashboards don't capture every position in its vaults. Cost: no fee to check. Time: 10 minutes.",
   "Log the wallet, dates, which Tulipa-curated vault and underlying ARK (e.g. Gearbox, TAC/Upshift/Turtle Club) you used, since Tulipa Capital has no own token or points dashboard today, this log is your only record if the firm ever launches TULIP or similar. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Tulipa Capital's own site and third-party coverage (Alchemy, Summer.fi forum, DefiLlama) consistently describe it as an independent DeFi risk-curation firm founded by a team active since 2019, running its own prop-fund-turned-public-curator business since 2024, with no mention of being a subsidiary, product line, or rebrand of any other named protocol. A similarly-spelled project 'Tulpea' (docs.tulpea.org, a decentralized banking ecosystem with its own TULIP token) was checked and confirmed to be an unrelated, differently-branded project, not Tulipa Capital. No evidence was found of a parent protocol or an already-tokenized entity governing Tulipa Capital.",
   "source_urls": [
    "https://www.tulipa.capital/",
    "https://defillama.com/protocol/tulipa-capital",
    "https://www.alchemy.com/dapps/tulipa-capital",
    "https://forum.summer.fi/t/sip2-28-onboard-gearbox-usdc-curated-by-tulipa-capital-higher-risk-vault/340",
    "https://resolvlabs.substack.com/p/resolv-weekly-apr-18",
    "https://tulipa-usdc.tulipa.capital/",
    "https://airdrops.io/tulpea/",
    "https://docs.tulpea.org/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "shift-defi": {
  "farm_steps": [
   "Shift DeFi is a non-custodial institutional asset manager (per its own Medium at medium.com/@SHIFT_DeFi) that routes vault capital into external protocols like Morpho and Curve; no SHIFT/SHFT token tied to shiftdefi.com was found trading as of this check. Cost: no cost to verify. Time: 10 minutes.",
   "Deposit into Shift DeFi's named 'Liquid USDC' vault on Ethereum, the product documented in a KuCoin piece on the Sept 30 Morpho liquidity event that the vault auto-exited and re-entered. Cost: $25 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Shift DeFi's strategies deposit depositor funds into Curve and Morpho per DefiLlama's own TVL methodology for this protocol, so a deposit here is also visible on those protocols' own TVL pages. Cost: no extra cost beyond the vault deposit. Time: 5 minutes to check.",
   "No named points or rewards programme was found on shiftdefi.com or its Medium as of this check; the only documented mechanic is depositing into its own vaults (e.g. Liquid USDC) and earning vault yield, so farm the real yield and watch its Medium/official channel for any future incentive announcement. Cost: $25 stays deposited, no extra fee. Time: ongoing, check weekly.",
   "Shift DeFi's TVL jumped from about $1M to $47.6M between Nov 9-11, 2026 and again to $77.6M around Nov 21, 2026 [post-snapshot check] per its own DefiLlama chart, so re-check your position after each of those step changes to confirm it is still active. Cost: about $2-4 of gas per check-in. Time: 10 minutes each time.",
   "Hold the Liquid USDC vault position at least 60 days, long enough to span the protocol's own documented block-by-block monitoring and automated de-risk/re-entry cycle described in its Hypernative case study, rather than withdrawing after a single day. Cost: the $25 stays in the position. Time: 60 days.",
   "Log the wallet, deposit date, and Shift DeFi's own vault dashboard reading each time you check in, since the protocol has no named rewards page today; this log is what lets you catch a real announcement on its Medium or X account quickly. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Shift DeFi (shiftdefi.com, Medium @SHIFT_DeFi, 'Head of DeFi' Yury Luzin quoted in a Hypernative case study) is a non-custodial institutional DeFi asset manager that runs a main vault routing capital into external protocols like Morpho and Curve, including a named 'Liquid USDC' vault; this matches DefiLlama's shift-defi methodology text exactly. Searches for a SHIFT/SHFT token tied to this entity turned up only unrelated namesakes (Shift Protocol/shiftprotocol.xyz perp-vault project, and the separate Shift RWA/Shift Stocks tokenized-equities project whose SHFT token also has not launched per CoinGecko), with no evidence linking shiftdefi.com itself to any trading token or parent/sibling protocol.",
   "source_urls": [
    "https://defillama.com/protocol/shift-defi",
    "https://medium.com/@SHIFT_DeFi",
    "https://www.hypernative.io/insights/blog/shift-defi-adopts-hypernative-to-protect-capital-deployed-across-defi",
    "https://www.kucoin.com/news/insight/USDC/6afb1200e5453b00076dcf78",
    "https://www.kucoin.com/news/insight/USDC/6affcae99278e40007d8c321",
    "https://github.com/ShiftDeFi/shift-defi-platform"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "drakewell": {
  "farm_steps": [
   "Drakewell (formerly JUSD Finance, incubated by JPEG Trading) issues two named structured products: USDdw, a fixed-rate yield asset, and SPYdw, a hedged tokenized SPY portfolio where yield on the collateral funds S&P 500 call options. Deposit into USDdw's credit vaults on Ethereum, Arbitrum or Aleo (its three real chains per docs.drakewell.fi). Cost: $25 of USDC plus about $4 gas. Time: 15 minutes to set up.",
   "No named points or airdrop programme is documented at docs.drakewell.fi as of this check -- only 'Proof of reserves' and 'Disclosures' sections exist. Do not invent one: just hold USDdw or SPYdw and watch Drakewell's own X account, which the docs name as the channel for announcements. Cost: no extra cost beyond the deposit. Time: 5 minutes to check and follow.",
   "If using SPYdw specifically, note it is live on Ethereum only (not Arbitrum or Aleo) and its principal floor sits in USDdw itself, so a SPYdw position is really a wrapped USDdw position plus an options hedge -- confirm this on the SPYdw DefiLlama listing before sizing the trade. Cost: no added cost, just due diligence. Time: 10 minutes of reading.",
   "Make one additional qualifying action on Drakewell itself (an extra USDdw deposit, a redemption request, or checking the proof-of-reserves page) roughly every week, since DefiLlama's TVL history for Drakewell is recorded as daily UTC snapshots. Cost: about $2-4 of gas per action. Time: 10 minutes a week.",
   "Hold the USDdw or SPYdw position for at least 90 days: Drakewell is only 43 days old at this snapshot (listed 2026-10-02) and rebranded from JUSD Finance just weeks ago (Nov 10, 2026), so a longer hold distinguishes genuine usage from rebrand-week noise. Cost: capital stays locked, no added fee. Time: 90 days.",
   "Before withdrawing, check docs.drakewell.fi's own 'Proof of reserves' page to confirm vault backing, and only ever claim rewards from a link Drakewell itself publishes on X -- never a third party. Cost: no fee to check, never pay to claim. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Drakewell is the Nov 10, 2026 rebrand of JUSD Finance, incubated by JPEG Trading (a private HFT firm); its products USDdw (fixed-yield) and SPYdw (hedged SPY portfolio) are structured-product receipt tokens, not a tradeable governance/equity token, and no CoinGecko listing, governance token, or already-trading parent/sibling token for Drakewell, JUSD Finance or JPEG Trading was found. JPEG Trading's other sub-product (tGLD vaults on Euler) is also untokenized. The protocol appears to be a genuine, still not-yet-tokenized project.",
   "source_urls": [
    "https://docs.drakewell.fi/",
    "https://defillama.com/protocol/drakewell",
    "https://defillama.com/protocol/drakewell-usddw",
    "https://defillama.com/protocol/drakewell-spydw",
    "https://www.benzinga.com/content/63104312/jusd-finance-becomes-drakewell-and-introduces-spydw-hedged-spy-portfolio",
    "https://cryptobriefing.com/jusd-finance-becomes-drakewell-and-introduces-spydw-a-hedged-spy-portfolio/",
    "https://www.jpeg-trading.com/",
    "https://www.toobit.com/blog/jpeg-trading-launches-tgld-vaults-on-euler"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "re7-labs": {
  "farm_steps": [
   "Re7 Labs has no own token and no named points or airdrop programme as of this check; it earns via curator fees on vaults, not token incentives. Pick one of its real named products, e.g. the Re7 USDT Morpho Vault (on Ethereum/Morpho) or Re7ETH (on Optimism, OP-grant funded), and deposit there. Cost: $25-$50 of capital plus $3-$6 of gas. Time: 15-20 minutes to research and deposit.",
   "If you want RWA/stablecoin exposure instead, use the Re7 Confidential Ondo USDC vault Re7 just launched on Morpho (powered by Zama, confidential cUSDC deposits) per its own 30 Nov 2026 weekly newsletter, or the Frax USDai Ecosystem Vault it runs with Frax Finance and USD.AI deploying frxUSD. Cost: $25-$50 of capital plus gas (varies by chain). Time: 15-20 minutes.",
   "On Solana-adjacent rails, Re7 Labs curates the nOPAL market on Kamino, the first Plume Vaults integration on Kamino; depositing there is a real, named action distinct from generic 'stake and wait' farming. Cost: about $25 of capital plus Solana network fees (well under $1). Time: 10-15 minutes.",
   "Before depositing anywhere, read Re7's own risk framework, Re7 DeFi Ratings, published on re7labs.xyz, since Re7's entire business is risk curation and its ratings are the documented input to which vaults it allocates to. Cost: no cost, just time. Time: 10-15 minutes reading.",
   "Re7 publishes a dated weekly newsletter ('The Weekly') on re7research.substack.com listing every new vault launch; hold your deposited position and re-check that feed at least once before each new weekly post to see if a Re7-specific reward or token announcement appears, rather than guessing. Cost: the deposited capital stays locked in, no extra cost. Time: check weekly, about 5 minutes per check.",
   "To withdraw or claim anything, use only the vault's native interface (e.g. the Morpho or Kamino frontend, or Re7 Labs' own whitelabel frontend built under its Morpho grant) -- never a third-party aggregator claiming a 'Re7 reward', since no such reward token exists as of this check. Cost: no fee to check; never pay a third party to claim. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Re7 Labs is the innovation arm of Re7 Capital, a DeFi hedge fund founded by Evgeny Gokhberg, operating as a fee-based risk curator for vaults on Morpho, Euler, Kamino and others. Extensive searching (official site re7labs.xyz, Re7 Capital site, Kamino curator page, Morpho/Euler forums, Re7's own weekly newsletter, and news coverage through Nov 2026) found no RE7 token, no rebrand into another already-tokenized protocol, and no named points/airdrop programme; it monetizes via curator fees, not token incentives.",
   "source_urls": [
    "https://re7labs.xyz/",
    "https://re7.capital/",
    "https://kamino.com/earn/curators/re7",
    "https://re7research.substack.com/p/the-weekly-30th-november-2026",
    "https://forum.morpho.org/t/grant-update-re7-labs-whitelabel-frontend/1961",
    "https://cryptobriefing.com/kamino-nopal-plume-vaults-re7-labs-rwa/",
    "https://re7research.substack.com/p/the-weekly-7th-september-2026",
    "https://defillama.com/protocol/re7-labs"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "firelight": {
  "farm_steps": [
   "Firelight (rank 46, $51.27M TVL on Flare, -14.4% 7d) is a cover protocol incubated by Sentora and built by Sentinel Labs: stake FXRP (XRP wrapped via Flare's FAssets) into the single Firelight Vault to receive stXRP, the liquid token Firelight itself issues. Cost: under $4 of gas plus the FXRP deposit. Time: 15-20 minutes to mint FXRP via Flare Smart Accounts (fsa.flare.network) and stake.",
   "Firelight has no separate governance or utility token as of this check beyond stXRP, a liquid staking receipt (not a tradeable governance token); watch Firelight's official docs (docs.firelight.finance) and X account for any future token or programme announcement. Cost: no extra cost beyond the stake. Time: 5 minutes to check official channels.",
   "Earn via Firelight's actual named early-contributor programme, 'Firelight Points,' which determined the first protocol emissions payout to early stakers after Phase 2 (Coverage) launched in October 2026; keep the position active to accrue points under whatever successor programme Firelight announces. Cost: no added cost, points accrue on the existing stake. Time: ongoing, check weekly.",
   "Let your stXRP back real cover: Firelight's first live cover applies to Sentora's named USD Protected Vault and Protected RWA Vaults, so your staked capital is economically tied to an actual operator product, not a placeholder. Cost: capital at risk of slashing, no extra gas. Time: passive once staked.",
   "Hold through at least one full 30-day coverage/unstaking period, the real cycle length Firelight itself uses (deposits back 30-day cover periods), rather than an arbitrary duration, before attempting to unstake. Cost: stXRP position stays locked, no added cost. Time: 30 days minimum.",
   "To exit, start unstaking in Firelight's own web app, wait out the 30-day unstaking window, withdraw to FXRP, then redeem to XRP on the XRPL address that opened the position; never use a third-party claim link. Cost: gas for unstake/withdraw/redeem, a few dollars. Time: 30 days unstaking plus 10 minutes of transactions.",
   "Log the deposit date, FXRP/stXRP amounts, and the Firelight Points or emissions dashboard reading at docs.firelight.finance, since Firelight's own documentation (not a generic tracker) is where eligibility and claim details are published. Cost: nothing beyond the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Firelight is incubated by Sentora (the IntoTheBlock/Trident Digital merger, which is VC-funded and has no already-trading token) and built by Sentinel Labs; its only tradeable token is stXRP, a liquid-staking receipt token (like stETH) whose market cap simply tracks staked FXRP principal, not an independent governance/utility token. No separate 'FIRE' governance token or parent-protocol token tie-in was found; the DefiLlama pre-token/null-mcap label matches what the protocol's own docs and the Flare/Sentora announcements describe.",
   "source_urls": [
    "https://flare.network/news/firelight-is-live-backed-by-staked-fxrp-on-flare",
    "https://xrpfi.flare.network/stxrp",
    "https://docs.firelight.finance/",
    "https://defillama.com/protocol/firelight",
    "https://sentora.com/",
    "https://www.prnewswire.com/news-releases/intotheblock-and-trident-merge-to-launch-sentora-securing-25m-to-create-first-compliant-institutional-defi-platform-for-yield-liquidity-and-risk-management-302447198.html",
    "https://www.coingecko.com/en/coins/firelight-staked-xrp",
    "https://janusthewatcher.substack.com/p/firelight-phase-1-autopsy-stxrp-yield"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "mezo-earn": {
  "farm_steps": [
   "Mezo Earn's own epoch is a fixed 7-day cycle starting every Thursday 00:00 UTC; lock BTC via the veBTC NFT on Mezo's own app (app.mezo.org) before that cutoff so your vote counts for the very next epoch's emission allocation. Cost: Gas only (Mezo is a BTC L1 chain, fees paid in BTC) plus whatever BTC you lock, e.g. $25-50. Time: 10-15 minutes to lock and mint the veBTC NFT.",
   "Vote your veBTC weight on one of Mezo Earn's real Staking Gauges tied to Mezo's own DEX (Tigris) liquidity pools or the MUSD savings vault -- MUSD is Mezo's own bitcoin-backed stablecoin, not a generic placeholder asset. Cost: No extra capital beyond the locked BTC; gas for the vote tx, a few cents to a couple dollars in BTC. Time: 10 minutes.",
   "Optionally lock MEZO itself into veMEZO (1 week to 4 year lock) to boost your veBTC gauge weight up to the documented 5x multiplier, and direct that veMEZO vote at your own veBTC Boost Gauge or someone else's to earn posted incentives. Cost: Price of MEZO tokens acquired on an exchange (MEZO already trades, e.g. on Coinbase/Bybit) plus gas. Time: 15-20 minutes to lock and allocate the boost vote.",
   "Repeat the vote every epoch for at least a few consecutive 7-day epochs (Mezo Earn's own cadence) so participation spans multiple snapshots rather than one opportunistic vote, since votes cast in epoch N only set emissions for epoch N+1. Cost: Gas per epoch, roughly a few cents to a couple dollars in BTC each time. Time: 10 minutes per weekly epoch.",
   "Claim passive veBTC yield (from Mezo's own bridging, transaction, swap-fee and MUSD lending revenue) and any active gauge-voting fees directly from Mezo's own app or docs-linked claim flow; never pay a third party to 'unlock' a claim. Cost: No fee to claim; only normal network gas. Time: 10 minutes.",
   "Be aware MEZO (Mezo Earn's governance/boost token) already completed its TGE on April 12-13, 2026 and trades on Coinbase, Bybit and CoinGecko, so this board's 'no token recorded' label is stale -- factor that into any exposure sizing before farming further. Cost: No action cost; informational. Time: 5 minutes to check current MEZO price/listing status."
  ],
  "verification": {
   "reasoning": "Mezo Earn is not a separate pre-token project but the Mezo network's own economic/governance engine (veBTC + veMEZO dual-token gauge-voting system), and its own governance/boost token MEZO already completed TGE on April 12-13, 2026, now trading on Coinbase, Bybit, and tracked on CoinGecko with a live market cap. This mirrors the Doppler/Manta-CeDeFi pattern: the DefiLlama 'pre-token' snapshot is stale.",
   "source_urls": [
    "https://mezo.org/docs/users/mezo-earn/overview",
    "https://mezo.org/docs/users/mezo/",
    "https://mezo.org/docs/users/mezo/token-distribution/",
    "https://www.coingecko.com/en/coins/mezo",
    "https://www.coinbase.com/en-nl/price/mezo-base-0x8e4cbbcc33db6c0a18561fde1f6ba35906d4848b",
    "https://www.bybit.com/en/price/mezo/",
    "https://www.bitrue.com/blog/is-mezo-crypto-worth-buying-april-2026",
    "https://thesis.co/blog/launching-mezo"
   ],
   "tier": "A-deep",
   "verdict": "excluded"
  }
 },
 "vishwa": {
  "farm_steps": [
   "Vishwa's own Circle Alliance partner listing describes it as a 'trustless orchestration layer for productive native assets' using ZK-powered self-custody so native BTC never has to pass through a mint-and-burn bridge; open a wallet dedicated only to this activity before depositing. Cost: under $3 of gas for the first transaction. Time: 5 minutes.",
   "Deposit a small amount of native BTC (or the Sui-side representation) into Vishwa on the Bitcoin or Sui chain it actually runs on per DefiLlama, since its core product lets BTC 'remain in native self-custody' rather than being wrapped. Cost: $25 of capital and about $4 of gas. Time: 15 minutes to set up.",
   "Confirm via Vishwa's own docs (docs.vishwanetwork.xyz) exactly how its Voyager ZK light client and Veta policy gate verify your BTC position before you treat the deposit receipt as equivalent to holding plain BTC. Cost: about $3 to $6 of gas for the extra lookup action. Time: 15 to 30 minutes.",
   "As of this check, no named points or rewards programme (no 'season', no token ticker) was found on Vishwa's official channels — the only documented action is depositing BTC into its self-custodial lending/liquidity product for mining-company and agent-liquidity use cases, so repeat that deposit or a withdrawal roughly weekly. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the position through at least one of DefiLlama's monthly TVL snapshots for Vishwa (its TVL swung from about $8.4M in January 2026 to a $75.9M all-time high in May 2026) so your activity is visible in more than one snapshot. Cost: the $25 stays in the position. Time: 30 days.",
   "Watch Vishwa's official X/docs channel directly for any future token or rewards announcement rather than trusting third-party airdrop sites, since no TGE or points programme is confirmed anywhere in official Vishwa materials as of this check. Cost: no fee to check, never pay to claim. Time: 10 minutes.",
   "Log the wallet, dates, deposit amount, and the exact Vishwa product used (its BTC-collateralized lending or agent-liquidity flow) so you can verify your own history against Vishwa's docs if a token or points system is ever announced. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Vishwa is a ZK-powered 'trustless orchestration layer' for native-asset liquidity (BTC-collateralized lending for mining companies, agent-driven liquidity, tokenized-RWA credit) built around a 'Voyager' ZK light client and a 'Veta' policy-execution gate, per its Circle Alliance partner page, Alchemy dapp listing and RootData profile. No CoinGecko/CoinMarketCap listing, no TGE, and no parent-company token link (e.g. to an already-tokenized sibling protocol) could be found after multiple targeted searches of its own docs, partner directories, and crypto-news coverage; it appears to be an independent, VC/accelerator-backed (Anthropic Cyber Verification Program, Plug and Play, Circle Alliance) pre-token startup.",
   "source_urls": [
    "https://defillama.com/protocol/vishwa",
    "https://partners.circle.com/partner/vishwa",
    "https://www.alchemy.com/dapps/vishwa",
    "https://www.rootdata.com/projects/detail/Vishwa?k=MTExMDY%3D",
    "https://docs.vishwanetwork.xyz/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "yuzu-money": {
  "farm_steps": [
   "Yuzu Money's own Yuzu Alpha stack issues yzUSD (senior tranche), its staked form syzUSD, and yzPP, the junior Protection Pool that takes first-loss risk — deposit into one of these three named products on Plasma, Yuzu's primary chain. Cost: $25 of capital plus about $4 of gas on Plasma. Time: 15 minutes to mint/stake.",
   "Join Yuzu's own named points programme, Yuzu Juice, launched Oct 30 2025 with retroactive day-one tracking; holding yzUSD, syzUSD or yzPP earns Juice that the team has said converts linearly into tokens at TGE. Cost: no extra cost beyond the deposit already made. Time: 5 minutes to connect wallet and opt in.",
   "Boost Juice through Yuzu's named cross-protocol integrations: LP or hold YT on Curve, Balancer or Pendle, or lend on Euler, Morpho or Curvance — some of these pools have carried 2x-10x Juice multipliers per Yuzu's own announcements. Cost: about $5-10 of gas to move into an integration pool. Time: 20 minutes.",
   "Deposit into the official Accountable Yuzu Vault specifically, which Yuzu's own materials say often carries a 3x Juice multiplier — Accountable also verifies Yuzu's reserves in real time via cryptographic proofs and secure enclaves. Cost: about $3-6 of gas for the vault deposit. Time: 15 minutes.",
   "Yuzu Money has not published a TGE date, tokenomics split, or airdrop size for $YUZU as of this check, so hold the yzUSD/syzUSD/yzPP position rather than cycling it, since Juice already accrues retroactively day by day. Cost: capital stays deposited, no added cost. Time: hold at least 30 days.",
   "Yuzu also runs Yuzu Prime (leveraged RWA: T-bills, Syrup loans, AAA CLOs) and Yuzu Marketplace vaults; rotate a small amount into one of these named products to diversify which Yuzu product is earning Juice. Cost: $10-15 of extra capital plus gas. Time: 15 minutes.",
   "Log the wallet, deposit dates, and Yuzu Juice balance from Yuzu's own app dashboard at app.yuzu.money after each check, since no $YUZU contract or TGE exists yet — watch Yuzu's official channels for the actual conversion announcement before claiming anything. Cost: nothing beyond the log itself. Time: 5 minutes per check."
  ],
  "verification": {
   "reasoning": "Yuzu Money's own asset is the yzUSD/syzUSD/yzPP stablecoin stack, not a governance token, and it is incubated/seeded by Ouroboros Capital, a venture fund with no own already-trading token (not a sibling-protocol parent like Ondo/ONDO). Its points programme (Yuzu Juice) explicitly has no TGE date, tokenomics, or allocation published as of the most recent sources found; a separate, unrelated 'YuzuSwap'/'YUZU' token exists on Ethereum but is a different project with no documented tie to Yuzu Money. No evidence was found of Yuzu Money itself having launched a token or of it being a rebrand/subsidiary of any already-tokenized protocol.",
   "source_urls": [
    "https://yuzu.money/",
    "https://app.yuzu.money/",
    "https://www.drops.bot/airdrops/upcoming/yuzu",
    "https://www.iq.wiki/wiki/yuzu-money",
    "https://www.iq.wiki/wiki/yuzu-money/milestones",
    "https://defillama.com/protocol/yuzu-money",
    "https://www.coingecko.com/en/coins/staked-yuzu-usd"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "makina": {
  "farm_steps": [
   "Makina's own site (makina.finance) lists real, named Machines (its term for vaults) run by Operators: Steakhouse USD, Dialectic USD (DUSD), Dialectic ETH (DETH), and Dialectic BTC (DBIT). Start by depositing into one of these named Machines on Ethereum, the chain where Dialectic's core Machines run. Cost: $25-50 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Makina also runs Dialectic Yielding stock Machines (yGOOGLc, yNVDAc, yAAPLc, yTSLAc, yMETAc, yAMZNc, yMSFTc) on Base that pay yield on tokenized Mag7 stock exposure. If you want multi-asset exposure, deposit into one of these named Machines instead of the USD ones. Cost: $25-50 of capital plus about $3 of Base gas. Time: 15 minutes.",
   "Makina's named incentive programme is run in Seasons (Season 0 through the current Season 3, started May 7, 2026) and pays out in Points that convert to $MAK, its own in-progress token that already completed a Legion ICO in Nov-Dec 2025 but is not yet listed for public trading. Holding Machine Tokens like DUSD or DETH earns Season 3 points at a 1x multiplier. Cost: no extra cost beyond the deposit already made. Time: ongoing, passive.",
   "Per Makina's Season 3 post, bridging your Machine Tokens (DUSD, DETH, DBIT) to the Ink chain earns a 1.1x points multiplier over holding them on Ethereum. If you are comfortable bridging, do this once to boost your weekly point accrual. Cost: about $5-10 of bridging gas. Time: 10-20 minutes.",
   "Each Makina Season distributes 0.05% of total MAK supply per week across live public Machines, weighted by asset type (stablecoin Machines get +75%, ETH +25%, WBTC base weight). Keep your deposit in place across multiple weekly distributions rather than withdrawing early, since each Operator decides its own reward split only while you remain deposited. Cost: capital stays locked in the Machine. Time: hold for several weeks through the current Season.",
   "Makina suffered a flash-loan/oracle exploit around Jan 25-27, 2026 (~1,299 ETH lost) and later issued Recovery NFTs funded by 50% of Makina and Dialectic revenue on DUSD/DETH/DBIT, paid quarterly. Before depositing real capital, check the Makina/Dialectic blog for the current recovery and audit status rather than assuming full restitution. Cost: no cost to check, just time. Time: 10-15 minutes of reading.",
   "No separate 'claim $MAK' step exists yet since the token is not publicly tradable; monitor Makina's own Substack (makinafi.substack.com) and X (@makinafi) for the actual TGE announcement rather than trusting any third-party site claiming early MAK trading. Cost: free. Time: 2-3 minutes a week to check."
  ],
  "verification": {
   "reasoning": "Makina ran a $MAK ICO on Legion (Nov 25-Dec 3, 2025) and has promised $MAK at a future TGE through Season 0-3 points campaigns, but CoinGecko's live Makina page states MAK tokens are 'currently unavailable to trade on exchanges listed on Coingecko' and no DEX/CEX listing or trading pair was found as of this check (Dec 2026), matching DefiLlama's pre-token/no-mcap status. No evidence ties it to an already-trading parent or sibling token (operator Dialectic has no separate trading token either), so despite the completed ICO allocation, Makina itself has not actually launched a publicly tradable token.",
   "source_urls": [
    "https://makinafi.substack.com/p/inside-the-mak-ico",
    "https://makinafi.substack.com/p/mak-token-sale-wrapped-up",
    "https://www.coingecko.com/en/coins/makina",
    "https://makina.finance/",
    "https://makinafi.substack.com/p/season-3-starts-now-with-a-fresh",
    "https://defillama.com/protocol/makina"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "ultrayield-curator": {
  "farm_steps": [
   "UltraYield Curator is Edge Capital's (a crypto hedge-fund since 2020) DeFi vault-curation arm, running ERC-7540 'UltraVault' async vaults; its Morpho-listed products include named vaults UltraYield USDC Core, USDT Core, cbBTC Core and WETH Core. No UltraYield-specific token or TGE was found as of this check. Cost: no cost to research. Time: 15 minutes.",
   "Deposit into UltraYield's own curator page at app.morpho.org/curator/ultrayield on Ethereum, choosing a real listed vault such as UltraYield USDCV1 or UltraYield cbBTC Core rather than a generic 'a vault'. Cost: $25 of capital plus about $4 of gas on Ethereum. Time: 15 minutes to set up.",
   "If eligible, use the UltraYield x World Liberty Financial USD1 vault, a named joint product announced in September 2026 where Edge Capital runs the market-neutral strategy around WLFI's USD1 stablecoin. Cost: USD1 principal plus normal Ethereum gas. Time: 15 minutes.",
   "No named points or rewards programme for UltraYield itself was found as of this check -- only the underlying vault yield and Morpho fee share. Watch UltraYield's and Edge Capital's official X/Twitter and site for any future token or incentive announcement rather than assuming one exists. Cost: no cost, just monitoring. Time: 5 minutes a week.",
   "UltraYield's own TVL has fallen from an all-time high of $405m (Oct 27, 2025) to about $37m by Nov 30, 2026 [post-snapshot check] per DefiLlama's daily snapshots, so hold your position across at least a few of those daily UTC snapshots rather than withdrawing same-day. Cost: the $25 stays deposited. Time: at least 7 to 30 days.",
   "Before withdrawing, check the vault's own curator dashboard at app.morpho.org/curator/ultrayield (or Edge Capital's site) for your accrued share price, since UltraYield pays yield via ERC-4626/7540 share growth, not a separate claim page. Cost: no fee to check. Time: 10 minutes.",
   "Log the wallet, vault name (e.g. UltraYield USDC Core), chain, deposit date and Edge Capital's DeFi-arm relationship in your farm log, so you can tell this position apart from any unrelated 'Edge' or 'EDGE' token elsewhere. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "UltraYield is confirmed as the DeFi vault-curation arm of Edge Capital, a market-neutral crypto hedge fund founded in 2020 (DefiLlama, DappRadar, Edge Capital's own site), which matches the parent/subsidiary pattern to check for. However Edge Capital is a regulated Cayman Islands mutual fund with traditional USD/ETH/BTC/SOL share classes (Edge MN, SP500, HF Index) and no evidence of its own crypto governance token was found; no UltraYield-specific token, ticker, or TGE announcement surfaced either. The 'EDGE' ticker found in searches belongs to unrelated projects (edgeX perp exchange, Tok-Edge, ETH Edge Capital), not this Edge Capital. Treated as a genuine still-pre-token project absent contrary evidence.",
   "source_urls": [
    "https://defillama.com/protocol/ultrayield-curator",
    "https://dappradar.com/dapp/ultrayield?cur=BTC",
    "https://edgecapital.xyz/",
    "https://app.morpho.org/curator/ultrayield",
    "https://www.binance.com/en/square/post/361945561800026",
    "https://www.alchemy.com/dapps/ultrayield"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "exponent-yield-exchange": {
  "farm_steps": [
   "Exponent (Exponent Yield Exchange) runs only on Solana and splits yield-bearing tokens like JitoSOL into Principal Tokens (PT) and Yield Tokens (YT); start by depositing a Solana yield asset such as JitoSOL into one of its PT/YT markets at app.exponent.finance to lock a fixed rate or take leveraged yield exposure. Cost: $25-$50 of capital plus about $3-$5 of Solana gas. Time: 15 minutes to set up.",
   "Check the Exponent Rewards Hub (linked from exponent.finance), which tracks incentivized campaigns across Exponent's own named product lines: Strategy Vaults, Liquidity Pools, Limit Orders and Tranching Markets. Filter its Live tab to see which of these is currently rewarded rather than guessing. Cost: No cost to browse the Rewards Hub. Time: 10 minutes.",
   "If a Strategy Vault or Tranching Market shows active rewards on the Rewards Hub, deposit into that specific curator-managed vault (Exponent's v2 feature) rather than a generic pool, since Exponent's own docs describe Strategy Vaults as curator-managed and distinct from plain PT/YT swaps. Cost: Capital already deposited plus about $3 of gas per vault action. Time: 15 minutes.",
   "Exponent has raised $7.1M total (a $2.1M round led by RockawayX in Nov 2024 and a $5M seed led by Multicoin Capital/RockawayX in Apr 2026) but as of this check has no live EXP or other governance token on DefiLlama or CoinGecko, so there is no confirmed token or season length to anchor a hold period to. Cost: No cost; this is a status check. Time: 5 minutes to verify on DefiLlama's Exponent page.",
   "Because no official Exponent token or claim page exists yet, keep repeating one qualifying action weekly on Exponent's own Rewards Hub campaigns (not a generic placeholder action) and re-check the Hub's Upcoming tab, which Exponent uses to preview what incentives are coming next. Cost: About $2-$4 of gas per weekly action. Time: 10 minutes a week.",
   "Log each deposit against Exponent's own PT/YT maturity date (fixed-term, unlike open-ended farms) since positions on Exponent resolve at a set maturity rather than indefinitely, so your log should track that date alongside wallet and transaction details. Cost: No added cost beyond the log itself. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Exponent Yield Exchange (Exponent Finance) is a standalone Solana fixed-income/yield-exchange protocol (PT/YT yield stripping, Strategy Vaults, Tranching Markets) funded independently by RockawayX, Solana Ventures, Multicoin Capital and others; it has no live EXP/governance token on DefiLlama or CoinGecko as of this check, and no evidence ties it to any other already-trading protocol's token as a rebrand, subsidiary, or sub-product. A separate, unrelated company also named 'Exponent' (franchise fintech, CEO Sohel Roopani) and several unrelated 'EXP' tokens exist but do not belong to this Solana protocol.",
   "source_urls": [
    "https://exponent.finance/",
    "https://docs.exponent.finance/",
    "https://defillama.com/protocol/exponent",
    "https://airdrops.io/exponent/",
    "https://app.blockworks.com/projects/exponent-finance/about",
    "https://www.binance.com/en/square/post/16576759552010"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "3f": {
  "farm_steps": [
   "3F runs on Ethereum as a vault protocol built on Morpho Blue; no named points or XP programme is published on 3f.xyz as of this check, only a product waitlist, so farming here means using the real mechanic: depositing into one of its own leveraged RWA vaults. Cost: under $5 gas to connect. Time: 5 minutes.",
   "Deposit $25 of stablecoins (USDC/USDT) or RWA collateral into one of 3F's actual named vaults, such as FALCONX-5X or FALCONX-3X, its largest pools by TVL on DefiLlama, which loop exposure to FalconX RWA collateral via Morpho. Cost: $25 capital plus about $4 gas. Time: 15 minutes to set up.",
   "3F's own site documents a 'Bridge Facilitation' (BF) primitive and a Symbiotic integration for just-in-time liquidity; re-deposit or let a fee-accrual cycle pass on your vault position rather than withdrawing immediately, since 3F's fees accrue and are collected when positions are updated. Cost: about $3-6 gas for the extra action. Time: 15-30 minutes.",
   "With no named rewards programme confirmed, treat continued vault use as the only qualifying action: make one more deposit, leverage adjustment, or withdrawal on 3F itself roughly weekly so the wallet shows real usage of FALCONX-series vaults, not a single touch. Cost: about $2 gas a week. Time: 10 minutes a week.",
   "Hold the position at least through one full DefiLlama monthly TVL snapshot (3F's TVL and fee history are tracked by UTC calendar month) so the deposit is visible across more than one reporting period. Cost: the $25 stays deposited. Time: about 30 days.",
   "Before withdrawing, check 3F's own 'From the desk' updates page on 3f.xyz and its X account (@3f_xyz) for any announcement of a token, points programme, or Earn campaign, since none existed at last check; never pay a third party to 'unlock' a claim. Cost: no fee to check. Time: 10 minutes.",
   "Log the wallet, the vault name (e.g. FALCONX-5X), deposit/withdraw dates, and gas paid, since 3F currently has no dashboard of its own points to screenshot -- only DefiLlama's protocol page and your own transaction history serve as your record. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "3F (3F Labs) raised its own $4M seed round led by Maven 11 in April 2026 and operates as an independent vault protocol built on top of Morpho Blue's lending markets, using FalconX-related tokenized RWA collateral in named vaults (FALCONX-5X, FALCONX-3X, etc.) -- a 'built on' infrastructure relationship, not common ownership. No CoinGecko/DefiLlama token listing, ticker, or news of a 3F token launch was found, and no evidence ties it to a parent protocol's already-trading token.",
   "source_urls": [
    "https://3f.xyz/",
    "https://defillama.com/protocol/3f",
    "https://www.theblock.co/news/deals/2026-04-23-3f-morpho-funding-everaged-exposure-tokenized-assets-398686",
    "https://usethebitcoin.com/airdrop/3f-labs-airdrop-guide/",
    "https://www.kucoin.com/blog/id-3F-Protocol-Closing-5-DeFi-Lending-Gaps-with-RWA-Leverage"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "project-0": {
  "farm_steps": [
   "Project 0 is MarginFi's September 2025 rebrand, still built on the mrgnLendv2 program; connect a Solana wallet at the real app, app.0.xyz, since the old app.marginfi.com now only redirects there and fake 'Project 0 claim' sites are common. Cost: under $3 of gas. Time: 5 minutes.",
   "Deposit into one of Project 0's named banks (e.g. USDC or SOL) to activate both new points and any carried-over marginfi points, which migrated 1:1 into the Project 0 points programme after the rebrand. Cost: $25 of capital plus about $4 gas. Time: 15 minutes to set up.",
   "Optionally stake SOL for Project 0's own LST (its liquid staking token, mintable via its Meridian or Horizon validators) and deposit that LST back as collateral, since the docs say LST minters/holders get extra points weight. Cost: $10-$25 of capital plus about $2 gas. Time: 10 minutes.",
   "Use Project 0's cross-venue margin to borrow conservatively against collateral recognized from Kamino or Jupiter Lend banks (its two integrated third-party venues, covering ~98% of Solana lending TVL per its own April 2026 announcement), staying well under the liquidation threshold. Cost: about $3-$6 of gas. Time: 15-30 minutes.",
   "Share your Project 0 referral link from the Portfolio page, which the app states pays 10% of your referred network's points 'Forever' -- a named, documented mechanic distinct from generic point farming. Cost: no extra cost. Time: 5 minutes.",
   "No Project 0/P0 token or TGE date has been announced as of the most recent check (23 Nov 2026); hold the position until at least the next of Project 0's own Weekly Report blog posts (published roughly weekly on blog.0.xyz) so your deposit is active across more than one of its own reporting cycles. Cost: capital stays deposited, no extra cost. Time: 7+ days.",
   "Before withdrawing, check the Portfolio page on app.0.xyz directly for any future claim, since Project 0's own docs warn that no third-party 'points checker' or claim site is legitimate while no token exists; log the wallet, deposits and dates yourself. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Project 0 is the September 2025 rebrand of MarginFi (same mrgnlend/mrgnLendv2 program), and MarginFi's old MRGN was only ever a pre-market speculative token that never actually launched. A detailed tracker last checked 23 Nov 2026 confirms no Project 0/P0 token or TGE date exists yet (points merely carried over 1:1 from MarginFi), and DefiLlama's own Project 0 page shows only the $LST liquid-staking token (not a tradable governance/equity token) alongside the Lending product. A September 2025 governance post (PIP-1) proposed future $P0 tokenomics, but this is an unlaunched proposal, not a live trading token.",
   "source_urls": [
    "https://docs.marginfi.com/introduction/what-is-project-0",
    "https://defillama.com/protocol/project-0",
    "https://solanaguides.com/marginfi-airdrop-guide",
    "https://solanafloor.com/news/marginfi-airdrop-might-finally-happening-too-late",
    "https://blog.0.xyz/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "felix-vaults": {
  "farm_steps": [
   "Felix Vaults is Felix Protocol's own curated-vault product on Hyperliquid's HyperEVM (confirmed by DefiLlama as 'Part of Felix'), routing deposits into Morpho vaults like the Felix HYPE vault. Cost: under $3 of gas to connect and approve on HyperEVM. Time: 10 minutes.",
   "Deposit into one of Felix's 8 Morpho-curated vaults (e.g. the Felix HYPE vault or a feUSD/stablecoin vault) via the official app at usefelix.net, not a lookalike domain. Cost: $25-$50 of capital plus about $3-5 gas. Time: 15 minutes to set up.",
   "Separately, Felix's CDP side lets you mint its native stablecoin feUSD against collateral like HYPE, ETH, or BTC; minting and holding feUSD is the documented route into Felix's own named rewards programme, 'Felix points', which has run since launching April 11, 2025. Cost: gas plus collateral you are willing to lock as CDP margin. Time: 20-30 minutes.",
   "Check your accruing balance on Felix's own points dashboard (not a third-party point tracker) weekly; farmers on X have reported running weekly point snapshots, so repeat a qualifying deposit, borrow, or feUSD mint action on that same weekly cadence. Cost: about $2-4 gas per weekly action. Time: 10 minutes a week.",
   "Hold the Felix Vaults or CDP position for at least 30 days to span several of Felix's own weekly points snapshots, since no fixed 'season end' date for Felix points has been publicly documented as of this check. Cost: capital stays locked in the vault or as CDP collateral. Time: 30 days.",
   "No FELIX or FLX governance token has been found trading for this Hyperliquid protocol as of this check; a same-named 'FELIX' coin on Base/Uniswap is an unrelated AI-agent memecoin, not this project, so watch Felix Protocol's own X account and usefelix.net for any real token announcement. Cost: no cost to watch official channels. Time: 5 minutes.",
   "Log your wallet address, each deposit or mint date, and the Felix points total shown on Felix's own in-app points page so the farm is auditable and can be unwound or repeated later. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Felix Vaults is Felix Protocol's own Morpho-curated vault product on Hyperliquid/HyperEVM (DefiLlama itself labels it 'Part of Felix'), and Felix Protocol (usefelix.net) has no live governance/equity token as of this check -- both the 'felix' and 'felix-vaults' DefiLlama pages still show no market cap. One low-quality article claimed a 'FELIX token' launched on XT exchange, but that CoinGecko listing (FELIX-3) is an unrelated tiny AI-agent memecoin trading on Uniswap V4 Base, not this Hyperliquid lending protocol, so it does not change the verdict.",
   "source_urls": [
    "https://defillama.com/protocol/felix-vaults",
    "https://defillama.com/protocol/felix",
    "https://usefelix.net/",
    "https://iq.wiki/wiki/felix-protocol",
    "https://forum.morpho.org/t/introducing-felix-vaults/2047",
    "https://airdrops.io/felix/",
    "https://www.coingecko.com/en/coins/felix-3",
    "https://www.ainvest.com/news/felix-token-launch-tactical-play-defi-equity-pivot-2602/",
    "https://www.kucoin.com/news/flash/felix-first-hip-3-platform-on-hyperliquid-announces-shutdown"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "current": {
  "farm_steps": [
   "Current (rebranded from its earlier name 'Pebble') runs three live products in one Sui app: an isolated lending market, a one-click 'Multiply' leverage tool (looping up to 9x, reportedly 9.8x on some pairs), and on-chain isolated Margin markets. Deposit into the lending market or open a Multiply position on one of its named isolated markets (Main, AltCoin, Ember, MatrixGold, Ethena). Cost: $25-50 of capital plus a few dollars of Sui gas. Time: 15-20 minutes to set up a position.",
   "Current's largest real pools by TVL are USDC, USDSUI, SVBTC, SUI and HASUI; its most-promoted pair is the haSUI-SUI Multiply vault, advertised with APRs near 19-20% and leverage near 9-9.8x. Open or add to a haSUI-SUI or USDC position specifically, since that is the pair Current itself highlights. Cost: Gas only if adding to an existing deposit, about $2-4. Time: 10 minutes.",
   "Current runs a named rewards programme called 'Current Points', paid in seasons: Season 2 ended around August 2026 with over 52,000 wallets, and Season 3 is live as of late November 2026, distributing 86,100 SUI plus 5,000,000 CRT over a 123-day season. Keep depositing and borrowing on Current itself to keep earning CRT and SUI points in the current season. Cost: No extra cost beyond normal gas for deposits/borrows, a few dollars a week. Time: A few minutes weekly to re-check accrual; season runs 123 days.",
   "CRT, as farmed on Current, is a points unit, not yet a listed, tradeable token under Current's own name on CoinGecko/CoinMarketCap as of this check — other unrelated tickers share the 'CRT' symbol elsewhere. Hold the position through this 123-day Season 3 window (ending roughly in early 2027) so your points accrue across the full season rather than a partial one. Cost: Capital stays locked/at-risk in the position; no added fee. Time: Hold for the ~123-day Season 3 duration.",
   "Current has been through two private Move-ecosystem audits plus a public Sherlock audit contest (March 6-16, 2026, 1,220 submissions, 2 highs and 4 mediums found and fixed) before scaling TVL — check its CertiK Skynet page and audit reports before sizing a position, since this is still a sub-$50M-TVL pre-token Sui protocol with real smart-contract risk. Cost: No cost to review audits; use only capital you can afford to risk. Time: 15-20 minutes to read audit summaries.",
   "No official token sale, TGE date, or exchange listing for a 'Current' or 'CRT' governance token was found as of this check (Dec 1, 2026) beyond the points programme described above. Watch Current's own X account (@CurrentSUI) and site for any future token or claim announcement rather than trusting third-party airdrop-claim links. Cost: Free to monitor; never pay a fee to 'unlock' a claim. Time: 5 minutes periodically to check official channels.",
   "Log your wallet address, deposit/borrow dates, the specific Current market used (e.g. haSUI-SUI Multiply or the USDC lending pool), and your Current Points Season 3 standing, so you can track progress against the 123-day season and decide whether to unwind or roll into a future season. Cost: No cost beyond keeping the log. Time: 5 minutes per update."
  ],
  "verification": {
   "reasoning": "Current (lending protocol on Sui, formerly named 'Pebble', not to be confused with the unrelated fintech 'Current' or gaming project 'Pebble Finance'/'Pebble City') shows no evidence of an already-trading token tied to it or a parent/sibling protocol. Its on-chain rewards are paid out as 'Current Points' in seasons (Season 2 ended ~Aug 2026 with 52,000+ wallets; Season 3 live as of Nov 2026 distributing 86,100 SUI + 5,000,000 CRT over 123 days), and CRT functions as an off-chain points unit rather than a listed, tradeable token under Current's name on CoinGecko/CoinMarketCap. No TGE, listing, or governance-token announcement for Current/CRT was found as of Dec 1, 2026.",
   "source_urls": [
    "https://defillama.com/protocol/current",
    "https://sherlock.xyz/case-studies/current-finance-x-sherlock-securing-suis-capital-efficiency-engine-before-launch",
    "https://tokenterminal.com/explorer/projects/current/about",
    "https://www.alchemy.com/dapps/current",
    "https://www.kucoin.com/news/insight/SUI/6b0b20b4fe5fdf0007d5d119",
    "https://www.kucoin.com/news/insight/SUI/6a7effc1ec098c0007100447",
    "https://www.kucoin.com/news/insight/SUI/6adbfe9c3f52a20007f3fb6e",
    "https://skynet.certik.com/projects/current"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "agni-finance": {
  "farm_steps": [
   "Agni Finance is a concentrated-liquidity DEX and token launchpad on Mantle (live since Jul 2023), ranked 60th on this pre-token board with ~$15M TVL; its own swap interface is at agni.finance/swap, not a generic placeholder. Cost: under $3 of gas for the first transaction. Time: 5 minutes.",
   "No currently-live named points or airdrop programme was found as of this check: Agni's 2023 blog promised a ve(3,3) governance token called $AGNI with a Q1 2024 TGE, but as of Dec 2026 no AGNI coin trades on CoinGecko or CoinMarketCap, so this remains an unfulfilled, not an active, programme. Cost: no cost to verify. Time: 10 minutes.",
   "The one documented action is depositing into Agni's own concentrated-liquidity pools on Mantle (fee tiers of 0.01%, 0.05%, 0.3% and 1%, per RootData) — add liquidity to a real, deep pair such as USDT/USDC or WMNT/USDT on agni.finance/add. Cost: $25 of capital plus about $4 of gas on Mantle. Time: 15 minutes to set up.",
   "Route at least 3 separate swaps through Agni Finance's own interface at agni.finance/swap (not an aggregator), since DefiLlama credits Agni with roughly $6.9B of cumulative DEX volume on Mantle that only counts trades through its own pools. Cost: about $3 to $6 of gas for the extra swaps. Time: 15 to 30 minutes.",
   "DefiLlama's own daily TVL snapshot for Agni Finance is a UTC daily series, so hold the LP position for at least 30 days (more than a month of daily snapshots) to make sure the activity is counted in several of Agni's own recorded data points. Cost: the $25 stays in the position. Time: 30 days.",
   "Agni Finance was built with an insurance pool meant to protect launchpad participants from price declines (per its own 2023 announcement); check agni.finance directly for any live launchpad or insurance-pool listing before committing more funds, rather than trusting a third-party claim site. Cost: no fee to check, never pay to claim. Time: 10 minutes.",
   "Since no live $AGNI token or rewards dashboard exists yet, watch Agni Finance's own official X account (@Agnidex) and agni.finance for any future TGE or points-programme announcement before assuming a reward is claimable. Cost: nothing but the time to check. Time: 5 minutes a week."
  ],
  "verification": {
   "reasoning": "Agni Finance is an independently-branded CLMM DEX and launchpad on Mantle, not a rebrand or sub-product of Mantle Network or any other already-tokenized protocol. Its 2023 launch post promised a ve(3,3) governance token ($AGNI) with a Q1 2024 TGE, but no AGNI coin is listed on CoinGecko or CoinMarketCap today (Dec 2026); an unrelated 'Agni' token found on Base/Coinbase is a distinct, unaffiliated $39K-cap asset with no connection to this Mantle DEX. No evidence of a parent company or sibling already-trading token was found.",
   "source_urls": [
    "https://defillama.com/protocol/agni-finance",
    "https://medium.com/@Agnidex/agni-launched-on-mantle-network-unleashing-defi-potential-9dd2ba251d3f",
    "https://bitbytecrypto.medium.com/mantle-moonshot-week-01-step-by-step-tutorial-c2dd10144149",
    "https://www.rootdata.com/projects/detail/agni?k=ODY0Mg%3D%3D",
    "https://www.coinbase.com/price/base-agni"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "hylo-protocol": {
  "farm_steps": [
   "Hylo runs a named points programme, the XP System (seasons, e.g. Season 0 then Season 1), where every dollar held in its products earns XP daily and climbs tiers with 'crowns' and boosts, per Hylo's own docs. Cost: no extra cost beyond gas to deposit. Time: 10 minutes to review.",
   "Mint Hylo's own decentralized stablecoin hyUSD on Solana, which is backed by a shared pool of liquid staking tokens (e.g. JitoSOL) rather than a single issuer, and hold it instead of swapping it away. Cost: $25 of capital plus about $4 of Solana gas. Time: 15 minutes to set up.",
   "Deposit that hyUSD into Hylo's Earn Pool to mint eHYUSD, the protocol's yield-bearing token that compounds LST staking revenue each epoch, which both earns yield and stacks extra XP per Hylo's docs. Cost: about $3 to $6 of extra gas. Time: 15 to 30 minutes.",
   "Optionally open one of Hylo's named leveraged tokens (xSOL, xBTC, or xHYPE) with a small amount to diversify the XP-earning footprint across its product line, since XP accrues per dollar held in any Hylo product. Cost: about $10 to $20 of extra capital and a few dollars of gas. Time: 15 minutes.",
   "Make one more qualifying action in a Hylo product at least weekly, since Hylo's XP accrues daily but season boundaries (e.g. the Season 0 to Season 1 transition) are when past activity gets locked in or boosted. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the position across a full XP season rather than days, since as of this check Hylo has announced an XP system and seasons but no confirmed $HYLO token or TGE date, per ainvest.com's June 2026 report. Cost: the ~$35-45 stays deployed. Time: one full season (weeks to months).",
   "No official airdrop or token has been confirmed for Hylo as of this check; watch Hylo's own app, docs, and X account for an announcement before trusting any third-party claim page or 'claim your HYLO' link. Cost: no fee to check, never pay to claim. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Hylo is an independently VC-funded Solana DeFi protocol (seed/strategic rounds from Robot Ventures, Solana Ventures, and Colosseum) offering hyUSD, xSOL/xBTC/xHYPE, and hyloSOL — no evidence it is a rebrand, subsidiary, or sub-product of any other protocol. It runs a pre-TGE XP points system but has not launched a $HYLO token; as of a June 2026 report it had announced only a future governance token/airdrop plan with no TGE date, and Messari lists it as having no native token.",
   "source_urls": [
    "https://docs.hylo.so/introduction",
    "https://www.ainvest.com/news/hylo-token-isn-coming-point-2606/",
    "https://cryptobriefing.com/hylo-raises-1m-solana-ventures/",
    "https://www.cmointern.com/2025/08/hylo-raises-15m-seed-led-by-robot.html"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "marginfi-lending": {
  "farm_steps": [
   "marginfi rebranded to Project 0 (P0) in Sept 2025; the old app.marginfi.com now redirects to the live dApp at app.0.xyz, and it still runs only on Solana. Cost: no cost to just visit and connect a wallet. Time: 5 minutes.",
   "Deposit into one of Project 0's own native Banks (e.g. the SOL or USDC market) to activate your legacy marginfi points, which carried over 1:1 into Project 0 points per the Sept 11, 2025 launch post. Cost: about $25-50 of capital plus Solana gas. Time: 15 minutes to set up.",
   "Borrow a small, conservative amount against that deposit; under the old marginfi scheme lending earned 1 point per dollar per day and borrowing earned 4, and Project 0 has not published a replacement rate, so keep leverage light. Cost: about $3-6 of gas for the borrow. Time: 15-30 minutes.",
   "Stake SOL for Project 0's own LST on its Stake page, or run a position inside its ML-trained P0 Vaults (built with Gamma, announced Aug 2026), to pick up the extra points the launch post promised LST minters. Cost: amount staked plus gas; no separate fee to stake. Time: 10 minutes.",
   "No MRGN or P0 token has launched as of this check (confirmed via Project 0's own docs and a 23 Nov 2026 tracking page) despite a proposed 20%-to-community supply split, so treat any 'claim' site as fake and only trust app.0.xyz. Cost: nothing beyond your existing deposit. Time: 5 minutes to verify the official URL.",
   "Keep the deposit live; Project 0's roadmap tied token design to finishing lending integrations (Kamino, Jupiter Lend), which it says reached about 98% of Solana lending TVL by April 2026, so a points snapshot could land anytime. Cost: your $25-50 stays deployed and earning interest. Time: ongoing, check monthly.",
   "Log your wallet, deposit and borrow dates, and Project 0's own Portfolio page (where points and your 10%-forever referral share show) so you can check eligibility against whatever snapshot rules Project 0 eventually posts on blog.0.xyz. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "marginfi rebranded internally to 'Project 0' (P0) in Sept 2025, same team and lending program, new app at app.0.xyz. A secondary source (icodrops.com) claims a Nov 2025 TGE, but this is contradicted by more authoritative and more recently dated sources: Project 0's own docs, DefiLlama's live protocol page, and a detailed tracker dated 23 Nov 2026, all of which show no MRGN or P0 token has launched and no ticker exists. Since the rebrand produced no already-trading token of its own or any parent, and there is no tie to another tokenized protocol, this protocol remains genuinely pre-token.",
   "source_urls": [
    "https://docs.marginfi.com/introduction/what-is-project-0",
    "https://defillama.com/protocol/marginfi",
    "https://solanaguides.com/marginfi-airdrop-guide",
    "https://icodrops.com/marginfi/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "decibel": {
  "farm_steps": [
   "Decibel is an onchain perps/spot exchange on Aptos, incubated by Aptos Labs but run by the separate Decibel Foundation; its mainnet trading fees are paid in APT and burned, but Decibel itself has no live token yet. Deposit USDC into its own margin account via the Decibel app at decibel.trade. Cost: ~$25-50 of USDC plus Aptos gas. Time: 15 minutes.",
   "Decibel's named rewards programme is 'Amps' (Season 0 ended at mainnet launch; Season 1 runs on mainnet now), explicitly described by the project as an input to a future Token Generation Event. Open a small hedged perp position on Decibel's CLOB to start accruing Season 1 Amps. Cost: ~$25 margin, ~$3-5 gas. Time: 20 minutes.",
   "Provide liquidity to Decibel's own Decibel Liquidity Provider (DLP) vault, the shared market-making/liquidation pool named in Decibel's documentation, since DLP liquidity provision is one of the three activities Amps are emitted against (alongside trading and referrals). Cost: ~$25-50 deposit, ~$3 gas. Time: 15 minutes.",
   "Trade at least one of Decibel's real markets beyond plain crypto pairs -- it lists tokenized-equity perps like SPY, QQQ and EWY, and commodity perps like XAU, XAG and WTI -- to generate the 'organic trading' activity Decibel says Amps reward over idle deposits. Cost: ~$3-6 gas per trade. Time: 10-15 minutes weekly.",
   "Keep the position open across more than one Amps accounting period: Decibel runs seasons (Season 0, now Season 1) rather than a fixed daily snapshot, so hold through at least one full season boundary rather than a single day. Cost: capital stays deposited. Time: several weeks, tied to Decibel's season length.",
   "Decibel's own TGE is only 'expected Q4 2026' per its Season 1 Amps guide and remains unconfirmed (Polymarket's 'Will Decibel launch a token by Dec 31 2026' market sat at roughly 3% as of late Nov 2026), so check Decibel's own Discord/X and docs.decibel.trade rather than any third party before claiming anything. Cost: no cost to check. Time: 10 minutes.",
   "Log the wallet, every Decibel deposit/trade/withdrawal date, and the Season (0 or 1) each action fell in, since Amps allocation is season-based rather than a single ongoing counter -- this makes it possible to reconcile against any future Decibel Foundation TGE snapshot. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Decibel is a fully onchain perps/spot exchange on Aptos, incubated by Aptos Labs but operated by the separate Decibel Foundation; it is architecturally and economically tied to Aptos (fees are paid in APT and burned) but is not itself governed by APT or any other already-trading token. Its own planned token is still unconfirmed: Decibel's Season 1 Amps guide describes a Token Generation Event only 'expected Q4 2026,' and a Polymarket market on 'Will Decibel launch a token by Dec 31 2026' priced that at roughly 3% as of late November 2026, so as of this check (Dec 1 2026) no Decibel token has launched and no evidence ties it to another already-trading token besides the ecosystem link to APT.",
   "source_urls": [
    "https://decibel.trade/",
    "https://docs.decibel.trade/",
    "https://airdrops.io/decibel/",
    "https://chainwire.org/2026/02/26/decibel-launches-fully-onchain-perpetuals-exchange-on-aptos-mainnet/",
    "https://app.blockworks.com/report/decibel-building-towards-the-world-s-most-powerful-and-trusted-decentralized-exchange",
    "https://polymarket.com/event/will-decibel-launch-a-token-by/will-decibel-launch-a-token-by-december-31-2026",
    "https://medium.com/decibel-trade/decibel-two-months-on-invite-only-mainnet-bbbd2c71b60f",
    "https://aptosnetwork.com/currents/decibel-builder-codes-opening-up-the-onchain-trading-engine"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "bisonfi": {
  "farm_steps": [
   "BisonFi is DefiLlama's own \"Prop AMM\" sub-category under Dexs on Solana: unlike Raydium or Orca it has no public LP pool to deposit into -- its roughly $20M TVL is proprietary inventory the operator quotes with, not user liquidity, so there is no deposit/supply/stake action to farm here. Cost: no capital required to start. Time: 10 minutes to confirm.",
   "Reports (ChainCatcher, Phemex, Dec 2025) said Forward Industries (NASDAQ: FORD/FWDI) built BisonFi, but by Feb 2026 Forward Industries publicly stated the prop AMM is not its initiative (SolanaFloor); no BisonFi-branded token or claim page exists as of this check, so there is nothing named to farm toward. Cost: no fee to verify. Time: 15 minutes.",
   "The only documented way to interact with BisonFi today is passively: route swaps through Jupiter's aggregator on Solana and let Jupiter's smart-order-router fill against BisonFi's quote when it is tightest -- you cannot choose BisonFi directly, so just use Jupiter's normal swap UI for SOL or USDC pairs. Cost: normal Solana swap gas, under $1. Time: 5-10 minutes per swap.",
   "BisonFi's one named, documented product beyond spot quoting is Jupiter Forecast, a 15-minute BTC up/down prediction market that runs under the bisonfi provider ID on Jupiter's Prediction API (developers.jup.ag); outcome tokens are Token-2022 mints you can also trade via Jupiter's Swap API. Cost: 5 to 250 USDC per Forecast order (API-enforced minimum). Time: each round settles in 15 minutes.",
   "No named points, rewards, or airdrop programme for BisonFi was found as of this check (no public site, docs, or dashboard beyond its DefiLlama and TokenTerminal listings) -- watch Forward Industries' and the bisonfi Jupiter provider's official channels rather than assuming one exists. Cost: nothing -- this step is monitoring only. Time: 5 minutes a week to check.",
   "If you do trade Jupiter Forecast's bisonfi-provider BTC rounds, log each round's open/close time, side taken, and USDC in/out, since positions settle atomically every 15 minutes with no claim step -- winning outcome tokens redeem automatically on the issuer side. Cost: nothing but the log. Time: 5 minutes per round logged."
  ],
  "verification": {
   "reasoning": "Early reports (ChainCatcher/Phemex, Dec 2025) said Forward Industries (NASDAQ: FORD/FWDI), the large public Solana-treasury company, built BisonFi, which would tie it to a tokenized-equity issuer (FWDIB bStocks) rather than a crypto token; but by Feb 2026 Forward Industries publicly denied BisonFi is its initiative (SolanaFloor), and DefiLlama itself still lists BisonFi as an independent 'Prop AMM' sub-category entry with no CoinGecko token mapping. No BisonFi-branded crypto token, points programme, or official site/docs were found. Given the conflicting ownership claims and the denial, this cannot be confidently called excluded or clear.",
   "source_urls": [
    "https://defillama.com/protocol/bisonfi",
    "https://www.chaincatcher.com/ja/article/2226799",
    "https://cryptobriefing.com/forward-industries-bisonfi-amm-solana-launch/",
    "https://solanafloor.com/news/prop-amm-bison-fi-continues-to-lead-solana-weekly-dex-trading-volume",
    "https://solanafloor.com/news/forward-industries-bisonfi-climbs-ranks-solana-prop-amm-race",
    "https://forwardindustries.com/insights/forward-industries-and-superstate-launch-tokenized-fwdi-public-shares-on-solana",
    "https://developers.jup.ag/docs/prediction/forecast",
    "https://tokenterminal.com/explorer/projects/bisonfi"
   ],
   "tier": "A-deep",
   "verdict": "inconclusive"
  }
 },
 "august-digital": {
  "farm_steps": [
   "August Digital (formerly Fractal) curates non-custodial USDC lending vaults on Morpho, including the live 'August USDC V2' vault on Monad confirmed via Morpho's app listing. Deposit into that named vault from a fresh wallet holding only the funds you plan to risk. Cost: $25-$50 of USDC plus a few dollars of Monad gas. Time: 15 minutes to set up.",
   "August's own docs state it runs an institutional margin/prime-brokerage layer with no named retail points programme of its own as of this check; its retail arm is Upshift Finance, built on top of August as custody layer per docs.augustdigital.io. Cost: No cost, just research time. Time: 10 minutes.",
   "Upshift (not August Digital itself) runs a named 'Points' programme across 'Season 1' and 'Season 2', rewarding deposits into vaults like earnAUSD on Monad; this is not officially confirmed to lead to a token, so treat it as speculative. Cost: No extra cost beyond the vault deposit. Time: 10 minutes to check the points dashboard.",
   "DefiLlama shows August Digital's TVL up 78% over 7 days to $22M (age 73 days, listed 2026-09-02); make one more deposit, withdrawal, or vault action on August's own Morpho vault weekly so activity spans more than one snapshot. Cost: About $2-$4 of gas per extra action. Time: 10 minutes a week.",
   "Hold the vault position at least 73 days, matching August Digital's own on-chain age since its 2026-09-02 DefiLlama listing date, so the activity window covers the protocol's entire tracked history to date. Cost: Capital stays deposited; no added cost. Time: 73+ days.",
   "Before withdrawing, check the Morpho vault page for 'august-usdc-v2' directly or app.upshift.finance, not a third-party points aggregator, since neither August Digital nor Upshift has confirmed an airdrop as of this check. Cost: No fee to check; never pay to claim. Time: 10 minutes.",
   "Log the wallet, dates, the vault name (August USDC V2 on Morpho/Monad), and any Upshift Season 1/2 points accrued, since August Digital has no confirmed token or named rewards programme; watch augustdigital.io and upshift.finance for news. Cost: No cost beyond the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "August Digital (an institutional on-chain prime-brokerage platform, formerly named 'Fractal'/Fractal Network Ltd., not to be confused with the unrelated Fractal Bitcoin/FB token) curates non-custodial USDC lending vaults on Morpho (e.g. the live 'August USDC V2' vault on Monad) and underlies the separate retail product Upshift Finance. No evidence was found that August Digital, Fractal Network, or Upshift has an already-trading token; Upshift runs an unconfirmed Points programme (Seasons 1-2) but states explicitly it is not confirmed to lead to a token airdrop. The pre-token label appears accurate as of this check.",
   "source_urls": [
    "https://augustdigital.io/",
    "https://docs.augustdigital.io/",
    "https://defillama.com/protocol/august-digital",
    "https://app.morpho.org/monad/vault/0x80017bF0f793EBbE9679Cd61ff0e395B62CAbB59/august-usdc-v2",
    "https://tokenterminal.com/explorer/projects/fractal-protocol/about",
    "https://www.drops.bot/airdrops/upcoming/upshift",
    "https://www.upshift.finance/use-cases/chains",
    "https://app.upshift.finance/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "mystic-finance-lending": {
  "farm_steps": [
   "Mystic Finance's own curated vaults on mysticfinance.xyz name real markets like TBILL/USDC, mGLO/USDC, wstETH/USDC and XAUt/USDC; pick one of these named vaults (not a generic placeholder) and supply a small amount of USDC or USDCx from a fresh wallet. Cost: $25 of capital plus about $3-5 of gas. Time: 15 minutes to set up.",
   "Mystic runs on five live EVM networks (Ethereum, Base, Plume, Flare, Citrea) plus a Canton Network deployment it lists as 'coming soon'; confirm which chain your deposit landed on (the manifest shows Flare, Citrea and Plume Mainnet) since vault APYs and LLTVs differ by chain. Cost: no extra cost, just a confirmation step. Time: 5 minutes.",
   "If you hold PLUME, stake it directly on Mystic for myPLUME, Mystic's own named liquid-staking receipt token (reported APY around 4%), rather than just supplying a stablecoin vault; myPLUME keeps accruing validator rewards while staying usable elsewhere in DeFi. Cost: any amount of PLUME plus normal gas. Time: 10 minutes.",
   "As of this check, no live, named points or airdrop programme is advertised on Mystic's current site; the only points campaign found was the 2024 pre-mainnet 'Mystic Adventure Quest' Galxe series tied to Soulbound 'Arcane Key' artifacts, which predates this listing. Do not assume it is still active -- watch Mystic's official Twitter/Discord for any new season before counting on rewards. Cost: no cost to check. Time: 10 minutes.",
   "Octarine, an RWA instant-redemption liquidity layer built by the same Mystic team (octarine.finance), is a separate live product that plugs into Mystic's vaults for instant exits; if you want exposure beyond lending, check whether Octarine itself has any named incentive live, since it is a sibling product, not Mystic's own token. Cost: no cost to check. Time: 10 minutes.",
   "Hold the Mystic position for at least 30 days, longer than the roughly weekly TVL snapshot cadence DefiLlama uses for this board, then use Mystic Monitoring (the protocol's own named position-alert tool) to watch your vault for rate, oracle or price changes before deciding to withdraw. Cost: the deposited capital stays locked in, no added fee. Time: 30 days.",
   "Before withdrawing, check app.mysticfinance.xyz directly for any newly announced rewards and log the wallet, chain (Flare/Citrea/Plume), vault name (e.g. TBILL/USDC) and dates; never pay a third party to 'unlock' a reward since Mystic has not published a live token or claim page as of this check. Cost: no cost beyond keeping the log. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Mystic Finance (mysticfinance.xyz) is a Morpho-stack RWA/crypto lending market live on Ethereum, Base, Plume, Flare and Citrea, with Canton Network listed as 'coming soon'; its only distinct sibling product found, Octarine (octarine.finance), is an RWA instant-redemption RFQ DEX built by the same team but shows no evidence of its own trading token either. Searches for a Mystic Finance token (MYST, MYSTIC, etc.) turned up only unrelated coins (Mysterium, Mystify, MYSTCL, a near-worthless Solana 'MysticDAO'), none tied to mysticfinance.xyz. No credible evidence was found that this protocol is a rebrand/subsidiary of an already-tokenized project, or that it has itself launched a token since the DefiLlama snapshot -- it still looks genuinely pre-token.",
   "source_urls": [
    "https://mysticfinance.xyz/",
    "https://docs.mysticfinance.xyz/",
    "https://defillama.com/protocol/mystic-finance-lending",
    "https://octarine.finance/",
    "https://docs.octarine.finance/",
    "https://medium.com/@Mystic_finance/introducing-the-mystic-adventure-quest-series-ch-1-mystic-devnet-expedition-20718701e09e",
    "https://flare.network/news/first-ever-modular-lending-for-xrp-debuts-on-flare-via-morpho-and-mystic",
    "https://www.tradingview.com/news/coinmarketcal:b87ef4e24094b:0-plume-liquid-staking-goes-live-on-mystic-finance-with-myplume-receipt-token-17-sep-2026/"
   ],
   "tier": "A-deep",
   "verdict": "clear"
  }
 },
 "tempo-stablecoin-dex": {
  "farm_steps": [
   "Tempo's own docs confirm the chain has no native token and no announced airdrop; the enshrined Stablecoin DEX is TIP-20 order-book trading between stablecoins like pathUSD. Open a Tempo-compatible wallet and bridge a small stablecoin balance in. Cost: about $3-5 of gas. Time: 10 minutes.",
   "Place a handful of resting limit orders directly on the Stablecoin DEX order book (not through a third-party aggregator) between two TIP-20 stablecoins, so the activity is attributed to Tempo's own exchange. Cost: $25 of capital. Time: 15 minutes.",
   "Check Tempo's blog periodically for time-limited programs like the Earn boost (Tempo x Privy) since Tempo runs ad-hoc rate boosts rather than a permanent points ladder; join only if you already use that rail. Cost: no extra cost. Time: 5 minutes to check.",
   "Keep the position live through at least one named network upgrade (Tempo numbers its hardforks T0, T1, T2...) so the wallet shows continuity rather than a single deposit. Cost: capital stays parked. Time: 30+ days.",
   "Log the wallet address, dates and order IDs; re-check tempo.com/blog directly for any future token or airdrop news rather than trusting third-party airdrop-farming sites. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Tempo is Stripe/Paradigm-incubated L1 for stablecoin payments; its own docs and third-party trackers confirm Tempo has no native token and no airdrop has been announced, and its enshrined Stablecoin DEX (TIP-20 order book) is a protocol feature, not a rebrand of an already-tokenized project.",
   "source_urls": [
    "https://tempo.com/developers/docs/protocol/exchange/spec",
    "https://eco.com/support/en/articles/18508682-does-tempo-have-a-token-coin-fees-and-airdrop-questions"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "communityv3": {
  "farm_steps": [
   "CommunityV3 is literally Uniswap V3's bytecode redeployed with the factory owner burned, so there is no team or company behind it to issue a token; it offers 25 fee tiers from 0.01% to 5% instead of Uniswap's usual four. Cost: no cost to verify. Time: 5 minutes.",
   "Pick one of the deepest CommunityV3 pools on Ethereum (check communityv3.org's own pool list, not a dashboard aggregator) and add liquidity in a tight-but-safe range for a stable pair. Cost: $25 capital, ~$6 gas. Time: 15-20 minutes.",
   "Because 100% of swap fees go to LPs with no protocol cut, your own return is the whole incentive here; there is no points ladder to chase, so track LP fee accrual yourself instead of a claim page. Cost: no extra cost. Time: 10 minutes to set up tracking.",
   "Rebalance or re-add the position at least once if price drifts out of range, producing more than one on-chain action tied to the CommunityV3 pool contract. Cost: ~$5 gas. Time: 10 minutes.",
   "Record the pool address and your LP token ID; since there is no company or governance token here, there is nothing to 'claim' later beyond withdrawing your own fees. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "CommunityV3 is a permissionless, unmodified redeploy of the Uniswap V3 contracts on Ethereum with the factory-owner key burned so the protocol fee can never be switched on; it is not operated by Uniswap Labs and carries no admin key or team token, so it is not a secret rebrand of an already-tokenized protocol.",
   "source_urls": [
    "https://communityv3.org/",
    "https://defillama.com/protocol/communityv3",
    "https://github.com/duneanalytics/spellbook/pull/10086"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "y10k-capital": {
  "farm_steps": [
   "Y10K Capital runs curated vaults on Morpho, including the Y10k AUSD Vault on Monad; no named points programme is published for Y10K itself as of this check, so farm by using its actual vault products and watching its own channels for any later launch. Cost: no cost to check. Time: 10 minutes.",
   "Deposit a small AUSD (or other listed) position into the Y10k AUSD Vault directly on app.morpho.org under Y10K's curator address, not through a generic Morpho aggregator link. Cost: $25 capital, ~$5 gas. Time: 15 minutes.",
   "Review the vault's allocation tab to see which underlying markets (e.g. AUSD-backed strUSD markets) your deposit is actually routed into, and note the curator (RockawayX) behind the risk parameters in your log. Cost: no extra cost. Time: 10 minutes.",
   "Leave the position deposited through at least one full rebalancing cycle so the vault shows repeat usage rather than a single deposit snapshot. Cost: capital stays parked. Time: 30+ days.",
   "Before withdrawing, check Y10K Capital's own site and RootData/DeFiLlama listing for any newly announced token, since risk curators in this category have launched reward tokens before. Cost: free. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Y10K Capital is an onchain capital-allocation vehicle whose risk operations are run by curator RockawayX on Morpho markets (e.g. the Y10k AUSD Vault on Monad); DeFiLlama and RootData describe it as an allocator/curator, and no evidence of an already-trading Y10K token or tie to a tokenized parent was found.",
   "source_urls": [
    "https://app.morpho.org/monad/vault/0xA2fa4CeD4E2d448D084f5a15011b3564922119d6/y10k-ausd-vault",
    "https://investors.defillama.com/protocol/y10k-capital",
    "https://www.diadata.org/map/defi-vaults-lending/entity/y10k-capital/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "fstswap": {
  "farm_steps": [
   "FstSwap has not published its own named rewards or points programme as of this check; it is a plain AMM on BNB Chain, so farm by using its own swap and pool pages directly rather than assuming a hidden campaign exists. Cost: no cost to verify. Time: 10 minutes.",
   "Add a small amount of liquidity to one of FstSwap's active BEP-20 pairs through its own interface, confirming the pool address matches what DeFiLlama lists for FstSwap. Cost: $25 capital, ~$2 gas (BNB fees are low). Time: 15 minutes.",
   "Route at least two or three separate swaps through FstSwap's own swap page in different weeks rather than a one-time deposit, so wallet history shows ongoing use of this specific AMM. Cost: ~$1-2 gas per swap. Time: 10 minutes per session.",
   "Keep the LP position open for at least 30 days and note the pair, pool share and any fee APR shown on FstSwap's own app. Cost: capital stays parked. Time: 30 days.",
   "Periodically check FstSwap's own Twitter/X and site for any future token announcement before assuming a reward program exists; do not rely on generic BNB Chain airdrop-alliance pages as a substitute. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "FstSwap is described consistently (DeFiLlama, Blockspot) as a standard AMM swap/liquidity app on BNB Chain; no dedicated FstSwap token, points programme, or tie to an already-tokenized parent was found, only generic BNB Chain ecosystem campaigns unrelated to this specific protocol.",
   "source_urls": [
    "https://defillama.com/protocol/fstswap",
    "https://blockspot.io/nl/exchange/fstswap/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "neutral-trade": {
  "farm_steps": [
   "Neutral Trade publishes a named 'NT Points' programme on docs.neutral.trade that rewards capital deposited into its Neutral Strategy Vaults, scaled by amount and duration, plus a referral cut from the vault's own management fee. Cost: no cost to check. Time: 10 minutes.",
   "Pick one KYB-verified strategy vault listed on neutral.trade/strategies (e.g. a market-neutral vault on Solana) and deposit a modest amount to start accruing NT Points. Cost: $25 capital, ~$3 gas. Time: 15 minutes.",
   "Generate your own referral link from the Neutral Trade rewards page and note it in your log, since referral NT Points come from the curator's fee rather than the depositor paying extra. Cost: no extra cost. Time: 10 minutes.",
   "Leave the vault position open and check the NT Points dashboard weekly rather than withdrawing early, since points accrue continuously while capital stays deployed. Cost: capital stays parked. Time: 30+ days, 5 min/week.",
   "No NT token has been confirmed as of this check, per Neutral Trade's own docs and airdrops.io; only claim from docs.neutral.trade or the official app, never a third-party claim link. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Neutral Trade runs a named 'NT Points' programme (per its own docs at docs.neutral.trade/neutral-trade-points) tracking deposits into its Neutral Strategy Vaults; third-party airdrop trackers confirm no token has been officially confirmed yet, and no tie to an already-tokenized parent entity was found.",
   "source_urls": [
    "https://docs.neutral.trade/neutral-trade-points",
    "https://airdrops.io/neutral-trade/",
    "https://docs.neutral.trade/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "theo-network-thbill": {
  "farm_steps": [
   "Theo Network's own app (app.theo.xyz/points) runs a named thUSD Points Program that replaced the earlier thBILL points programme on June 25, 2026; no Theo Network token has been confirmed despite the active points ladder. Cost: no cost to check. Time: 10 minutes.",
   "Complete Theo's onboarding and KYC where required, then mint or hold a small position in thBILL (its tokenized Treasury-bill product) or thUSD on one of its supported chains like Arbitrum or Base. Cost: $25 capital, ~$5 gas. Time: 20 minutes (KYC may add time).",
   "Grab a referral code from the Theo points dashboard; referrers get a 10% points boost on referred TVL and referees get a 10% sthUSD boost, per Theo's own program terms. Cost: no extra cost. Time: 10 minutes.",
   "Hold the thBILL/thUSD position through several weekly points distributions (Theo pays points out on a weekly cadence) rather than withdrawing immediately. Cost: capital stays parked. Time: 30+ days.",
   "Do not confuse this project with the unrelated 'THEO' token from Autheo (a different Internet-OS project trading on Hydrex); only track rewards from app.theo.xyz directly. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Theo Network (theo.xyz) is a distinct RWA tokenization platform whose flagship thBILL product reached a $100M market cap; it runs its own named 'thUSD Points Program' (successor to the earlier thBILL points programme) and has not confirmed a THEO governance token. Note: an unrelated project called Autheo also uses the ticker 'THEO' and already trades on Hydrex -- that is a different entity and does not implicate Theo Network.",
   "source_urls": [
    "https://usethebitcoin.com/airdrop/theo-airdrop-guide/",
    "https://airdrops.io/theo-network/",
    "https://theo.xyz/thbill",
    "https://www.autheo.com/blog/what-is-theo-token-utility-tokenomics"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "manifest-trade": {
  "farm_steps": [
   "Independent research explicitly confirms Manifest Trade is unrelated to the MANIFEST memecoins sharing its name and currently has no token; it runs a central limit order book (CLOB), the 'spiritual successor to Openbook and Serum.' Cost: no cost to verify. Time: 5 minutes.",
   "Fund a Solana wallet and place both a resting limit order and a market order directly on Manifest's own CLOB interface for a liquid pair, since the order book charges no trading fee. Cost: $25 capital, ~$1 SOL gas. Time: 15 minutes.",
   "If available, mint one of Manifest's tokenized CLOB liquidity positions (its 2026 feature bringing LP-style exposure to order-book depth) instead of only resting single orders. Cost: ~$25 additional capital. Time: 15-20 minutes.",
   "Repeat order placement/cancellation at least weekly so trading activity on Manifest's own program ID shows up across multiple on-chain epochs, not a single session. Cost: ~$0.50-1 gas per session. Time: 10 minutes/week.",
   "Log wallet, order IDs and dates; watch manifest.trade's own channels directly for any future token news rather than conflating it with MANIFEST memecoin chatter. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Independent coverage (Solana Compass) explicitly states Manifest Trade 'is not linked to the MANIFEST memecoins that share its name, and it has no token' -- it is a zero-fee, central-limit-order-book spot exchange on Solana, the spiritual successor to Openbook/Serum, with no evidence of ties to an already-tokenized entity.",
   "source_urls": [
    "https://solanacompass.com/projects/manifest",
    "https://defillama.com/protocol/manifest-trade"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "avant-aveth": {
  "farm_steps": [
   "Avant Protocol's own AVANT governance token has an announced (twice-delayed) TGE targeting mid-September 2026, but CoinGecko still listed it as not yet tradeable at last check -- verify AVANT's live trading status yourself before farming avETH as if it were pre-token. Cost: no cost to verify. Time: 10 minutes.",
   "If AVANT is still unlaunched when you check, mint avETH by depositing WETH on Avant's own app (app.avantprotocol.com/products/aveth) and choose the Senior or Junior yield option it offers. Cost: $25 capital, ~$5 gas. Time: 15-20 minutes.",
   "Note your Season-of-points status: Avant's Season 1 points accrual already ended May 15, 2026, so confirm whether a new season is active before assuming points are still accruing on fresh deposits. Cost: no extra cost. Time: 10 minutes.",
   "Hold the avETH or staked savETH position and re-check docs.avantprotocol.com and CoinGecko weekly for the AVANT listing, since the token could go live at any time given the repeated delays. Cost: capital stays parked. Time: 30+ days, 5 min/week.",
   "If AVANT is confirmed trading by the time you check, treat this as an already-tokenized protocol rather than a farming target and reclassify accordingly. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Avant avETH is a product of Avant Protocol, whose AVANT governance token has an announced TGE that was first delayed from May to mid-September 2026; as of this check CoinGecko still shows AVANT 'currently unavailable to trade on exchanges,' so it is unclear whether the token has since launched quietly or remains pending -- public sources conflict on timing and no confirmed live trading venue was found.",
   "source_urls": [
    "https://www.bitrue.com/blog/avant-protocol-tge",
    "https://www.coingecko.com/en/coins/avant",
    "https://www.techflowpost.com/en-US/newsletter/122383"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "sygnum-fiusd-liquidity-fund": {
  "farm_steps": [
   "The FIUSD Liquidity Fund tokenizes Fidelity International's institutional money-market fund shares via Sygnum Bank's Desygnate platform on ZKsync Era; Sygnum is a regulated bank, and no points or incentive programme beyond the fund's own yield was found. Cost: no cost to check. Time: 10 minutes.",
   "Complete Sygnum's institutional onboarding/KYC (this fund targets qualified investors such as Matter Labs' treasury, not anonymous retail wallets) before attempting any deposit. Cost: varies; onboarding may have minimums. Time: 30+ minutes, multi-day approval possible.",
   "If eligible, hold the tokenized FIUSD fund units on ZKsync Era and track NAV via the Chainlink data feed Sygnum and Fidelity International jointly set up for transparency. Cost: fund minimum investment applies. Time: varies.",
   "Expect no retail airdrop mechanic here: this is an institutional RWA product, so document your holding period and NAV statements rather than looking for a points dashboard. Cost: free to document. Time: 10 minutes.",
   "Re-check Sygnum's own newsroom for any future retail access expansion before assuming this stays institution-only indefinitely. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "This is a tokenized Fidelity International money-market fund issued by Sygnum Bank (a licensed Swiss digital-asset bank) on the ZKsync Era network for client Matter Labs; Sygnum is a regulated bank, not a crypto-native project with its own trading token, and no evidence tied this fund to an already-tokenized DeFi protocol.",
   "source_urls": [
    "https://www.sygnum.com/news/sygnum-matterlabs_treasury-fidelity/",
    "https://defillama.com/protocol/sygnum-fiusd-liquidity-fund",
    "https://www.ledgerinsights.com/fidelity-international-issues-tokenized-mmf-partnering-sygnum/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "estate-protocol": {
  "farm_steps": [
   "Estate Protocol fractionalizes individual real-world properties into their own per-property tokens on Arbitrum after KYC, rather than running one speculative governance token; no exchange-listed ESTATE token or named points programme was found as of this check. Cost: no cost to check. Time: 10 minutes.",
   "Complete Estate Protocol's KYC flow and browse its curated property list, then buy a small fraction (its own site cites minimums as low as $100) of one income-generating property's token. Cost: ~$100 minimum investment, plus gas. Time: 20-30 minutes including KYC.",
   "Confirm the specific property token clears any transfer restriction before counting on reselling it, since real-estate security tokens often carry allow-lists. Cost: ~$3-6 gas. Time: 10 minutes.",
   "Hold the property-token position through at least one rental-income distribution cycle so your farm log shows an actual yield event, not just a purchase. Cost: capital stays invested. Time: 30-90 days depending on distribution schedule.",
   "Check Estate Protocol's own learn center and Twitter/X for any future platform-wide token before assuming per-property tokens imply a tradeable ESTATE governance coin. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Estate Protocol is a tokenized real-estate marketplace on Arbitrum (per its own learn center, GitHub, and press releases) where each property is fractionalized into its own per-property token after KYC; no evidence of a single speculative ESTATE governance token trading on exchanges, nor any tie to an already-tokenized parent, was found.",
   "source_urls": [
    "https://learn.estateprotocol.com/support/solutions/articles/103000233082-how-does-estate-protocol-work-",
    "https://github.com/Estate-Protocol-Home",
    "https://dapps.alchemy.com/dapps/estate-protocol"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "templar-lending": {
  "farm_steps": [
   "Templar's markets run on NEAR, not on each listed chain directly: BTC and other collateral reach Templar's NEAR-based markets through NEAR Intents and the HOT Bridge, with a Stellar-native Soroban vault layer only on the roadmap -- know this before assuming native multi-chain deposits. Cost: no cost to check. Time: 10 minutes.",
   "Deposit a small BTC (or other supported) position as collateral through Templar's actual bridge/intent flow and borrow a conservative stablecoin amount well under the liquidation threshold. Cost: $25-50 capital, ~$5-10 in bridge/gas fees. Time: 20-30 minutes.",
   "Repay the borrowed amount in full at least once to generate a complete loan cycle in your wallet history on Templar's own contracts. Cost: ~$5 gas for repayment tx. Time: 10 minutes.",
   "Keep a second, smaller collateral position open for 30+ days so the account shows sustained use of Templar specifically, not a single open-close pair. Cost: capital stays parked. Time: 30+ days.",
   "No Templar token or points programme was found as of this check; watch templarfi.org's own blog and roadmap page directly rather than assuming a hidden rewards ladder exists. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Templar (templarfi.org) is a 'Cypher Lending' protocol whose markets actually run on NEAR, reaching Bitcoin, Stellar and other chains via NEAR Intents and the HOT Bridge rather than deploying natively on all listed chains; no evidence was found of an existing Templar token or a tie to an already-tokenized parent entity.",
   "source_urls": [
    "https://www.templarfi.org/frequently-asked-questions",
    "https://docs.templarfi.org/guide/architecture.html",
    "https://bitcoinmagazine.com/news/templar-launches-native-bitcoin-lending-without-intermediaries"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "vfat.io": {
  "farm_steps": [
   "vfat.io has not published a named rewards or points programme as of this check; it is a yield aggregator built on its own 'Sickle' self-custodied contracts deployed per-chain on first deposit, so farm by using its own strategy picks rather than assuming a hidden campaign. Cost: no cost to verify. Time: 10 minutes.",
   "Connect a wallet on a cheap chain it supports (e.g. Base) and deposit into one of vfat's listed Strategy contracts (for example an Aerodrome strategy) rather than a random pool, so your Sickle contract is actually created and used. Cost: $25 capital, ~$2-4 gas on an L2. Time: 15-20 minutes.",
   "Use vfat's one-click compound feature at least once instead of withdrawing the first payout, producing a second on-chain action through your personal Sickle contract. Cost: ~$1-3 gas per compound. Time: 10 minutes.",
   "Track your position with vfat's own wallet-watch tool (including its Telegram bot) for 30+ days to build a multi-week usage record tied to this specific aggregator. Cost: capital stays parked. Time: 30+ days.",
   "Since vfat has no known token, log the protocols/pools it routed you into (it integrates many underlying DeFi protocols) in case any of those, not vfat itself, later matters for other farms. Cost: free. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "vfat.io is a long-running (since 2024 on this leaderboard, but with a history predating it) multi-chain yield aggregator and portfolio manager built on its own 'Sickle' self-custodied smart-contract layer; its own documentation describes compounding and strategy tooling but no points programme or token was found, and no tie to an already-tokenized parent protocol was found.",
   "source_urls": [
    "https://vfat.io/docs/yield",
    "https://github.com/vfat-io/vfat-docs/blob/main/yield.md",
    "https://vfat.io/docs/protocols"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "adrastea-validator": {
  "farm_steps": [
   "Before depositing, check Adrastea's own X account and docs.adrastea.fi for whether ADRA has actually listed anywhere, since sources disagree on whether the governance token described there is live or still forthcoming. Cost: free to check. Time: 10 minutes.",
   "If unresolved, stake a small amount of SOL through the Adrastea Validator product to receive its adraSOL-style receipt token and keep the receipt rather than swapping it away. Cost: $25 capital plus about $2 Solana gas. Time: 15 minutes.",
   "Make one additional on-chain action (a restake, a claim, or a redelegation) through Adrastea at least every two weeks so the wallet shows repeated usage, not one deposit. Cost: about $1-2 gas per action. Time: 10 minutes every two weeks.",
   "Hold for at least 30 days and re-check docs.adrastea.fi and Adrastea's X feed for a formal ADRA listing announcement before assuming any reward is still unclaimed. Cost: the $25 stays staked. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Sources are split: Alchemy's dapp listing says Adrastea 'issues the ADRA governance token' and solanacompass notes the team renamed itself 'Adrastea is becoming ADRA' to run a validator, but No live market price, exchange listing, or contract address was confirmed proving an ADRA token is actually trading today.",
   "source_urls": [
    "https://www.alchemy.com/dapps/adrastea",
    "https://solanacompass.com/projects/adra",
    "https://defillama.com/protocol/adrastea-validator"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "phoenix-perp": {
  "farm_steps": [
   "Phoenix Perp has not published a named token or points programme as of this check; farm by opening a small, fully-hedged SOL-margined position on Phoenix's own crankless orderbook and watching Ellipsis Labs' official X account for any future airdrop criteria. Cost: $25 capital plus about $4 Solana gas. Time: 15 minutes to set up.",
   "Close and reopen the hedge weekly using Phoenix's native SOL-collateral feature (added September 2026) so your activity shows as real trading volume rather than a static deposit. Cost: about $3-6 gas per cycle. Time: 15-30 minutes weekly.",
   "Make one additional qualifying action on Phoenix itself (a new market order, a collateral top-up, or a claim) at least weekly. Cost: about $2 gas a week. Time: 10 minutes a week.",
   "Hold the position at least 45 days, spanning multiple snapshots, and only ever claim from Phoenix's or Ellipsis Labs' own official channels, never a third-party claim site. Cost: the $25 stays in the position. Time: 45 days."
  ],
  "verification": {
   "reasoning": "Phoenix Perp is built by Ellipsis Labs on Solana as a fully on-chain, crankless perpetuals exchange; a dedicated 2026 guide states explicitly there is no token announced and no confirmed airdrop, and I found no evidence tying Ellipsis Labs or Phoenix to any other already-trading token.",
   "source_urls": [
    "https://solanaguides.com/phoenix-perpetuals-guide-2026-on-chain-perps-by-ellipsis-labs-beta-airdrop-setup",
    "https://defillama.com/protocol/phoenix-perp",
    "https://www.ellipsislabs.xyz/blog-posts/introducing-phoenix-perpetuals"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "flowdesk": {
  "farm_steps": [
   "Flowdesk is a market-making firm, not a token project; it curates the named fAUSDe (Flowdesk AUSD RWA Strategy) vault on Morpho, so deposit a small amount of AUSD into that specific vault rather than any generic Morpho pool. Cost: $25 capital plus about $4 Ethereum gas. Time: 15 minutes to set up.",
   "Read the fAUSDe vault's allocation notes on Morpho before committing more, since Flowdesk's edge is RWA collateral selection, and your farm log should name which underlying markets it allocates to. Cost: free to review. Time: 15 minutes.",
   "Leave the AUSD deposited through at least one full allocation cycle rather than withdrawing immediately, so the position reflects genuine vault usage. Cost: the $25 stays deposited. Time: 60 days.",
   "Check the fAUSDe vault page on Morpho's own app, not a third-party aggregator, before withdrawing, since Flowdesk has not announced any points or token programme of its own. Cost: free to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Flowdesk is a private, VC-backed OTC market-making and liquidity firm that curates the fAUSDe RWA strategy vault on Morpho; I found no evidence of Flowdesk having, or planning, its own tradeable token.",
   "source_urls": [
    "https://www.flowdesk.co/insights/flowdesk-agora-xstocks-launch-ausd-equity-strategy-vault-on-morpho",
    "https://www.flowdesk.co/insights/flowdesk-raises-50m-series-b-led-by-cathay-innovation",
    "https://defillama.com/protocol/flowdesk"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "gamma-research": {
  "farm_steps": [
   "Confirm you are looking at Gamma Research's earnAUSD vault on Monad, not the similarly-named Gamma Strategies Uniswap LP manager that already has a trading GAMMA token -- they are different teams on different chains. Cost: free to verify. Time: 10 minutes.",
   "Deposit a small amount of AUSD into the earnAUSD vault curated by Gamma Research on Monad and keep the vault shares rather than redeeming right away. Cost: $25 capital plus Monad gas under $1. Time: 15 minutes.",
   "Review which isolated Monad credit markets Gamma Research allocates earnAUSD into, since curator risk is the main thing distinguishing this vault, and log those market names. Cost: free to review. Time: 15 minutes.",
   "Hold through at least one 60-day cycle and check Gamma Research's own vault dashboard, not a generic Monad aggregator, for any future rewards announcement before withdrawing. Cost: the $25 stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "This Gamma Research is a distinct institutional risk-curation entity that curates the earnAUSD vault on Monad; it is unrelated to Gamma Strategies (the Uniswap/Quickswap liquidity manager with the already-trading GAMMA token) and unrelated to Gamma.app.",
   "source_urls": [
    "https://defillama.com/protocol/gamma-research",
    "https://monad.xyz/blog/vaults-curators-fintech-earn-programs",
    "https://dappradar.com/dapp/gamma-strategies"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "waterline": {
  "farm_steps": [
   "Waterline builds custom Morpho vaults for partner specifications rather than running a single flagship product, so check app.morpho.org for the specific Waterline-curated vault with the asset you want before depositing. Cost: free to check. Time: 10 minutes.",
   "Deposit a small amount into the chosen Waterline vault on Ethereum and keep the vault shares rather than redeeming quickly. Cost: $25 capital plus about $4 Ethereum gas. Time: 15 minutes.",
   "Note which partner's risk framework the vault follows in your farm log, since that detail differs vault to vault. Cost: free to note. Time: 10 minutes.",
   "Hold for at least 60 days and check Waterline's own site for any future incentive announcement before withdrawing, since no named rewards programme exists today. Cost: the $25 stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "Waterline (waterline.build) is a risk-curation firm that builds Morpho vaults to client specifications; I found no evidence Waterline itself has issued or announced a tradeable token.",
   "source_urls": [
    "https://waterline.build/",
    "https://defillama.com/protocol/waterline",
    "https://github.com/DefiLlama/DefiLlama-Adapters/pull/21582"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "zoo-finance": {
  "farm_steps": [
   "Before depositing, verify on zoofi.io's own docs that you are looking at the structured-yield Zoo Finance and not the unrelated Zoo/ZOOT Telegram game token that already trades, since the names collide. Cost: free to verify. Time: 10 minutes.",
   "If confirmed distinct, deposit a small vesting token or liquidity position into one of Zoo Finance's B-Vaults on Berachain and hold the resulting principal and yield tokens rather than trading them away immediately. Cost: $25 capital plus about $3 gas. Time: 15 minutes.",
   "Claim yield-token rewards each epoch and re-deposit at least once, so the position reflects ongoing use rather than a single static deposit. Cost: about $2-4 gas per epoch. Time: 15 minutes per epoch.",
   "Hold at least 30 days and re-check both zoofi.io's official channels and CertiK's disclosure pages for any new token announcement before withdrawing. Cost: the $25 stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "There are at least two different crypto projects named 'Zoo Finance/Zoo Token': a Telegram play-to-earn game whose ZOOT/ZOO meme token already trades, and a separate structured-yield protocol matching this listing's chains. Whether the two entities are fully unrelated remains unconfirmed.",
   "source_urls": [
    "https://www.alchemy.com/dapps/zoo-finance",
    "https://www.certik.com/blog/certik-ventures-announces-investment-in-zoo-finance",
    "https://www.gate.com/blog/zoo-telegram-game-p2e-secrets-18m-users"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "lulo": {
  "farm_steps": [
   "Lulo has not published a named token as of this check; farm by depositing stablecoins into Lulo's own aggregator pool on Solana, which auto-allocates across markets like Kamino and Drift, and watch its official channels for any future programme. Cost: $25 capital plus about $2 Solana gas. Time: 15 minutes to set up.",
   "Let Lulo auto-reallocate your deposit at least once across its underlying venues rather than withdrawing immediately. Cost: no extra cost beyond the deposit. Time: 30 days passive.",
   "Make one manual top-up or partial withdrawal through Lulo's own app at least monthly so the wallet shows repeated interaction. Cost: about $2 gas per action. Time: 10 minutes monthly.",
   "Hold for at least 30 days and check Lulo's own site and X account before claiming anything. Cost: free to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Lulo (formerly FlexLend, rebranded in 2024) is a Solana stablecoin lending aggregator; I found no evidence of an existing LULO token trading anywhere.",
   "source_urls": [
    "https://www.lulo.finance/",
    "https://solanaguides.com/flexlend-airdrop-guide",
    "https://solanacompass.com/projects/lulo"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "native-credit-pool": {
  "farm_steps": [
   "Native Credit Pool has not published a named rewards programme that I could find; farm by supplying a small amount of USDC as collateral directly on its own lending market on Morph (where it is the largest lending protocol tracked) and keep the position open. Cost: $25 capital plus Morph gas under $1. Time: 15 minutes.",
   "Borrow a conservative amount against the collateral, well under the liquidation threshold, and repay it in full once to generate a real borrow-repay cycle. Cost: about $1-2 gas for the extra action. Time: 15-30 minutes.",
   "Repeat a small qualifying action on Native Credit Pool at least every two weeks across one of its other chains, such as X Layer or Robinhood Chain. Cost: about $2 gas per action. Time: 10-15 minutes.",
   "Hold for at least 30 days and check Native Credit Pool's own dashboard for any future points page before assuming a claim exists. Cost: the $25 stays supplied. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Native Credit Pool is a lending protocol with its own distinct DefiLlama listing active across Morph, Ethereum, Binance, Base, Arbitrum, Robinhood Chain and X Layer; I found no evidence linking it to any other already-tokenized project.",
   "source_urls": [
    "https://defillama.com/protocol/native-credit-pool",
    "https://defillama.com/protocols/lending/morph",
    "https://defillama.com/protocols/lending/x-layer"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "steer-protocol": {
  "farm_steps": [
   "Steer Protocol has not announced its own trading token as of this check; farm by providing a small amount of USDC-paired liquidity into one of Steer's named Smart Pools on a chain like Binance or Base and keep the LP position open. Cost: $25 capital plus about $3 gas. Time: 15 minutes to set up.",
   "Let the Smart Pool auto-rebalance at least once rather than withdrawing right away, then manually trigger one additional qualifying action such as a top-up or a claim. Cost: about $2-5 gas for the extra action. Time: 15-30 minutes.",
   "Repeat a small action on Steer at least weekly across one of its many supported chains so the activity is not isolated to a single deposit. Cost: about $2 gas a week. Time: 10 minutes a week.",
   "Hold for at least 30 days and check Steer's own blog and docs for any future incentive before withdrawing. Cost: the $25 stays in the pool. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Steer Protocol (steer.finance) is a long-running automated liquidity-management infrastructure provider offering named products like Smart Pools; I found no evidence of a trading STEER token or a tie to an already-tokenized parent project.",
   "source_urls": [
    "https://www.steer.finance/",
    "https://docs.steer.finance/flagship-apps/smart-pools/",
    "https://www.steer.finance/blog/steer-smart-pools-sushi-v3-robinhood-chain"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "hakutora": {
  "farm_steps": [
   "Hakutora has not announced a named token or points programme as of this check; farm by depositing a small amount of DAI or USDC into one of its own curated Morpho vaults, such as hUSDC, and keep the vault shares rather than redeeming immediately. Cost: $25 capital plus about $4 Ethereum gas. Time: 15 minutes to set up.",
   "Review which isolated markets the hUSDC or hUSDT vault allocates into and note them in your farm log, since curator choice is the main differentiator here. Cost: free to review. Time: 15 minutes.",
   "Hold through at least one 30-day cycle and make one additional deposit or partial withdrawal during that time to show repeated engagement. Cost: about $3 gas for the extra action. Time: 15-30 minutes.",
   "Before withdrawing, check Hakutora's own site and Morpho's vault page directly, since Hakutora has shown it handles issues through official channels rather than third parties. Cost: free to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Hakutora (hakutora.xyz) is a Morpho vault curator running named vaults like hUSDC and hUSDT on Ethereum; I found no evidence of a Hakutora token or a tie to another already-tokenized protocol.",
   "source_urls": [
    "https://hakutora.xyz/",
    "https://help.onekey.so/en/articles/11461265-boost-your-yield-with-falcon-on-onekey-earn-ended-early",
    "https://tokenterminal.com/explorer/projects/morpho/husdc"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "ultrayield-vaults": {
  "farm_steps": [
   "UltraYield Vaults has not published a named token or points programme as of this check; it runs curated ERC-4626 vaults (e.g. UltraYield USDC V1) on Ethereum via Morpho, allocating depositor funds across whitelisted lending markets. Cost: under $3 of gas. Time: 5 minutes.",
   "Deposit a small, specific amount (e.g. $25-$50 of USDC) directly into one of UltraYield's own vaults on app.morpho.org (curator: UltraYield) rather than a generic aggregator, so the activity is attributed to this curator. Cost: $25-$50 of capital plus ~$4 gas. Time: 15 minutes.",
   "Read UltraYield's chainsecurity audit and the vault's strategy notes before committing more capital, since the curator allocates to third-party markets you are also exposed to. Cost: no extra cost. Time: 20 minutes.",
   "Revisit the position roughly weekly and make a small top-up or partial withdraw/redeposit so the wallet shows repeated engagement rather than one static balance. Cost: ~$2 gas per visit. Time: 10 minutes weekly.",
   "Hold for at least 30 days, tracking UltraYield's own vault dashboard (not a third-party aggregator) for any future announcement of a points system or token. Cost: capital stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "UltraYield is the DeFi vault-curation arm of Edge Capital, a market-neutral crypto hedge fund managing ~$500m; Edge Capital itself has no trading token (it runs USD/BTC/ETH-denominated fund share classes, not a listed coin), and the unrelated 'EDGE' ticker found online belongs to the edgeX perps exchange, a different entity. No evidence UltraYield's own token has launched.",
   "source_urls": [
    "https://dappradar.com/dapp/ultrayield",
    "https://edgecapital.xyz/",
    "https://defillama.com/protocol/ultrayield-vaults"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "paimon": {
  "farm_steps": [
   "Paimon runs a four-layer, points-gated Launchpad for pre-IPO SPV drops (it has issued SpaceX and Polymarket exposure tokens); no overarching PAIMON governance token has been confirmed trading, so track its Launchpad points balance as the nearest thing to a named programme. Cost: no cost to check. Time: 10 minutes.",
   "Complete Paimon's KYC/onboarding flow (RWA SPV products are identity-gated) and subscribe to Paimon Prime, its ERC-4626 private-credit vault targeting ~7% APY, with a small test amount on BNB Chain. Cost: $25-$50 plus ~$4 gas. Time: 15 minutes to set up.",
   "Check whether your wallet clears any transfer or redemption allow-list before assuming you can move the position freely later, since SPV interests are not always freely transferable. Cost: ~$3-$6 gas. Time: 15-30 minutes.",
   "Participate in at least one future Launchpad points-gated drop window (e.g. a new SPV issuance on PancakeSwap) to accumulate Launchpad points tied to your wallet. Cost: varies by drop, ~$5-$10 gas. Time: 20-40 minutes.",
   "Hold the Prime vault position for at least 45 days and check Paimon's own investor portal, never a third party, before claiming any yield or points. Cost: capital stays deposited. Time: 45 days."
  ],
  "verification": {
   "reasoning": "Paimon Finance (paimon.finance) is a BSC-based RWA protocol tokenizing private credit (Paimon Prime) and pre-IPO SPV exposure (e.g. xSPCX for SpaceX, pPOLY for Polymarket) via a points-gated Launchpad; it has issued individual SPV asset tokens but no evidence of a protocol-wide governance/utility 'PAIMON' token trading yet, and it is not a rebrand of another already-tokenized project.",
   "source_urls": [
    "https://paimon.finance/",
    "https://www.rootdata.com/projects/detail/paimon%20finance",
    "https://www.iq.wiki/wiki/paimon-finance"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "agua": {
  "farm_steps": [
   "Agua's own site and team could not be identified beyond its DefiLlama listing as a USDC-denominated ERC-4626 vault on Ethereum and Monad; no named points programme was found, so farm the bare mechanic and watch DefiLlama's protocol page for an official link. Cost: no cost to check. Time: 10 minutes.",
   "Deposit a small, fixed amount of USDC (e.g. $25) directly into Agua's vault contract on Ethereum, verifying the contract address against DefiLlama's listed address before sending funds. Cost: $25 plus ~$4 gas. Time: 15 minutes.",
   "If Agua is also deployed on Monad, mirror a small test deposit there and compare redemption rates between the two chains' vault shares. Cost: $10-$20 plus Monad gas. Time: 15-20 minutes.",
   "Re-check weekly for an official Agua domain, X/Twitter account or docs site announcing a rewards or points system; do not trust unofficial aggregator pages claiming to represent Agua. Cost: no cost. Time: 10 minutes weekly.",
   "Hold the position at least 60 days and keep screenshots of the vault's totalAssets() growth as your own record, since no official dashboard could be confirmed. Cost: capital stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "Agua appears on DefiLlama as an Onchain Capital Allocator running ERC-4626 vault(s) denominated in USDC across Ethereum and Monad, but web search surfaced no official Agua website, team identity, or named rewards programme distinct from generic DeFi-vault explainers and unrelated 'Agua' projects (a plumbing company, an academic ML paper). A check could not confirm or rule out a tie to another tokenized entity.",
   "source_urls": [
    "https://defillama.com/protocol/agua",
    "https://defillama.com/protocols/onchain-capital-allocator/monad"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "nemo-trading": {
  "farm_steps": [
   "NEMO Trading has not published its own token; it curates the NEMO USDC Prime vault, running automated market-neutral strategies on Ethereum inside Upshift's vault infrastructure, and depositors receive the nUSDC receipt token. Cost: no cost to check. Time: 10 minutes.",
   "Deposit a small amount of USDC (e.g. $25-$30) into NEMO USDC Prime on Upshift's app and hold the nUSDC shares issued back to your wallet. Cost: $25-$30 plus ~$4 gas. Time: 15 minutes.",
   "Review Upshift's vault terms and NEMO's disclosed strategy approach before adding more capital, since the curator allocates across market-neutral positions you are also exposed to. Cost: no extra cost. Time: 15-20 minutes.",
   "Make at least one more deposit or partial withdrawal through NEMO USDC Prime's own Upshift page weekly to keep the position active rather than static. Cost: ~$3-$5 gas per action. Time: 10 minutes weekly.",
   "Hold for 60 days, checking Upshift's dashboard (the official vault infrastructure, not a copycat site) for any future NEMO-specific rewards announcement. Cost: capital stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "NEMO Trading is a market-neutral quant firm that curates 'NEMO USDC Prime,' a stablecoin vault on Ethereum built on Upshift's non-custodial vault infrastructure (depositors receive nUSDC). It is a distinct entity from 'Nemo Protocol' on Sui (a different yield/LP platform with nevLP tokens) and shows no evidence of an already-trading NEMO token.",
   "source_urls": [
    "https://www.upshift.finance/blog/nemo-trading-quant-vaults-upshift"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "9summits": {
  "farm_steps": [
   "9Summits curates named Morpho vaults like '9Summits WETH Core 1.1' and 'Piku Ecosystem USDC V2'; some of these run active Merkl reward campaigns (e.g. a tracked campaign paying out in USDC-equivalent terms), so check the live campaign list before depositing. Cost: no cost to check. Time: 10 minutes.",
   "Supply a small amount of WETH or USDC (e.g. $25-$40) directly into one of 9Summits' named Morpho vaults on Ethereum or Base, confirming the vault address on 9summits.io first. Cost: $25-$40 plus ~$4-$6 gas. Time: 15-20 minutes.",
   "If the vault you chose has an active Merkl rewards campaign, connect your wallet to Merkl's own claim page (never a third-party clone) to confirm eligibility. Cost: no cost to check. Time: 10 minutes.",
   "Make one more supply or partial-redeem action on the same 9Summits vault weekly so the position shows continued use across snapshots. Cost: ~$3-$6 gas per action. Time: 10-15 minutes weekly.",
   "Hold for at least 30 days and claim any Merkl rewards only from Merkl's or 9Summits' own official links, logging every transaction. Cost: capital stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "9Summits is an independent on-chain risk curator (DeFi-native team operating since 2020) that builds and runs vaults on third-party infrastructure (Morpho, Euler, Silo, Lagoon) across Ethereum, Base, Avalanche and Unichain, such as '9Summits WETH Core 1.1' and the 'Piku Ecosystem USDC V2' vault; no evidence it is a rebrand or subsidiary of an already-tokenized protocol, and no 9Summits token was found trading.",
   "source_urls": [
    "https://9summits.io/",
    "https://app.morpho.org/base/vault/0x5496b42ad0deCebFab0db944D83260e60D54f667/9summits-weth-core-11",
    "https://campaigns.morpho.org/opportunities/8730870567169254048/campaigns/0x17909b828350a25d6b0132526a863456b210073f0857f57c6b091e45c65afd27"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "nuva": {
  "farm_steps": [
   "NUVA's named products are nvYLDS (a short-term Treasury-yield vault token on Provenance) and nvPRIME (a private-credit/HELOC vault token on Ethereum); deposit stablecoins into one of these rather than a generic 'NUVA pool.' Cost: $25-$50 plus ~$4 gas. Time: 15 minutes.",
   "Complete any identity or accreditation checks NUVA requires for nvPRIME specifically, since it represents institutional private-credit exposure and may gate transfers. Cost: ~$3-$6 gas for extra steps. Time: 15-30 minutes.",
   "Compound at least one yield distribution back into the vault instead of withdrawing immediately, to show ongoing participation rather than a single deposit. Cost: ~$3-$5 gas. Time: 15 minutes.",
   "Check nuva.finance directly (not a mirror site) weekly for any announcement of a NUVA token, points programme, or governance mechanism, since none was confirmed as of this check. Cost: no cost. Time: 10 minutes weekly.",
   "Hold the nvYLDS or nvPRIME position for at least 60 days and keep a log referencing the Chainlink-verified NAV feed NUVA publishes for its vaults. Cost: capital stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "NUVA is a tokenized-RWA vault marketplace co-developed by Animoca Brands and ProvLabs, offering named products nvYLDS (a YLDS-backed vault on Provenance) and nvPRIME (a HELOC-backed private-credit vault on Ethereum, with Chainlink integration). It is a joint venture/new brand, not a rebrand of an already-tokenized protocol, and no NUVA governance token was found trading as of this check.",
   "source_urls": [
    "https://nuva.finance/",
    "https://www.animocabrands.com/announcement/animoca-brands-and-provlabs-to-co-develop-nuva-to-accelerate-access-to-tokenized-real-world-assets-rwas",
    "https://chainlinktoday.com/nuva-adopts-chainlink-to-bring-19b-in-tokenized-housing-assets-onchain/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "perena-vaults": {
  "farm_steps": [
   "Perena's flagship products are USD*, SOL* and BTC*, yield-bearing assets where returns accrue into the redemption rate rather than via claimable rewards; a separate 'nPERENA' listing exists on Token Terminal whose relationship to Perena's own token status is unclear, so treat this one cautiously. Cost: no cost to check. Time: 10 minutes.",
   "Deposit a small amount of USDC into Perena's USD* vault on Solana (perena.org) and hold the USD* position rather than trading it immediately. Cost: $25-$40 plus Solana network fees (~$0.01-$1). Time: 15 minutes.",
   "Separately, verify directly on perena.org or Perena's official X account whether nPERENA is a live, tradeable Perena governance token before counting on any token-related upside. Cost: no cost. Time: 15 minutes.",
   "Make a second deposit or a partial redemption on USD* or SOL* about a week later so the wallet shows more than one interaction with Perena's own contracts. Cost: ~$1 network fee. Time: 10 minutes weekly.",
   "Hold for at least 45 days, and only act on any Perena-related token claim from the official perena.org domain, never a third-party aggregator. Cost: capital stays deposited. Time: 45 days."
  ],
  "verification": {
   "reasoning": "Perena is a Solana stablecoin/vault protocol (flagship products USD*, SOL*, BTC*, built on its earlier Numéraire stableswap AMM) that offers third-party 'Launch your own yield product' vault infrastructure. A TokenTerminal page references an 'nPERENA' asset issued since February 2026 across Solana, Ethereum and Plume, which could indicate a token has already launched; this is ambiguous enough (nPERENA could be a wrapped/bridged representation rather than Perena's own governance token) that it should be treated as inconclusive pending clearer confirmation.",
   "source_urls": [
    "https://perena.org/",
    "https://perena.org/vaults",
    "https://tokenterminal.com/explorer/projects/nest/nperena/metrics/all",
    "https://solanacompass.com/projects/perena"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "bucket-cdp": {
  "farm_steps": [
   "Bucket CDP lets you mint USDB (the 2025 rebrand of its original BUCK stablecoin) against SUI, BTC, ETH or LST collateral on Sui; open a small collateralized debt position rather than just holding the stablecoin. Cost: under $3 gas on Sui. Time: 5 minutes.",
   "Supply a modest amount of collateral (e.g. $25-$40 of SUI or haSUI) to Bucket Protocol and mint a conservative amount of USDB, keeping well under the liquidation threshold. Cost: $25-$40 of capital plus ~$2 gas. Time: 15 minutes.",
   "Repay part of the USDB debt at least once before considering withdrawal, so the wallet shows an active borrow-and-repay cycle rather than a single mint. Cost: ~$1-$2 gas. Time: 10-15 minutes.",
   "Revisit the Bucket Protocol app weekly to adjust the position slightly (top up collateral or repay more debt), keeping the CDP active. Cost: ~$1-$2 gas weekly. Time: 10 minutes weekly.",
   "Hold for at least 30 days and check Bucket's own app or Twitter, never a clone site, for any future points or rewards dashboard. Cost: capital stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Bucket CDP (Bucket Protocol) is a long-running Sui-native CDP protocol that mints a dollar-pegged stablecoin, originally BUCK and rebranded to USDB in a 2025 V1-to-V2 upgrade; this was a stablecoin rebrand within the same protocol, not a tie to a different, already-tokenized entity, and no separate BUCKET governance token was found trading.",
   "source_urls": [
    "https://www.bucketprotocol.io/",
    "https://iq.wiki/wiki/usdb",
    "https://defillama.com/protocol/bucket-protocol"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "3jane-lending": {
  "farm_steps": [
   "3Jane mints USD3, an ERC-4626 yieldcoin backed by its pool of uncollateralized USDC credit lines underwritten against verified financial proofs; deposit USDC to receive USD3 rather than trying to borrow against collateral, since 3Jane's lending side is intentionally uncollateralized. Cost: under $3 of gas. Time: 5 minutes.",
   "Supply a small amount of USDC (e.g. $25-$30) to 3Jane's lending pool on Ethereum and hold the USD3 shares received. Cost: $25-$30 plus ~$4 gas. Time: 15 minutes.",
   "If you qualify as a borrower, test a small credit-line draw and repay it in full once, since 3Jane's underwriting (Kin Score and verifiable proofs) is itself part of what the protocol is tracking. Cost: ~$3-$6 gas for draw and repay. Time: 20-30 minutes.",
   "Make at least one more supply or redemption action on 3Jane weekly so activity is recorded across more than one snapshot window. Cost: ~$2-$4 gas weekly. Time: 10 minutes weekly.",
   "Hold the USD3 position for 30+ days and check 3Jane's own app or docs (apis.io/providers/3jane) for any future rewards programme rather than assuming one exists. Cost: capital stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "3Jane is an Ethereum-based uncollateralized/credit-based money market that mints USD3, a yieldcoin backed by its credit-line pool, underwritten using on-chain and off-chain (bank, credit-score) data; it is an original, independently-built protocol with no evidence of a tie to an already-tokenized parent, and no 3Jane governance token was found trading.",
   "source_urls": [
    "https://www.iq.wiki/wiki/3jane",
    "https://curation.yearn.fi/report/3jane-usd3/",
    "https://elaboratecapital.substack.com/p/3jane-introducing-under-collateralized"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "fira": {
  "farm_steps": [
   "Fira is a fixed-rate lending market on Ethereum where lenders buy bond-like positions with a known payout at a set maturity; pick one of its live fixed-rate markets rather than a floating-rate pool to match how Fira actually prices risk. Cost: under $3 of gas. Time: 5 minutes.",
   "Lend a small amount of USDC (e.g. $25-$40) into one of Fira's fixed-term markets on Ethereum and note the locked rate and maturity date. Cost: $25-$40 plus ~$4 gas. Time: 15 minutes.",
   "If comfortable, test a small fixed-rate borrow against posted collateral and repay before maturity once, to generate borrower-side activity too. Cost: ~$4-$6 gas for borrow and repay. Time: 20 minutes.",
   "Roll into a new fixed-term market on Fira once your first position matures, rather than exiting entirely, to keep the wallet continuously active on the protocol. Cost: ~$3-$5 gas per roll. Time: 15 minutes.",
   "Track maturities and any future rewards announcement on Fira's own app (not Arkham or a secondary tracker) and hold for at least 45 days total. Cost: capital stays deposited. Time: 45 days."
  ],
  "verification": {
   "reasoning": "Fira is an Ethereum-based fixed-rate DeFi lending protocol that launched with about $450 million in deposits, letting lenders and borrowers lock in rates at origination via bond-like maturities; it presents as an original, newly-launched protocol with no identified tie to an already-tokenized parent, and no FIRA token was found trading.",
   "source_urls": [
    "https://cointelegraph.com/news/fira-fixed-rate-defi-lending-450m-deposits",
    "https://www.alchemy.com/dapps/fira",
    "https://defillama.com/protocol/fira"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "binaryx-platform": {
  "farm_steps": [
   "Binaryx fractionalizes real estate into property-specific bAsset tokens on Polygon (from about $25-$50 per token); its past onboarding campaign was named the 'RWA Season Quest,' a points-based quiz-and-quest programme, so check if a current edition is live before assuming none exists. Cost: no cost to check. Time: 10 minutes.",
   "Buy a small allocation (e.g. one $25-$50 token) in one active Binaryx property listing on Polygon and hold it rather than flipping immediately. Cost: $25-$50 plus ~$2-$4 gas. Time: 15-20 minutes.",
   "Verify your property tokens, transaction history and any rental-income claims directly on PolygonScan using Binaryx's own contract-verification guide, not a third-party tracker. Cost: no cost. Time: 15 minutes.",
   "If a rental distribution occurs, claim it from Binaryx's own portal and reinvest a portion into a second property to diversify engagement across listings. Cost: ~$2-$4 gas per claim. Time: 15 minutes.",
   "Hold the position for at least 30 days (property cycles often run months to years) and watch binaryx.com for whether 'RWA Season Quest'-style points return. Cost: capital stays deposited. Time: 30+ days."
  ],
  "verification": {
   "reasoning": "Binaryx is an RWA infrastructure platform tokenizing rental and construction-stage real estate on Polygon (property/bAsset tokens via Wyoming DAO LLC legal wrappers), run a past 'RWA Season Quest' points campaign for onboarding; it is an original real-estate tokenization business, not a rebrand of another already-tokenized protocol, and no platform-wide BINARYX token was found trading.",
   "source_urls": [
    "https://binaryx.com/llms-full.txt",
    "https://defillama.com/protocol/binaryx-platform",
    "https://medium.com/@binaryxplatform/introducing-the-rwa-season-quest-earn-points-to-get-rewards-6ae1a281e556"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "goose": {
  "farm_steps": [
   "This 'Goose' (CeDeFi, active on Binance, Op_Bnb, Arbitrum and Ethereum since late 2024) is a different, newer protocol from the old 2021 BSC 'Goose Finance'/EGG farm; no official Goose site or named rewards programme for this newer protocol could be confirmed, so proceed cautiously. Cost: no cost to check. Time: 15 minutes.",
   "Deposit a small, fixed amount of USDC or BNB (e.g. $25) into whichever Goose product DefiLlama's protocol page links to on Binance Chain, verifying the contract address first. Cost: $25 plus ~$2-$4 gas. Time: 15-20 minutes.",
   "Before adding more funds, search for an official Goose Twitter/X or docs site distinct from the legacy 'Goose Finance' brand to avoid confusing the two. Cost: no cost. Time: 15 minutes.",
   "Make one additional qualifying action (a second small deposit or a swap) on the same Goose product about a week later. Cost: ~$2-$4 gas. Time: 10 minutes weekly.",
   "Hold for at least 30 days and only claim from whatever official page you independently verified in step one, never a search-result lookalike. Cost: capital stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "The manifest's 'Goose' (CeDeFi, listed 2024-11-14, live on Binance, Op_Bnb, Arbitrum and Ethereum) does not match the older 2021 BSC yield farm 'Goose Finance' (EGG token, PancakeSwap-only, now effectively defunct after an exploit); DefiLlama lists it as a distinct 'Goose' protocol, but its own site, team and product names could not be confirmed via search, so whether it ties to any other tokenized entity remains unverified.",
   "source_urls": [
    "https://defillama.com/protocol/goose",
    "https://dappradar.com/dapp/goose",
    "https://defillama.com/protocol/goose-finance"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "syncswap": {
  "farm_steps": [
   "SyncSwap has long signaled a SYNC token airdrop with supply reportedly confirmed, but public trackers disagree on whether SYNC has actually launched; treat any current farming as still provisional until you confirm SYNC is listed on CoinGecko or CoinMarketCap yourself. Cost: no cost to check. Time: 10 minutes.",
   "Provide a small amount of liquidity (e.g. $25-$30) to one of SyncSwap's classic or stable pools on zkSync Era and hold the LP position rather than withdrawing same-day. Cost: $25-$30 plus ~$2-$5 gas. Time: 15-20 minutes.",
   "Route at least 2-3 swaps directly through SyncSwap's own interface (not an aggregator) on zkSync Era so the activity is credited to SyncSwap specifically. Cost: ~$3-$6 gas total. Time: 15-20 minutes.",
   "If SyncSwap is also deployed on Linea, Scroll or Sophon, repeat a small LP or swap action on one additional chain to diversify exposure to the eventual SYNC distribution criteria. Cost: $10-$20 plus chain gas. Time: 15-20 minutes.",
   "Hold for at least 30 days and check only SyncSwap's own official channels (not third-party airdrop-guide sites) for the actual SYNC claim link once and if it goes live. Cost: capital stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "SyncSwap is an independent AMM DEX across zkSync Era, Linea, Scroll and Sophon that has long signaled a 'SYNC' token and airdrop (confirmed supply, hinted TGE per a 2026 tracker) but public sources conflict on whether that token has actually launched and trades yet versus still being pending; this timing ambiguity means it cannot be called clearly 'clear' or 'excluded' without a firm launch date or listing confirmation.",
   "source_urls": [
    "https://app.coinpedia.org/company/syncswap/",
    "https://www.gate.com/crypto-wiki/article/syncswap-s-sync-token-airdrop-what-you-need-to-know-20260108",
    "https://coinstats.app/blog/syncswap-airdrop-guide/"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "tessera-v": {
  "farm_steps": [
   "Tessera V is a Solana 'prop AMM' quietly matching SOL/stablecoin swap flow rather than a typical public-pool DEX; before funding anything, open its own program via Solscan and confirm you are interacting with the real Tessera authority account, not a copy. Cost: no cost to verify. Time: 10 minutes.",
   "Route $25 of small SOL/USDC swaps directly against Tessera V's quoting flow (via an aggregator that fills through it, e.g. Jupiter, selecting the Tessera route) rather than parking idle liquidity, since prop AMMs reward routed volume, not static LP deposits. Cost: $25 of capital, about $2-4 SOL gas. Time: 15 minutes.",
   "Repeat two or three more small swaps routed through Tessera V on separate days over the next two weeks, since this board shows its 7-day TVL falling 3.8%, and a single trade is easy to disregard as noise. Cost: about $2-3 gas per extra swap. Time: 10 minutes per swap.",
   "Tessera V has not published a named public points or rewards programme as of this check; its own site and X account are the only places to verify if that changes, so check there before assuming any airdrop eligibility. Cost: no cost to check. Time: 5 minutes.",
   "Log the wallet, dates and swap transaction hashes in a simple farm log so activity against Tessera V's program ID can be proven later if a retroactive reward programme is ever announced. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Tessera V (also called TessV) is one of Solana's 'prop AMMs' (private market-making pools like HumidFi, SolFi, GoonFi) powering SOL-stablecoin swaps; no own token or tie to an already-tokenized parent was found in searches of DefiLlama, Token Terminal and trading press.",
   "source_urls": [
    "https://defillama.com/protocol/tessera-v",
    "https://tokenterminal.com/explorer/projects/tesserav",
    "https://www.binance.com/en/square/post/29788662843273"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "exponent-strategy-vaults": {
  "farm_steps": [
   "Exponent runs yield-splitting markets (fixed vs leveraged yield tokens on assets like JitoSOL) plus V2 'Strategy Vaults' such as the RockawayX-managed onycSOL vault; deposit $25 into one specific named vault rather than the generic yield-trading screen so the position is identifiable. Cost: $25 of capital, about $3-5 Solana gas. Time: 15 minutes.",
   "Read the onycSOL (or whichever vault you pick) strategy page before depositing — it names the underlying strategy (e.g. OnRe reinsurance yield) — and note that name in your farm log, since a vault's curator, not Exponent itself, decides the yield source. Cost: no extra cost. Time: 10 minutes.",
   "Hold the vault shares through at least one weekly epoch and re-deposit any yield rather than withdrawing it immediately, matching how Exponent's fixed/leveraged yield split realizes returns at maturity. Cost: the $25 stays deposited. Time: 7+ days.",
   "Exponent has not announced a public EXP token or named airdrop programme as of this check; watch exponent.finance and its X account directly rather than trusting third-party airdrop-farming guides. Cost: no cost to watch. Time: 5 minutes a week.",
   "Record the vault name, deposit date, and transaction signature in your farm log so the specific Exponent Strategy Vault position (not just 'used Exponent') can be shown later. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Exponent Strategy Vaults are the V2 managed-vault product of Exponent Finance, a Solana yield-splitting exchange (not Exponent Financial or Exponent Inc, per Solana Compass's own disambiguation); no evidence surfaced of an already-trading EXP token or parent-entity token tie.",
   "source_urls": [
    "https://solanacompass.com/projects/exponent",
    "https://solanafloor.com/news/exponent-strategy-vaults-spearhead-next-evolution-of-solana-defi",
    "https://exponent.finance/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "byreal": {
  "farm_steps": [
   "Byreal is Bybit's incubated Solana DEX combining spot swaps, concentrated-liquidity pools, perps and the 'Real Farmer' copy-farming feature named in its own guides; start by swapping $25 through Byreal's own CLMM interface rather than an aggregator, so the fill is credited to Byreal's own router. Cost: $25 of capital, about $3-5 gas. Time: 15 minutes.",
   "Provide a small concentrated-liquidity position in one of Byreal's RWA or stable pairs (Byreal markets itself as a 'liquidity hub' for RWAs) and leave it active for at least two weeks given the board's TVL fell 6.9% over 7 days. Cost: $25 of capital, about $4 gas. Time: 20 minutes to set up.",
   "Try Byreal's 'Real Farmer' copy-farming or RealClaw agent-trading feature once with a small, bounded position, since these are named products Byreal itself promotes, rather than inventing generic farming steps. Cost: about $5-10 of extra capital at risk. Time: 15-20 minutes.",
   "Check Byreal's Reset Launchpad page and its own X account for any points programme before assuming eligibility; as of this check no public BYREAL points ledger was confirmed beyond Bybit's general incubation marketing. Cost: no cost to check. Time: 10 minutes.",
   "Log which specific Byreal product (CLMM pool, Real Farmer vault, or perps) you used, with wallet and tx hashes, since Byreal spans several distinct products that could be scored differently. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Byreal is a Solana DEX/RWA hub 'incubated by Bybit' offering spot, perps (Byreal Perps), and prediction markets, but Bybit itself has no major already-traded exchange token comparable to BNB, and no evidence of a live BYREAL token or TGE was found; it remains a listed pre-token entity distinct from any tokenized parent.",
   "source_urls": [
    "https://www.bybit.com/en/learn/bybit-guide/what-is-byreal",
    "https://docs.byreal.io/",
    "https://boxmining.com/byreal-airdrop-full-guide/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "t3tris-finance": {
  "farm_steps": [
   "T3tris is zero-fee, permissionless vault infrastructure where independent curators deploy ERC-4626 (and delayed-settlement ERC-7540) vaults; pick one named curator's vault on Arbitrum One, read its disclosed strategy, and deposit $25 into that specific vault rather than a generic 'T3tris pool'. Cost: $25 of capital, about $3-5 Arbitrum gas. Time: 15-20 minutes.",
   "If a Robinhood Chain vault is available through T3tris, compare its settlement window (T3tris routes idle capital to a money market during async ERC-7540 windows) against the Arbitrum vault before choosing, since the two chains may carry different curators. Cost: about $3-6 extra gas to check and move chains. Time: 15-30 minutes.",
   "Leave the vault shares deposited through at least one full settlement cycle instead of redeeming immediately, since T3tris's zero curator-fee model depends on capital actually sitting in a strategy to earn the underlying yield. Cost: the $25 stays deposited. Time: 45-60 days.",
   "T3tris has not published a public native token or named points programme as of this check beyond its Arbitrum Foundation grant history; watch t3tris.finance directly for any change. Cost: no cost to watch. Time: 10 minutes.",
   "Record the specific curator, vault address and chain (Arbitrum vs Robinhood Chain) you used in your farm log, since T3tris is infrastructure shared by many curators with different risk profiles. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "T3tris is zero-fee, permissionless ERC-4626/ERC-7540 vault infrastructure live on Arbitrum One (funded partly by an Arbitrum Foundation grant) and also deployed on Robinhood Chain; it is vault infrastructure for third-party curators, not a product of Robinhood or Arbitrum itself, and no T3TRIS token was found.",
   "source_urls": [
    "https://forum.arbitrum.foundation/t/final-report-t3tris-finance-zero-fee-permissionless-vault-infrastructure/31527",
    "https://defillama.com/protocol/t3tris-finance",
    "https://t3tris.finance/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "rocksolid-network": {
  "farm_steps": [
   "RockSolid runs actively-managed strategy vaults for liquid-staking receipt tokens, including a vault specifically for Rocket Pool's rETH and a Lido-listed 'AutoPlus Looped ETH Vault'; deposit $25 of rETH or stETH into one named vault rather than plain ETH. Cost: $25 of capital, about $4-8 Ethereum gas. Time: 15-20 minutes.",
   "Check the vault's stated 10% performance fee and 1% annual management fee on its own dashboard before depositing, and record them, since RockSolid's revenue model (not a token) is how it currently monetizes. Cost: no extra cost to check. Time: 10 minutes.",
   "Leave the position open through at least one full withdrawal cycle (RockSolid states 48 to 72 hour withdrawal processing) to show a genuine deposit-and-hold pattern rather than a same-day in-and-out. Cost: the $25 stays deposited. Time: 30+ days.",
   "RockSolid Network has not published a confirmed native token as of this check, though airdrops.io tracks it as a 'potential airdrop' candidate; treat that as speculative, not a named programme, until RockSolid's own channels confirm one. Cost: no cost to check. Time: 5 minutes.",
   "Log which specific RockSolid vault (e.g. the Rocket Pool rETH vault vs the Lido AutoPlus vault) you used, with deposit date and tx hash, in your farm log. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "RockSolid is an actively-managed DeFi strategy vault operator on Ethereum (e.g. the rETH-boosting vault for Rocket Pool stakers, and a Lido stVaults 'AutoPlus Looped ETH Vault'); it partners with Rocket Pool and Lido but is not operated by either, and no RockSolid token was found.",
   "source_urls": [
    "https://blog.rocksolid.network/",
    "https://lido.fi/stvaults-products-overview/rocksolid-autoplus-stvault",
    "https://airdrops.io/rocksolid/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "hyperbeat-earn": {
  "farm_steps": [
   "Hyperbeat Earn's named vaults include the LST vault for kHYPE/stHYPE, the liquidHYPE meta-vault, and the USD+ stablecoin vault; deposit $25 of WHYPE or beHYPE specifically into the liquidHYPE vault on HyperEVM rather than a generic 'Hyperbeat deposit'. Cost: $25 of capital, about $2-4 gas on HyperEVM. Time: 15 minutes.",
   "Note that liquidHYPE's own documentation states it earns 'yield and points' on HyperEVM — check the current Hyperbeat points dashboard in-app and record the programme's actual name (if displayed) rather than assuming a generic rewards label. Cost: no extra cost to check. Time: 10 minutes.",
   "Alternatively deposit into Hyperbeat's USD+ stablecoin vault, which its own blog states pays a rate with no token incentives baked in, so compare the two vaults' reward structures before committing capital. Cost: $25 of capital, about $2-4 gas. Time: 15 minutes.",
   "Hold the vault position through at least one weekly cycle and re-deposit accrued yield rather than withdrawing immediately, since this board shows Hyperbeat Earn's 7-day TVL falling 5.0%. Cost: the $25 stays deposited. Time: 30+ days.",
   "Log which Hyperbeat vault (LST, liquidHYPE or USD+) you used, the exact underlying asset deposited, and tx hash, since Hyperbeat has not been confirmed to have its own distinct token separate from HYPE as of this check. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Hyperbeat is a distinct third-party vault/'liquid banking' protocol built on Hyperliquid's HyperEVM (LST vaults for kHYPE/stHYPE, a USD+ stablecoin product, liquidHYPE); it pays yield partly denominated in HYPE (Hyperliquid's own already-traded token) because that is the underlying asset, but Hyperbeat itself is operated by a separate team and has not been shown to be Hyperliquid Labs' own product or to have launched its own token.",
   "source_urls": [
    "https://hyperbeat.org/blog/introducing-usd-plus",
    "https://docs.hyperbeat.org/hyperbeat-earn/lst-vault",
    "https://app.hyperbeat.org/vaults/liquidhype"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "syntetika": {
  "farm_steps": [
   "Syntetika is listed on DefiLlama under 'Risk Curators' on Base, a category that typically means it configures vaults on top of lending infrastructure like Morpho or Euler; no official Syntetika website or docs could be confirmed in this check, so verify the exact platform it curates for before depositing. Cost: no cost to verify. Time: 10 minutes.",
   "If you locate Syntetika's own curated vault (via Base block explorer or the underlying lending protocol's vault list), deposit $25 into that specific named vault and record its exact contract address, since 'Syntetika' alone was not enough to find an authoritative source. Cost: $25 of capital, about $2-4 Base gas. Time: 15-20 minutes.",
   "Given the identification gap, treat any claimed Syntetika rewards programme with caution until you can confirm it from the protocol's own domain or verified social account, not a third-party aggregator listing. Cost: no cost to check. Time: 10 minutes.",
   "Hold any position only as long as you can keep verifying the vault's curator identity and risk parameters, and document the contract address and curator wallet you confirmed in your farm log. Cost: the $25 stays deposited if you proceed. Time: 30+ days.",
   "Re-check closer to any snapshot date whether Syntetika has published its own site or token information, since this verification could not rule out a rebrand or sub-brand relationship with higher confidence. Cost: no cost to re-check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Searches returned general background on Morpho-style risk curation (the category Syntetika is tagged under on Base) but no Syntetika-specific official page, announcement, or token information could be confirmed; public records did not verify whether Syntetika is an independent curator or tied to an already-tokenized parent, so this is marked inconclusive rather than guessed.",
   "source_urls": [
    "https://docs.morpho.org/curate/concepts/security-considerations",
    "https://whatismorpho.com/"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "defindex": {
  "farm_steps": [
   "DeFindex offers audited stablecoin vaults on Stellar that route deposits into underlying strategies such as Blend Protocol lending; deposit $25 of USDC into one specific named DeFindex vault via its own app (not through a wrapper app like Meridian) to be credited directly. Cost: $25 of capital, well under $1 Stellar network fee. Time: 10-15 minutes.",
   "Check which underlying strategy your chosen vault routes to (DeFindex's contracts are composable with Blend and Soroswap) and note that strategy's name in your farm log, since the vault's real yield source is a separate Stellar protocol. Cost: no extra cost. Time: 10 minutes.",
   "Leave the deposit compounding for at least 45 days, since this board shows DeFindex's TVL only slightly down (-1.6% over 7 days) and a longer hold better demonstrates genuine usage versus a one-off deposit. Cost: the $25 stays deposited. Time: 45 days.",
   "DeFindex has not published a named points or token programme as of this check; its public materials focus on being SDK infrastructure for wallets and fintech apps rather than a consumer rewards product, so watch its own GitHub and site for any change. Cost: no cost to watch. Time: 10 minutes.",
   "Record the vault contract address, deposit date and underlying strategy in your farm log, since DeFindex vaults are often accessed indirectly through partner apps and the direct deposit path should be documented. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "DeFindex is a Soroban-based yield aggregator on Stellar offering audited stablecoin vaults and an SDK that composes with Blend and Soroswap; it is an independent infrastructure project (used by third-party apps like Meridian and YieldZap), and no DeFindex token or tie to an already-tokenized parent was found.",
   "source_urls": [
    "https://www.alchemy.com/dapps/defindex",
    "https://stellar.org/blog/developers/composability-on-stellar-from-concept-to-reality",
    "https://defillama.com/protocol/defindex"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "fluxion-network": {
  "farm_steps": [
   "Fluxion is Mantle's RWA-focused DEX, notable for listing tokenized US equities like TSLAx and NVDAx via the Backed xStocks integration; swap $25 between a stablecoin and one specific tokenized-equity pair on Fluxion's own interface rather than a generic MNT swap. Cost: $25 of capital, about $1-3 Mantle gas. Time: 15 minutes.",
   "Provide a small liquidity position in one of Fluxion's named RWA pools (e.g. a stablecoin/xStock pair) and keep it open, since Fluxion positions itself specifically around structured asset markets rather than general-purpose swaps. Cost: $25 of capital, about $2-4 gas. Time: 15-20 minutes.",
   "Route at least two more separate trades through Fluxion's own app over the following two weeks so the activity reads as repeat usage, not a single test transaction, especially given its hybrid AMM/order-book design. Cost: about $2-4 gas per trade. Time: 10-15 minutes each.",
   "Fluxion Network has not announced a named points or rewards campaign as of this check beyond its Mantle ecosystem launch coverage; monitor fluxion.network and Mantle's own ecosystem updates directly. Cost: no cost to monitor. Time: 10 minutes a week.",
   "Log the specific trading pair or pool used (including whether it involved a tokenized RWA asset) and transaction hashes in your farm log for later reference. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Fluxion Network is Mantle's native full-stack DEX for RWA spot liquidity (hosting tokenized equities like TSLAx/NVDAx via the Backed/xStocks partnership), launched December 2025; it is an independent ecosystem-first DEX endorsed by Mantle but not identified as Mantle's own built-in exchange, and no Fluxion token was found.",
   "source_urls": [
    "https://www.prnewswire.com/in/news-releases/fluxion-mainnet-goes-live-on-mantle-advancing-native-spot-liquidity-for-defi-and-rwas-302645984.html",
    "https://nansen.ai/post/mantle-q2-2026-report",
    "https://defillama.com/protocol/fluxion-network"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "strata-markets": {
  "farm_steps": [
   "Strata splits a yield strategy into a senior tranche (e.g. srUSDe) for stable, protected yield and a junior tranche (e.g. jrUSDe) for leveraged upside; deposit $25 into one specific named tranche rather than 'Strata' generally, since risk differs sharply between the two. Cost: $25 of capital, about $5-10 Ethereum gas. Time: 15-20 minutes.",
   "airdrops.io reports Strata is in 'Epoch 2 of Season 1' of a points campaign tied to expanding beyond its original Ethena deployment; check Strata's own app for the current epoch name and confirm point accrual before relying on a third-party tracker. Cost: no extra cost to check. Time: 10 minutes.",
   "Hold the senior or junior tranche token through at least one full epoch rather than trading in and out, since tranche mechanics (first-loss protection, uncapped upside) depend on holding through the strategy's yield cycle. Cost: the $25 stays deposited. Time: 30+ days.",
   "Separately verify whether your chosen tranche token (e.g. srUSDe) has been onboarded as Aave collateral, as governance discussions describe, since that changes how liquid your position is if you need to exit early. Cost: no extra cost to check. Time: 10 minutes.",
   "Record the exact tranche (senior vs junior), underlying strategy, and epoch number in your farm log, since Strata's points programme is epoch-based and the wrong tranche choice changes your risk exposure materially. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Strata (Strata Markets / Strata Finance) is a generalized risk-tranching protocol on Ethereum that splits yield strategies (initially Ethena-focused, e.g. srUSDe/jrUSDe) into senior and junior tokenized tranches; it is independent infrastructure integrated into Aave governance and Yearn curation, and while it is in an airdrop-tracked 'Season 1' points epoch, no live STRATA token was found.",
   "source_urls": [
    "https://docs.strata.markets/",
    "https://governance.aave.com/t/arfc-onboard-strata-srusde-pt-tokens-to-v3-core-instance/23481/5",
    "https://airdrops.io/strata/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "icarus-cl": {
  "farm_steps": [
   "Icarus CL calls itself RISE chain's central liquidity hub, combining a liquidity incentive engine with vote-lock (ve-style) governance; provide $25 of concentrated liquidity to one of its named pools on RISE rather than a generic swap, since vote-lock systems specifically reward LPs who commit liquidity. Cost: $25 of capital, about $2-4 RISE gas. Time: 15-20 minutes.",
   "If Icarus CL exposes a vote-lock (vote-escrow) mechanism, lock a small amount of its liquidity receipt or governance position for the shortest available term to understand the mechanic without over-committing capital. Cost: no extra capital beyond the $25 LP position. Time: 10-15 minutes.",
   "Route at least three separate swaps through Icarus CL's own interface over two weeks so trading activity, not just the LP deposit, is recorded against the protocol, mirroring how liquidity incentive engines typically weight both LPing and volume. Cost: about $2-4 gas per swap. Time: 10-15 minutes each.",
   "Icarus CL has not published a distinct public token or named airdrop campaign separate from general RISE chain ecosystem coverage as of this check; watch risechain.com and Icarus's own channels for updates. Cost: no cost to watch. Time: 10 minutes a week.",
   "Hold the LP and any vote-lock position for at least 60 days given this board's near-flat but slightly negative 7-day TVL change, and log the pool, lock duration and tx hashes. Cost: the $25 stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "Icarus (Icarus Finance / Icarus CL) is described by DefiLlama as RISE chain's 'central liquidity hub' combining a liquidity incentive engine and vote-lock governance; it is the native DEX of the RISE chain ecosystem but was not shown to be RISE's own protocol-level mechanism (RISE itself is infrastructure, not a token-bearing entity here), and no Icarus token was found.",
   "source_urls": [
    "https://defillama.com/protocol/icarus-cl",
    "https://risechain.com/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "growihf": {
  "farm_steps": [
   "GrowiHF (Growi) is a quantitative asset-management protocol that DefiLlama ranks as the single largest Yield-category protocol on Hyperliquid L1 by TVL; deposit $25 into its main quant strategy vault on Hyperliquid L1 and separately note that it also runs a much smaller deployment on Hibachi. Cost: $25 of capital, about $2-4 gas on HyperEVM. Time: 15 minutes.",
   "If you want to compare venues, also check GrowiHF's Hibachi-chain pool, which DefiLlama shows at roughly $114k TVL versus its much larger Hyperliquid L1 deployment, before deciding where to concentrate farming activity. Cost: no extra cost to compare, optional $25 if depositing on Hibachi too. Time: 10-15 minutes.",
   "Hold the vault position through at least one full payout or rebalancing cycle rather than withdrawing same-day, since GrowiHF's quant strategies rely on continuous mathematical rebalancing rather than one-off deposits. Cost: the $25 stays deposited. Time: 30+ days.",
   "GrowiHF has not published a named points or token programme as of this check beyond general Hyperliquid ecosystem coverage; do not assume HYPE-denominated yield implies a separate GrowiHF reward token. Cost: no cost to check. Time: 10 minutes.",
   "Log which chain (Hyperliquid L1 or Hibachi), vault, deposit amount and date you used, since GrowiHF's TVL is split unevenly across the two chains and your farm log should reflect the real split. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "GrowiHF is DefiLlama's listing for Growi, a quantitative asset-management protocol using mathematical modeling for yield strategies, deployed on Hyperliquid L1 and Hibachi; it is the largest Yield protocol by TVL on Hyperliquid L1 per DefiLlama's own category page, but is a distinct third-party quant manager, and no GrowiHF/Growi token was found.",
   "source_urls": [
    "https://defillama.com/protocol/growihf",
    "https://defillama.com/protocols/yield/hyperliquid-l1",
    "https://defillama.com/protocols/yield/hibachi"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "stellar-amm": {
  "farm_steps": [
   "Stellar AMM is a constant-product pool protocol native to Stellar/Soroban, distinct from Aquarius and Soroswap; open its own app (not a wallet's built-in swap screen) and connect a Freighter or Lobstr wallet funded only with what you intend to risk. Cost: under $3 of gas. Time: 5 minutes.",
   "Provide liquidity to Stellar AMM's deepest XLM pool directly through its pool interface and keep the LP position open rather than swapping and leaving. Cost: $25 of capital, ~$1 network fee (Stellar fees are near-zero). Time: 15 minutes.",
   "Execute at least 3 swaps through Stellar AMM's own swap screen over separate days so activity is attributed to this specific AMM rather than an aggregator route. Cost: ~$1-2 total. Time: 15-20 minutes.",
   "No named points or incentive programme for Stellar AMM specifically was found in this check; watch its official X/docs for any announcement rather than assuming one exists. Cost: no cost to check. Time: 5 minutes weekly.",
   "Keep the LP position live for at least 45 days so it survives more than one DefiLlama TVL snapshot, then log the wallet and dates before any withdrawal. Cost: capital stays locked. Time: 45 days."
  ],
  "verification": {
   "reasoning": "DefiLlama lists Stellar AMM as a standalone Stellar DEX category entry separate from Aquarius, Soroswap and Scopuly, the chain's larger named AMMs; no evidence found that it is a rebrand or subsidiary of any already-tokenized Stellar protocol, and Stellar's native AMM functionality itself has no token.",
   "source_urls": [
    "https://defillama.com/protocol/stellar-amm",
    "https://defillama.com/protocols/amm/stellar"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "monolith-market": {
  "farm_steps": [
   "Monolith Market is a stablecoin factory, not a single pool: use its Factory UI to deploy or supply collateral to one of the live crypto-backed stablecoins it has already spun up on Ethereum, rather than depositing into a generic 'vault'. Cost: under $5 of gas. Time: 10 minutes.",
   "Mint a conservative amount of whichever factory-deployed stablecoin you choose against your collateral, keeping well under its liquidation ratio. Cost: $25 collateral plus ~$4 gas. Time: 15 minutes.",
   "Repay part of the minted debt once, then re-mint, so the wallet shows a draw/repay cycle rather than one static deposit. Cost: ~$3-5 gas. Time: 15 minutes.",
   "No separate Monolith Market points programme is documented as of this check; treat routine mint/repay activity on its own factory UI as the only verifiable farm signal and recheck its docs site periodically. Cost: no extra cost. Time: 5 minutes weekly.",
   "Hold the position at least 30 days to span more than one TVL snapshot cadence before unwinding, logging each transaction hash. Cost: capital stays locked. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Monolith Market (monolith.market, GitHub org MonolithMarket) is a permissionless factory for deploying custom crypto-backed stablecoins on Ethereum; it is unrelated to the older 2016-era 'Monolith/TokenCard' wallet company (which sunset into Token.com and has its own long-trading TKN token) — different team, different product. No evidence found of Monolith Market's own token trading.",
   "source_urls": [
    "https://docs.monolith.market/",
    "https://defillama.com/protocol/monolith-market",
    "https://medium.com/monolith/why-were-betting-big-on-token-com-and-sunsetting-monolith-7d035093abf3"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "strato-cdp": {
  "farm_steps": [
   "STRATO CDP runs the chain's own RWA-collateral vaults minting USDST against tokenized gold (GOLDST) or silver (SILVST); bridge a small amount onto STRATO and open a USDST mint position rather than only holding bridged assets idle. Cost: $25 plus ~$4 bridge/gas fee. Time: 15-20 minutes.",
   "Opt into STRATO's named Season 2 rewards campaign on its own Rewards dashboard, since it explicitly pays 11,111.11 points per day across 10 qualifying on-chain actions toward a future $STRATO token-generation event. Cost: no extra cost beyond gas already spent. Time: 10 minutes.",
   "Rotate through at least two of the 10 qualifying actions STRATO's Season 2 defines (e.g. minting USDST and providing AMM liquidity) rather than repeating one action, since the programme explicitly rewards variety. Cost: ~$3-6 gas per extra action. Time: 20-30 minutes.",
   "Check the Rewards dashboard weekly to confirm points are accruing to your address before the eventual TGE. Cost: no cost. Time: 5 minutes weekly.",
   "Keep the USDST position open at least 45 days since STRATO's own points system rewards sustained capital, not single snapshots. Cost: capital stays locked. Time: 45 days."
  ],
  "verification": {
   "reasoning": "STRATO is an EVM-compatible Layer-1 built by BlockApps for RWA-backed DeFi (tokenized gold/silver GOLDST/SILVST and the USDST stablecoin); it is pre-token with an active 'Season 2' points campaign (11,111.11 points/day) feeding a future $STRATO airdrop, not yet converted to a tradable token, so the chain's own asset has not launched.",
   "source_urls": [
    "https://docs.strato.nexus/",
    "https://airdrops.io/strato/",
    "https://defillama.com/protocol/strato-cdp"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "bima-cdp": {
  "farm_steps": [
   "BIMA CDP mints the USBD stablecoin against BTC liquid-staking collateral; use Bima's own app on CORE chain (its most active deployment per the CoreDAO announcement) to deposit a BTC LST and mint a conservative amount of USBD. Cost: $25 collateral plus ~$4 gas. Time: 15-20 minutes.",
   "Also deposit into the sUSBD auto-compounding vault mentioned in Bima's own CORE integration post, so the farm log shows use of a second named product, not just the raw CDP. Cost: ~$3-5 gas. Time: 15 minutes.",
   "No BIMA-specific named points programme turned up in this check beyond generic 'early user' language on its site; rely on its own docs.bima.money and Core chain's own incentive announcements instead of a third-party points tracker. Cost: no cost to check. Time: 10 minutes weekly.",
   "Repay part of the USBD debt once to show an active draw/repay cycle rather than a single static mint. Cost: ~$3 gas. Time: 10 minutes.",
   "Hold the BTC-collateral position at least 30 days since BIMA's TVL history (DefiLlama shows swings from $6.8K to $18.8M) suggests snapshot timing matters for any future retroactive reward. Cost: capital stays locked. Time: 30 days."
  ],
  "verification": {
   "reasoning": "BIMA (Bima Labs / bima.money) is a Bitcoin-backed CDP protocol minting USBD across Bitcoin, Core, Hemi, Sonic and other chains; icodrops.com explicitly states there is no information about an upcoming ICO or token release, and no evidence surfaced of a rebrand or a parent-company token already trading.",
   "source_urls": [
    "https://bima.money/",
    "https://docs.bima.money/",
    "https://icodrops.com/bima/",
    "https://coredao.org/explore/blog/bitcoin-yield-bima-usbd-live-on-core"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "snuggle": {
  "farm_steps": [
   "Snuggle auto-manages concentrated-liquidity positions rather than running its own pools; deposit into one of its vaults on Robinhood Chain (its largest chain by TVL per DefiLlama) so it auto-rebalances a Uniswap/Aerodrome-style LP for you. Cost: $25 plus ~$4 gas. Time: 15 minutes.",
   "Leave the deposit compounding through at least one rebalance cycle rather than withdrawing immediately, since Snuggle's 15% performance fee only applies to realized LP fees, not principal. Cost: no extra cost, fee is performance-based. Time: 15-30 minutes to confirm a rebalance occurred.",
   "No named Snuggle points or token programme was found as of this check; track its own dashboard and Twitter/X account rather than assuming a programme exists. Cost: no cost to check. Time: 10 minutes weekly.",
   "Make one additional deposit or claim action on Snuggle's own app at least weekly so the position shows continued use, not a single balance. Cost: ~$2 gas per action. Time: 10 minutes weekly.",
   "Hold the LP position at least 45 days, noting Snuggle's TVL has recently swung (DefiLlama shows a 21% monthly drop alongside a 5% daily rise), before logging and unwinding. Cost: capital stays locked. Time: 45 days."
  ],
  "verification": {
   "reasoning": "Snuggle (snuggle.fi) is an automated liquidity-manager that auto-rebalances concentrated-liquidity LP positions on Uniswap/Aerodrome/Camelot-style DEXes across Robinhood Chain, Base and Arbitrum, charging a 15% performance fee on LP trading fees; no evidence found of Snuggle sharing a parent entity or token with an already-tradable project.",
   "source_urls": [
    "https://www.snuggle.fi/",
    "https://tokenterminal.com/explorer/projects/snuggle/about",
    "https://defillama.com/protocols/liquidity-manager/robinhood-chain"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "tau-labs": {
  "farm_steps": [
   "This check could not confirm TAU Labs's own vault names or official site beyond its DefiLlama listing as a Risk Curator on Ethereum, Base, Flow and Plasma; before depositing, locate its own docs or Twitter/X to confirm which specific vault you'd be entering. Cost: no cost to verify first. Time: 15 minutes of due diligence.",
   "If you locate TAU Labs's own vault (likely a Morpho or similar lending-market vault given its category), deposit a small stablecoin amount and record the exact vault address rather than relying on an aggregator listing. Cost: $25 plus ~$4 gas. Time: 15 minutes.",
   "No named TAU Labs points or rewards programme could be verified in this pass; do not assume one exists until confirmed on TAU Labs's own channel. Cost: no cost. Time: 5 minutes.",
   "Re-check TAU Labs's identity and any curator disclosure again before committing more than a test amount, since curator due diligence (fee schedule, allocation strategy) matters more than for a plain pool deposit. Cost: no cost. Time: 15 minutes.",
   "If confirmed legitimate, hold the vault position at least 45 days and log the specific markets it allocates to, since a curator's risk profile can change. Cost: capital stays locked. Time: 45 days."
  ],
  "verification": {
   "reasoning": "TAU Labs appears in the Risk Curators category across Ethereum, Base, Flow and Plasma, a role structurally identical to Morpho/Euler vault curators (configuring vault risk parameters, not custodying funds), but a web search for 'TAU Labs' returned only generic Morpho curator documentation and no TAU-Labs-specific official site, vault name, or token disclosure was confirmed; a tie to an already-tokenized parent entity could not be confirmed or ruled out.",
   "source_urls": [
    "https://docs.morpho.org/curate/concepts/roles",
    "https://docs.morpho.org/learn/concepts/curator/"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "set-protocol": {
  "farm_steps": [
   "Set Protocol is infrastructure for bundling ERC-20s into Set Tokens, not a single pool; use whichever Set-token product is still live on Ethereum (check TokenSets-descended apps) and issue or hold a Set rather than depositing into a generic vault. Cost: $25 plus ~$5 gas (Ethereum L1). Time: 15-20 minutes.",
   "Keep the Set token held rather than redeeming it immediately, since the activity DefiLlama counts as TVL is the locked underlying components, not a wallet balance. Cost: capital stays locked in the Set. Time: ongoing.",
   "Note that Set Protocol itself is distinct from Index Coop's INDEX governance token (built on the newer Index Protocol fork); do not conflate claiming any INDEX-related reward with farming Set Protocol directly. Cost: no cost. Time: 5 minutes to verify.",
   "No Set-Protocol-specific points programme was found in this check; this is 2018-era primitive-level infrastructure, so treat any reward as speculative until Set Labs publishes one. Cost: no cost. Time: 5 minutes.",
   "Hold the position at least 30 days and log the exact Set-token contract address used, since several Set-based products exist in parallel. Cost: capital stays locked. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Set Protocol (Set Labs) is the original open-source ERC-20 asset-bundling primitive from 2018-2019; Index Coop's INDEX governance token runs on 'Index Protocol', a 2023 fork of Set Protocol v2 operated by a separate DAO, and DefiLlama's Set Protocol page (still tracking a July 2026 exploit in 'Index Coop's ExchangeIssuance contract') treats the two as distinct listed entities — Set Labs itself has no known trading token.",
   "source_urls": [
    "https://docs.indexcoop.com/index-coop-community-handbook/protocol/index-protocol",
    "https://defillama.com/protocol/set-protocol",
    "https://www.gemini.com/cryptopedia/set-protocol-erc20-set-token-tokensets-asset-tokenization"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "defa-by-invoicemate": {
  "farm_steps": [
   "DeFa turns verified invoices (it has tokenized over $400M of trade receivables per Yellow Network's own writeup) into yield-bearing pools; use DeFa's own lending interface on Stellar to supply stablecoins into a live receivables pool rather than a generic RWA aggregator. Cost: $25 plus ~$2 Stellar gas. Time: 15-20 minutes (may require identity/KYC steps for RWA access).",
   "Confirm your wallet clears any allow-list DeFa enforces for RWA compliance before assuming you can freely move or exit the position later. Cost: no extra cost, just time. Time: 10 minutes.",
   "DeFa's partnership with Ozean (via Clearpool) on Port offers an additional SME-financing route reported at up to 26% APY on stablecoins; if available, use that named integration as a second qualifying action. Cost: ~$3-5 gas for the extra transaction. Time: 15-20 minutes.",
   "No separate DeFa points/airdrop programme beyond its yield product was confirmed in this check; monitor InvoiceMate's own channels rather than assuming one exists. Cost: no cost. Time: 10 minutes weekly.",
   "Hold the receivables-pool position at least 45 days, since RWA yield products often have minimum terms tied to the underlying invoice maturities. Cost: capital stays locked. Time: 45 days."
  ],
  "verification": {
   "reasoning": "DeFa is an AI-native RWA lending protocol built by InvoiceMate that tokenizes verified trade receivables/invoices into yield-bearing pools on Stellar, ZIGChain and Starknet, using Yellow Network state channels for off-chain verification; no evidence found tying it to any other already-tokenized protocol or parent chain token.",
   "source_urls": [
    "https://defillama.com/protocol/defa-by-invoicemate",
    "https://yellow.com/news/yellow-state-channels-power-defas-off-chain-verification-system",
    "https://blockchainreporter.net/ozean-expands-sme-financing-opportunities-through-defa-partnership/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "syntropia": {
  "farm_steps": [
   "Syntropia splits stablecoin yield into three named tranches; deposit into its synUSD+ (lowest-risk) tranche on Ethereum directly through Syntropia's own app rather than a third-party wrapper, so the deposit is attributed to Syntropia. Cost: $25 plus ~$5 gas (Ethereum L1). Time: 15-20 minutes.",
   "Let at least one yield-distribution cycle pass without withdrawing, since Syntropia's TVL methodology counts locked strategy value, and its own page states it currently charges zero management or performance fees. Cost: no extra cost. Time: varies with distribution cycle, check docs.",
   "If comfortable with more risk, also test a small deposit into the synUSDx leveraged junior tranche to diversify the farm log across Syntropia's own named products. Cost: ~$10-15 of the $25 allocation plus ~$4 gas. Time: 15 minutes.",
   "No named Syntropia points/airdrop programme was confirmed in this check; this protocol has been live since October 2025 per its listing date, so treat any future reward as unannounced. Cost: no cost. Time: 5 minutes.",
   "Keep the position open at least 30 days and log which of the three tranches you used, since each carries different risk. Cost: capital stays locked. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Syntropia is a stablecoin yield aggregator on Ethereum offering three tranches (synUSD+, synUSD, synUSDx) plus a synBTC strategy using delta-neutral and perpetual-funding arbitrage, per Alchemy's dapp listing and its own DefiLlama methodology page; it currently charges zero protocol fees and no evidence tied it to any already-tokenized parent.",
   "source_urls": [
    "https://www.alchemy.com/dapps/syntropia",
    "https://defillama.com/protocol/syntropia"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "exponent-risk-tranching": {
  "farm_steps": [
   "Exponent's risk-tranching market splits OnRe's ONyc reinsurance yield token into a senior tranche (srONyc) and a riskier junior tranche; buy into the senior srONyc tranche on Exponent's own Solana app for a steadier ~6.4% APY exposure. Cost: $25 plus ~$1 Solana network fee. Time: 10-15 minutes.",
   "If comfortable with more volatility, allocate a smaller slice to the junior tranche instead, since Exponent explicitly amplifies yield there (reported near 31% APY) in exchange for less principal protection. Cost: ~$10 of the $25 allocation. Time: 10 minutes.",
   "Exponent Finance is tracked by third-party airdrop guides as a pre-token project; opt into any Exponent-branded points or season campaign listed on its own app rather than a guide site's unofficial tracker. Cost: no extra cost beyond gas already spent. Time: 10 minutes.",
   "Also try Exponent's fixed-rate Income Token product on a second asset (e.g. SOL or USDC) to diversify the farm log across more than one Exponent product line. Cost: ~$10-15 plus ~$1 fee. Time: 15 minutes.",
   "Hold tranche positions at least 60 days given Solana's fast snapshot cadence can otherwise undercount sustained activity, logging the specific market and tranche used. Cost: capital stays locked. Time: 60 days."
  ],
  "verification": {
   "reasoning": "Exponent Risk Tranching is a product line of Exponent Finance on Solana that splits yield-bearing tokens (e.g. OnRe's ONyc reinsurance token) into senior (srONyc, ~6.4% APY) and junior (amplified, ~31% APY) tranches; Exponent Finance itself is pre-token with an active airdrop-guide page tracking its own points, and no tie to an already-trading parent token was found.",
   "source_urls": [
    "https://solanacompass.com/news/exponent-finance-brings-risk-tranching-to-solana-launching-with-onres-onyc-reinsurance-yield",
    "https://app.blockworks.com/projects/exponent-finance/about",
    "https://usethebitcoin.com/airdrop/exponent-finance/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "sharpbyte-capital": {
  "farm_steps": [
   "Deposit into SharpByte Capital's own named 'SharpByte USDT Prime' vault on Morpho on Monad, rather than an unrelated Monad lending pool, so the activity is attributable to this specific curator. Cost: $25 plus ~$2 gas (Monad is low-fee). Time: 15 minutes.",
   "Alternatively use SharpByte's 'RWA Ecosystem Vault' on Upshift (Ethereum), which allocates across tokenized-asset lending and senior/junior tranches, as a second named product to diversify the farm log. Cost: $25 plus ~$5 gas on Ethereum. Time: 15-20 minutes.",
   "Per a third-party DVN writeup of a SharpByte-curated vault, depositors have received MON incentives, Mu rewards and ACC points on top of credit yield; check whether the specific vault you enter carries any of these named incentive layers before depositing. Cost: no extra cost to check. Time: 10 minutes.",
   "Review SharpByte's own published rate/yield page before committing capital, since curator yield depends on the loans and tranches it allocates to, not a fixed APY. Cost: no cost. Time: 10 minutes.",
   "Hold the vault position at least 60 days and log which chain (Monad, Ethereum or Fluent) and vault name you used. Cost: capital stays locked. Time: 60 days."
  ],
  "verification": {
   "reasoning": "SharpByte Capital is a crypto-native yield fund/curator running named vaults such as the 'SharpByte USDT Prime' vault on Morpho and an 'RWA Ecosystem Vault' on Upshift; its own site frames it as pre-TGE advisory and curation, and no evidence found that SharpByte itself has an already-trading token or is a subsidiary of one.",
   "source_urls": [
    "https://www.sharpbyte.xyz/",
    "https://defillama.com/protocol/sharpbyte-capital",
    "https://www.upshift.finance/blog/sharpbyte-rwa-ecosystem-vault"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "abstract": {
  "farm_steps": [
   "Do not farm Abstract: Igloo Inc. announced on 2026-10-06 that Abstract will shut down entirely on December 15, 2026, explicitly declining to launch a token to save the chain, and any funds left on-chain after that date become permanently inaccessible. Cost: n/a — do not deposit new capital. Time: n/a.",
   "If you already hold funds on Abstract, prioritize bridging them off the chain back to Ethereum mainnet before the December 15 deadline rather than adding new positions. Cost: normal bridge gas, roughly $3-8. Time: 15-30 minutes.",
   "Do not expect a retroactive Abstract-specific airdrop; Igloo stated resources are being redirected to Pudgy Penguins and its existing PENGU token instead of a new Abstract token. Cost: no cost. Time: 5 minutes to confirm via Igloo's own announcement.",
   "If you still hold PENGU or Pudgy Penguins NFTs, treat that as the relevant already-tokenized asset going forward rather than anything on Abstract itself. Cost: no cost. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "Abstract is the Pudgy-Penguins-parent Igloo Inc.'s consumer-focused Ethereum L2; on 2026-10-06 Igloo announced Abstract is shutting down entirely on Dec 15, 2026 after losing 'tens of millions', explicitly choosing NOT to launch an Abstract token to keep the network alive and instead redirecting resources to Pudgy Penguins' existing PENGU token — so there is no hidden tie to an already-trading Abstract token, but farming here is now moot since the chain is being shut down.",
   "source_urls": [
    "https://www.theblock.co/news/ecosystems/2026-10-06-abstract-ethereum-layer-2-shutting-down-pudgy-penguins-igloo-417855",
    "https://cryptobriefing.com/abstract-ethereum-layer-2-shut-down/",
    "https://unchainedcrypto.com/pudgy-penguins-owner-is-shutting-down-its-abstract-chain-where-47-million-still-sits/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "mev-capital": {
  "farm_steps": [
   "MEV Capital curates specific named vaults rather than one pool; deposit into the 'MEV Capital USDC' vault on Morpho (listed on Ethereum/Unichain) directly through app.morpho.org so the deposit is credited to this exact curator. Cost: $25 plus ~$4 gas. Time: 15 minutes.",
   "Note that any mMEV or mevBTC liquid-yield tokens you may see referenced elsewhere are no longer MEV Capital's own product — Midas ended that partnership in March 2026 and transferred management to RockawayX — so do not treat holding those as farming MEV Capital. Cost: no cost, just avoid confusion. Time: 5 minutes to verify.",
   "As an alternative, deposit into the 'MEV Capital SOL' vault on Kamino (Solana ecosystem exposure) to diversify across the chains MEV Capital actually curates on. Cost: $25 plus ~$1 Solana fee. Time: 10-15 minutes.",
   "No MEV-Capital-specific points programme beyond standard Morpho/Kamino vault yield was confirmed in this check; rely on the host platform's (Morpho/Kamino) own reward tracking rather than assuming a separate MEV Capital token incentive. Cost: no cost. Time: 10 minutes weekly.",
   "Hold the vault position at least 30 days and log the exact vault address, since MEV Capital has had public disputes over vault control (e.g. the Lista DAO redemption dispute) that are worth monitoring. Cost: capital stays locked. Time: 30 days."
  ],
  "verification": {
   "reasoning": "MEV Capital is a DeFi risk curator running named vaults (e.g. 'MEV Capital USDC' on Morpho, 'MEV Capital SOL'/'MEV Capital USDS' on Kamino) across a dozen chains; it had previously issued liquid-yield tokens like mMEV/mevBTC via a third party, Midas, but Midas publicly ended that business relationship with MEV Capital in March 2026 and handed those tokens to RockawayX — so MEV Capital itself has no confirmed trading token of its own.",
   "source_urls": [
    "https://vaults.mevcapital.com/",
    "https://protos.com/four-months-on-mev-capital-falls-victim-to-4b-defi-daisy-chain-implosion/",
    "https://app.morpho.org/unichain/vault/0xc063181747E56c034ac14dC82DB663409566Fdf6/mev-capital-usdc"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "temple": {
  "farm_steps": [
   "Temple is an institutional, KYC-gated spot exchange on the Canton Network, not a permissionless AMM; complete Temple Digital Group's own onboarding/KYC before attempting any deposit, since access is restricted to approved counterparties. Cost: no direct cost, but KYC takes time. Time: varies, often 1-2 days for approval.",
   "Once approved, route a small spot trade through Temple's own RFQ or CLOB-style venue (it settled over $32M across 4.3M trades in a recent 24h window per Canton Venues data) rather than a generic Canton bridge. Cost: $25 of notional plus Canton network fees. Time: 15-20 minutes once approved.",
   "Try Temple's listed commodity markets (eXAU gold, eXAG silver issued via its Ember Protocol partnership) as a second named product if your approved account has access. Cost: ~$25 notional per trade. Time: 15 minutes.",
   "No named Temple points or airdrop programme was found in this check; its growth has been funded by a private SBI-led round, not token incentives, so do not assume a retroactive reward exists. Cost: no cost. Time: 5 minutes.",
   "Keep a small recurring trading cadence (one trade every week or two) rather than a single transaction, and log each trade confirmation for your records. Cost: ~$1-3 network fee per trade. Time: 10 minutes weekly."
  ],
  "verification": {
   "reasoning": "Temple (operated by Temple Digital Group, launched Jan 8 2026) is a compliant institutional spot exchange and liquidity venue built on the Canton Network, reportedly its top revenue app; no evidence found of a Temple-specific token or a tie to any other already-tokenized protocol — it is backed by SBI Group funding, not a token sale.",
   "source_urls": [
    "https://tokenterminal.com/explorer/projects/temple/about",
    "https://templedigitalgroup.com/news/sbi-group-leads-private-round-in-temple-digital-group",
    "https://www.kucoin.com/news/flash/temple-becomes-canton-network-s-top-revenue-app-on-token-terminal"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "vesu": {
  "farm_steps": [
   "Vesu lets anyone open an isolated market by picking collateral, debt asset, liquidation threshold and an oracle like Pragma; open or use an existing USDC/ETH market on Starknet rather than parking funds idle in a wallet. Cost: under $3 of gas for the first transaction. Time: 10 minutes.",
   "Supply $25 of USDC into one of Vesu's vToken pools as collateral and keep the vToken receipt; Vesu is currently running STRK borrow-reward incentives on BTC-collateral loans through the Sats Terminal frontend, so borrowing against BTC collateral may qualify for that specific programme. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Borrow a small, conservative amount against your collateral (well under the liquidation threshold) and repay it in full at least once, since Vesu's lending activity (not idle TVL) is what gets tracked for future reward snapshots. Cost: about $3 to $6 of gas. Time: 15 to 30 minutes.",
   "Check back on Vesu's own app and the Sats Terminal STRK-rewards page weekly, since the only named incentive found is the STRK borrow-reward on BTC loans, not a Vesu-native token programme. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the position at least 30 days so activity spans more than one DefiLlama snapshot, then log the vToken pool used, the market parameters and dates. Cost: the $25 stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Vesu is an independent permissionless lending protocol on Starknet where anyone can create isolated markets; it currently pays STRK (Starknet's native token, not its own) as borrower incentives on BTC-backed loans via partners like Sats Terminal. No evidence of a Vesu-specific token having launched or of Vesu being a rebrand/subsidiary of an already-tokenized project.",
   "source_urls": [
    "https://cryptobriefing.com/starknet-vesu-btcfi-strk-borrow-rewards/",
    "https://www.rootdata.com/projects/detail/Vesu?k=MTM2NDM%3D"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "block-analitica": {
  "farm_steps": [
   "Block Analitica itself has published no named token or points programme; it is a risk-curation firm, so the realistic farm is depositing into a vault it actually curates (e.g. its Morpho or Moonwell flagship vaults) and watching for any future Block Analitica-specific announcement. Cost: no cost to verify this. Time: 10 minutes.",
   "Deposit $25 of USDC or ETH into one of the specific Block Analitica-curated vaults on Base or Ethereum (check its current Morpho curator page for the live vault address) and hold the vault shares. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Make at least one more deposit, withdrawal, or claim on the same vault every week so the position shows continued use rather than a single static deposit. Cost: about $2 to $5 of gas a week. Time: 10 minutes a week.",
   "Hold for at least 30 days and separately note any reward token the underlying vault itself pays (e.g. partner-protocol tokens), since that is the only confirmed incentive mechanism here, not a Block Analitica-native reward. Cost: the $25 stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "Block Analitica is an independent DeFi risk-intelligence firm founded in 2018/2019 that curates vaults and dashboards for Sky (MakerDAO), Spark, Morpho and Moonwell; it is paid in those partner protocols' tokens (e.g. SPK, WELL) but has no evidence of its own native token or TGE. It is a service provider, not a rebrand of a tokenized project.",
   "source_urls": [
    "https://www.alchemy.com/dapps/block-analitica",
    "https://forum.morpho.org/t/about-blockanalitica-b-protocol/552"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "yieldfi": {
  "farm_steps": [
   "YieldFi's own legal disclaimer references selling 'its tokens,' but the only tokens publicly documented are yield-bearing vault receipts like yUSD, yETH and yBTC, not a confirmed separately-traded governance token, so verify current token status on YieldFi's own docs before assuming this is a clean pre-token farm. Cost: no cost to verify. Time: 10 minutes.",
   "Deposit $25 into YieldFi's yUSD vault (its main stablecoin product) on Ethereum or Base and keep the yToken receipt. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Compound or re-deposit at least one yield payout rather than withdrawing it, so the activity shows continued engagement with YieldFi's own vault, not a single static deposit. Cost: about $3 to $6 of gas. Time: 15 to 30 minutes.",
   "Check YieldFi's docs.yield.fi page and official X account directly for the current legal status of any YieldFi-native token before relying on this as a pre-token opportunity. Cost: no fee to check. Time: 10 minutes a week.",
   "Hold the yUSD position at least 30 days and log the vault address and yield rate observed, since YieldFi operates across 13 chains and reward mechanics may differ per deployment. Cost: the $25 stays deposited. Time: 30 days."
  ],
  "verification": {
   "reasoning": "YieldFi's own site states 'YieldFi DOES NOT sell its tokens to U.S. Persons,' implying a YieldFi-native token already exists in some distributed form, but public sources only clearly describe yTokens/vyTokens (yUSD, yETH, yBTC) as yield-bearing vault receipts, not a confirmed trading governance token with a ticker and market. No CoinGecko or CoinMarketCap listing was found for a distinct 'YFI'-style YieldFi governance token, so the token status is unclear rather than cleanly confirmed or excluded.",
   "source_urls": [
    "https://yield.fi/",
    "https://docs.yield.fi/",
    "https://www.coingecko.com/en/coins/yieldfi-ytoken"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "superearn": {
  "farm_steps": [
   "SuperEarn runs its own CooldownVault (seCDV) product on Kaia pegged 1:1 to USDT and has previously offered Toncoin staking at advertised rates up to 22% APR; deposit into the live USDT vault via the Super app rather than a third-party aggregator. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Use the Super Wallet mobile app (Android/iOS) to stake or swap at least once, since SuperEarn's own changelog highlights wallet-native balances, earnings and vault allocations as the features it tracks. Cost: about $3 to $6 of gas. Time: 15 to 30 minutes.",
   "Repeat a small deposit or swap weekly on the Super platform directly, since no named points or token programme beyond general 'staking rewards' was found in its public Medium posts. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the vault position at least 45 days and note the exact seCDV vault address and APR observed, since SuperEarn's yield figures (up to 35% APR on stablecoins) are self-reported and should be logged for comparison. Cost: the $25 stays deposited. Time: 45 days."
  ],
  "verification": {
   "reasoning": "SuperEarn (branded 'Super') is a DeFi yield aggregator and wallet offering staking, restaking and liquidity-pool products on Kaia/Klaytn with its own Medium blog, GitHub org and mobile app; a GitHub handle hints at a 'SUPER' ticker but no CoinGecko/CoinMarketCap listing tying a live SUPER-ticker token to this specific entity was found, and no evidence it is a subsidiary of an already-tokenized protocol.",
   "source_urls": [
    "https://superearn.medium.com/about-super-85d58297e1f7",
    "https://github.com/superearncom"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "goonfi": {
  "farm_steps": [
   "Public sources disagree on whether GoonFi (a Solana 'prop AMM' market maker per Tokenterminal) is the same entity as the GF token already listed on CoinGecko and Phantom; confirm this directly on GoonFi's own site or Twitter before assuming either a clean pre-token setup or an already-tokenized exclusion. Cost: no cost to verify. Time: 10 to 15 minutes.",
   "If GoonFi the prop-AMM remains distinct and tokenless, route at least 3 swaps through a Solana aggregator (e.g. Jupiter) that sources liquidity from GoonFi's pool, since prop AMMs like GoonFi do not expose a direct public deposit interface the way pooled AMMs do. Cost: $25 of swap volume plus about $2 to $4 of fees. Time: 15 to 30 minutes.",
   "Because GoonFi has no public LP deposit product, the main farmable action is routing genuine swap volume to it repeatedly through Jupiter over several weeks and documenting which pool filled the order. Cost: about $2 to $5 per swap session. Time: 10 minutes a week.",
   "Keep a log distinguishing the GoonFi prop-AMM (DefiLlama TVL entity) from the separately-traded GF token until official confirmation clarifies the relationship. Cost: nothing but the log. Time: 5 minutes."
  ],
  "verification": {
   "reasoning": "GoonFi is documented as one of Solana's 'prop AMM' / dark-pool market makers (alongside HumidiFi, SolFi, Tessera) that takes order flow mainly from Jupiter; these prop AMMs are typically closed, proprietary market-making systems without public governance tokens. However, a token trading under the ticker 'GF' and labeled 'GoonFi' appears on CoinGecko/Coinbase/Phantom with a Solana contract address, and it is unclear from public sources whether that GF token is actually issued by the same GoonFi entity DefiLlama tracks for TVL, or is an unrelated/memecoin use of a similar name. Which entity owns the GF ticker remains unconfirmed.",
   "source_urls": [
    "https://tokenterminal.com/explorer/projects/goonfi",
    "https://www.coingecko.com/en/coins/goonfi",
    "https://defillama.com/protocol/goonfi"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "pangolins": {
  "farm_steps": [
   "Pangolins has not published a named rewards or points programme as of this check; it is a Morpho risk curator, so the real farmable action is depositing into a specific Pangolins-curated vault (e.g. its Pangolins USDC vault on Base) and holding the vault shares. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Review the vault's current allocation across underlying Morpho markets on the Pangolins curator page before depositing, since a curator's entire value proposition is which markets it routes capital into. Cost: about $3 to $6 of gas for the deposit transaction. Time: 15 to 30 minutes.",
   "Make one additional deposit, partial withdrawal, or allocation check on the same Pangolins vault weekly so the position reflects ongoing use rather than a single snapshot-day deposit. Cost: about $2 to $5 of gas a week. Time: 10 minutes a week.",
   "Hold for at least 60 days and log the specific vault address, curator fee, and underlying Morpho markets used, since Pangolins' only confirmed differentiator is its risk-selection process, not a token programme. Cost: the $25 stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "Pangolins is a non-custodial Morpho risk curator on Base and Binance that researches protocols and sets risk parameters for vault depositors; its own site and the Morpho forum describe it purely as a curation service with principles like 'non-custody, explainability, active selection,' and no evidence of its own native token or tie to an already-tokenized parent project was found.",
   "source_urls": [
    "https://pangolins.io/",
    "https://defillama.com/protocol/pangolins",
    "https://forum.morpho.org/c/vaults/17"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "bulk": {
  "farm_steps": [
   "BULK runs its own validator-native CLOB with roughly 20ms matching via its BULKBFT consensus, so the real farming action is trading directly on BULK's own order book rather than through an aggregator, since its differentiator is on-chain matching speed. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Open and close a small, fully-hedged cross-margined position (equal long and short) on BULK at least once this week to generate order-book volume that is credited directly to BULK. Cost: about $3 to $6 of gas. Time: 15 to 30 minutes.",
   "Repeat at least one more trade on BULK's own interface weekly, since no named points programme was found but trading volume on validator-native CLOBs is typically what gets tracked for future distributions. Cost: about $2 to $5 a week. Time: 10 minutes a week.",
   "Hold activity across at least 60 days (BULK is only about 5 months old per its listed date) and log each trade's timestamp and size, since the protocol is young and reward mechanics may change. Cost: no ongoing capital lockup required. Time: 60 days."
  ],
  "verification": {
   "reasoning": "BULK is described as a validator-native central limit order book perp DEX built directly into the Solana validator client (BULKBFT consensus), targeting latency-sensitive professional traders; it is distinct from other Solana perp venues like Drift or PopFi and no evidence tied it to an already-tokenized parent team or chain-native mechanism.",
   "source_urls": [
    "https://www.rootdata.com/projects/detail/bulk?k=MTg1ODE%3D",
    "https://dapps.alchemy.com/dapps/bulk-trade"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "turboflow-perps": {
  "farm_steps": [
   "TurboFlow Perps has not published a named points or rewards programme as of this check beyond general 'next-generation perp DEX' marketing; farm by trading directly on its own order book across its Binance and Solana deployments and watching its official channels for any announcement. Cost: $25 of capital plus about $4 of gas or fees. Time: 15 minutes to set up.",
   "Open a small, fully-hedged long/short position on TurboFlow itself (not through a third-party router) and close/reopen it weekly, since trading venues typically reward realized volume over idle margin. Cost: about $3 to $6 of fees. Time: 15 to 30 minutes.",
   "Make one more trade on TurboFlow weekly across either of its two chains to keep the activity continuous and attributable to the protocol directly. Cost: about $2 to $5 a week. Time: 10 minutes a week.",
   "Hold activity across at least 30 days and log which chain (Binance or Solana) each trade used, since TurboFlow runs on both and future reward rules may differ by venue. Cost: no ongoing lockup required. Time: 30 days."
  ],
  "verification": {
   "reasoning": "TurboFlow is described in independent coverage as a next-generation perp DEX positioning itself against established DeFi trading conventions, deployed across Binance Smart Chain and Solana; no public source tied it to an already-tokenized parent team, a chain's built-in exchange mechanism, or a prior rebrand, though coverage is thin.",
   "source_urls": [
    "https://defillama.com/protocol/turboflow",
    "https://note.com/qewyou/n/ndeee139f2f71"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "vena-finance": {
  "farm_steps": [
   "Vena Finance prices loans by borrower reputation rather than a flat rate, so build a track record: supply $25 of USDC or ETH to Vena on Fluent and keep the position open rather than depositing and immediately withdrawing. Cost: $25 of capital plus about $4 of gas. Time: 15 minutes to set up.",
   "Borrow a small, conservative amount against the collateral and repay it fully at least once, since Vena's own design explicitly rewards consistent repayment history with better future pricing, making repeated good-faith use the core qualifying action. Cost: about $3 to $6 of gas. Time: 15 to 30 minutes.",
   "Make one additional Vena transaction weekly (a new deposit, a repayment, or a borrow) since no separate named points programme was found beyond its reputation-pricing mechanic. Cost: about $2 of gas a week. Time: 10 minutes a week.",
   "Hold the position at least 60 days to build visible repayment history and log every transaction date, since Fluent itself is a young chain (launched April 2026) and reward rules may still evolve. Cost: the $25 stays deposited. Time: 60 days."
  ],
  "verification": {
   "reasoning": "Vena Finance is one of several independent day-one applications that launched on the Fluent chain (April 2026), described in its own GitHub as 'a reputation-priced liquidity protocol where capital has memory' with interest rates that adjust to borrower history; it is distinct from Fluent's own BLEND token and from other Fluent-day-one apps, and no evidence tied Vena to an already-tokenized parent team.",
   "source_urls": [
    "https://github.com/Vena-Finance/vena-contracts",
    "https://www.ainvest.com/news/fluent-launches-ethereum-layer-2-mainnet-lists-blend-coinbase-2604/",
    "https://blockworks.com/insights/fluent-data-dashboard-primer"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "subfrost": {
  "farm_steps": [
   "SUBFROST runs Bitcoin-native swaps, AMM liquidity and vaults on the Alkanes metaprotocol; no confirmed token or named points programme beyond informal airdrop chatter around a 'FUEL' reward. Use a fresh wallet funded only with what you plan to risk, and store the seed phrase offline. Cost: under $3 of gas. Time: 5 minutes.",
   "Swap a small amount of BTC into SUBFROST's AMM liquidity pool via its Alkanes-based interface and hold the LP receipt rather than withdrawing immediately. Cost: $25 of capital, ~$5 gas. Time: 15 minutes.",
   "Confirm in SUBFROST's own docs or GitHub exactly what backs any wrapped BTC receipt token before counting it as plain BTC exposure, since Bitcoin-metaprotocol wrappers can carry custody nuances. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Interact with SUBFROST's vault or AMM again at least weekly (a swap, a deposit, or a claim) so on-chain activity spans more than one DefiLlama snapshot. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Keep the position open at least 60 days, since SUBFROST is only 108 days old on this leaderboard and a longer hold outlasts a single snapshot cycle. Cost: capital stays deployed. Time: 60 days.",
   "Before withdrawing, check SUBFROST's own channels (site, GitHub, Chrome extension listing) for any officially announced claim link; never pay a third party to 'unlock' a reward. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "SUBFROST is Bitcoin-native DeFi infrastructure (swaps, AMM liquidity, vaults) built on the Alkanes metaprotocol, with its own wallet extension and apps. No evidence it is a rebrand or subsidiary of an already-tokenized project, and no own token has traded yet; airdrop speculation around a 'FUEL' reward exists but is unconfirmed.",
   "source_urls": [
    "https://subfrost.io/",
    "https://dev.to/kungfuflex/subfrost-wbtc-in-metaprotocol-space-13ec",
    "https://usethebitcoin.com/airdrop/subfrost/"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "anthias-labs": {
  "farm_steps": [
   "Anthias Labs is a boutique risk-advisory firm that curates the Moonwell Ecosystem USDC vault and similar markets on Base rather than running its own token; farm by using the vaults it actually curates, not a generic 'Anthias token'. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small stake into the Moonwell vault Anthias curates on Base and hold the resulting vault shares instead of flipping them same-day. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Read Anthias's own risk-parameter posts on the Moonwell governance forum before adding size, since its job is setting caps and collateral factors, and a farm log should record exactly which market you entered. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Repeat a small qualifying action on the curated vault weekly (top-up, partial withdraw, or claim) so your activity spans multiple TVL snapshots rather than a single deposit. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold the vault position at least 45 days, longer than Anthias's listing has existed on this board (193 days total, but recent ranking volatility argues for a multi-cycle hold). Cost: capital stays deployed. Time: 45 days.",
   "Check the Moonwell or Anthias dashboard directly for any future rewards notice before withdrawing; never pay a 'claim fee' to a third-party site. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Anthias Labs is a boutique on-chain risk advisory firm (founded 2022) that curates vaults for other protocols such as Moonwell on Base; its DefiLlama TVL reflects assets in vaults it curates, not a tokenized product of its own, and no own-token launch was found.",
   "source_urls": [
    "https://anthias.xyz/",
    "https://defillama.com/protocol/anthias-labs",
    "https://forum.moonwell.fi/t/anthias-labs-to-join-moonwell-as-risk-partner-on-base-markets/1713"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "hertzflow": {
  "farm_steps": [
   "HertzFlow has confirmed a future token generation event and airdrop but has not yet listed a trading token; its Season reward unit is called 'Merit' points, earned from trading, liquidity provision, and referrals on its BNB Chain perpetuals engine. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small stablecoin amount into HertzFlow's Genesis-style Vault (e.g. the USD1 or U pool) on BNB Chain and open one small fully-hedged perp position to generate real activity rather than an idle deposit. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Lock the deposit for a full 90-day window if possible, since HertzFlow's own Merit programme has publicly offered a 10x multiplier for deposits held that long. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Trade or add liquidity on HertzFlow at least weekly, since Merit points accrue from trading volume and LP activity, not from a static balance. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Keep the position live for at least 60 days total so your activity is captured across more than one DefiLlama TVL snapshot ahead of any eventual token drop. Cost: capital stays deployed. Time: 60 days.",
   "Watch HertzFlow's own X account and app for the official TGE and claim link when it is announced; never pay a fee to a third party claiming early access to the airdrop. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "HertzFlow is a BNB Chain perpetuals/leverage engine backed by YZi Labs that has confirmed it will issue its own token and run an airdrop, but as of the available reporting the token has not yet become transferable or begun trading — it remains pre-TGE, consistent with the pre-token snapshot.",
   "source_urls": [
    "https://dappbay.bnbchain.org/detail/hertzflow",
    "https://airdrops.io/hertzflow/",
    "https://www.kucoin.com/news/flash/hertzflow-mainnet-trading-launches-with-additional-390-000-wlfi-liquidity-rewards"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "alphagrowth": {
  "farm_steps": [
   "alphagrowth curates risk vaults across Base, Unichain, Ethereum, Linea and Monad (including former Euler DAO vaults now run by alphagrowth and K3); no confirmed alphagrowth-branded token was verified, and a separate presale page found in research could not be confirmed as the same entity, so treat any token claim with caution. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small amount into one of the specific vaults alphagrowth curates (for example on Unichain, where it is the top-ranked curator by TVL) and hold the vault shares. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Record which underlying protocol and chain the vault actually allocates to (check alphagrowth's own site or its DefiLlama listing) since curator TVL is really exposure to a third protocol's risk. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Make one more small qualifying action on the same alphagrowth-curated vault weekly so activity is not a single deposit. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold the position at least 30 days, since this listing (407 days old) has shown volatile TVL and a longer hold reduces noise from short-term swings. Cost: capital stays deployed. Time: 30 days.",
   "Before assuming any token or claim is legitimate, verify directly on alphagrowth.io's official channels rather than third-party presale pages, and never pay a fee to claim a reward. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "DefiLlama and alphagrowth.io describe AlphaGrowth as a consultancy/curation firm that grows TVL for other protocols and chains (e.g. curating ex-Euler vaults, Compound on Unichain), suggesting no own token; however a separate 'docs-alphagrowth.io' page referencing an April token presale and claim window surfaced, and it is unclear whether that page belongs to the same entity or a differently-run look-alike site, so the token question could not be fully resolved.",
   "source_urls": [
    "https://defillama.com/protocol/alphagrowth",
    "https://alphagrowth.io/",
    "https://docs-alphagrowth.io/"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "granite": {
  "farm_steps": [
   "Granite is a Bitcoin liquidity protocol on Stacks that lets borrowers draw stablecoin loans against sBTC/BTC collateral using a 'soft liquidation' design; no named points programme was found beyond the core lending mechanic itself. Cost: under $3 gas. Time: 5 minutes.",
   "Supply a small amount of USDC or sBTC to Granite on Stacks as collateral and leave the position open rather than closing it same day. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Borrow a conservative amount well under Granite's liquidation point, then repay it in full once, since Granite's multi-asset market (STX, sBTC, stSTX, USDC, USDH) issues zToken vault shares you should track. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Make one more qualifying borrow, repay, or deposit action on Granite weekly so the position reflects continued use across snapshots. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold the position at least 30 days; Granite has been live over 500 days, so a shorter cycle than newer protocols on this list is reasonable. Cost: capital stays deployed. Time: 30 days.",
   "Check docs.granite.world directly for any future rewards or points dashboard before withdrawing, and never pay a third party to claim on your behalf. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Granite (granite.world) is a Bitcoin-collateralized lending protocol on the Stacks chain, lending stablecoins against sBTC/BTC with a soft-liquidation mechanism; it is an independent, named protocol with its own docs and GitHub, and no evidence was found of a rebrand or an already-trading Granite token.",
   "source_urls": [
    "https://www.granite.world/",
    "https://docs.granite.world/introduction/about-granite",
    "https://docs.granite.world/core-protocol-features/borrowing/liquidations"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "stablehodl": {
  "farm_steps": [
   "StableHodl says it is powered by HeLa Network and pays stakers in HLUSD, HeLa's own stablecoin — worth checking whether this makes it functionally a HeLa product rather than an independent pre-token protocol before committing meaningful capital. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small stablecoin amount into StableHodl's funding-arbitrage vault on Polygon (or one of its other listed chains) and hold the position rather than withdrawing immediately. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Re-deposit or compound at least one HLUSD payout cycle instead of cashing out right away, and note in your log that rewards arrive in HLUSD, a stablecoin that already has its own market price history. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Perform one more qualifying deposit or claim on StableHodl weekly so the activity spans multiple snapshots rather than one-off. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold for at least 30 days; this listing has been active over 500 days, so it is a more mature protocol relative to others on this board. Cost: capital stays deployed. Time: 30 days.",
   "Before withdrawing, check both StableHodl's own vault page and HeLa Labs' Atlantia page for any separate utility-token or points announcement, and never pay a fee to a third party to claim a reward. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "StableHodl's own docs state it is 'powered by HeLa Network' and rewards stakers with HLUSD, 'the native stable coin of HeLa network' — HLUSD is a stablecoin that already trades on exchanges per CoinGecko, which raises the possibility StableHodl is effectively a reward-distribution front end for HeLa's own stablecoin rather than an independent pre-token protocol; however HLUSD is a stablecoin (not a speculative governance/utility token) and it was not confirmed whether HeLa Network's separate utility token (if any) is tied to StableHodl, so the exclusion criterion is not conclusively met.",
   "source_urls": [
    "https://docs.stablehodl.com/",
    "https://atlantia.helalabs.com/",
    "https://www.coingecko.com/en/coins/hela-usd/inr"
   ],
   "tier": "B-batch",
   "verdict": "inconclusive"
  }
 },
 "damm-capital": {
  "farm_steps": [
   "DAMM Capital builds its own quantitative, non-custodial financial vehicles that run autonomously via smart contracts on Ethereum and Arbitrum; no named rewards programme was found on its site or docs as of this check. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small amount into one of DAMM Capital's quant vehicles on Ethereum and hold the resulting shares. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Read the specific vehicle's strategy notes on docs.dammcap.finance before adding size, since DAMM runs multiple distinct quant strategies rather than one general pool. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Take one more qualifying action on the same DAMM vehicle weekly (deposit, rebalance trigger, or claim) to keep the position active across snapshots. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold for at least 60 days; this is a newer listing (65 days old) with a notable recent TVL drop, so a longer hold avoids over-weighting short-term noise. Cost: capital stays deployed. Time: 60 days.",
   "Check dammcap.finance directly, not a third-party aggregator, for any future token or rewards news before withdrawing; never pay a fee to claim. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "DAMM Capital (dammcap.finance) builds and operates its own quantitative, autonomous on-chain financial vehicles across Ethereum and Arbitrum; it is described as a distinct quant/vault builder, not a subsidiary of a tokenized parent, and no DAMM token was found trading.",
   "source_urls": [
    "https://dammcap.finance/",
    "https://docs.dammcap.finance/",
    "https://defillama.com/protocols/risk-curators/arbitrum"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "aftermath-aflp": {
  "farm_steps": [
   "Aftermath afLP is the vault that market-makes for Aftermath Finance's perpetuals exchange on Sui, earning maker fees plus the vault's trading P&L; no separate AF governance token was confirmed as already trading as of this check. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small amount into the afLP vault on Sui via Aftermath's own app and hold the LP shares rather than exiting the same day. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Re-deposit at least one payout cycle instead of withdrawing it, since afLP returns both trading fees and market-making gains/losses that compound differently from a fixed-rate pool. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Make one more small qualifying deposit or swap through Aftermath weekly so your afLP activity is captured in more than one snapshot. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold for at least 45 days; this listing is 233 days old with a modest recent TVL dip, so a mid-length hold rides out normal fluctuation. Cost: capital stays deployed. Time: 45 days.",
   "Check foundation.aftermath.finance directly for any future rewards page before withdrawing, and never pay a third party to claim on your behalf. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Aftermath afLP is the liquidity-provider vault for Aftermath Finance's perpetuals book on Sui, earning trading fees and market-making P&L; Aftermath is an established Sui-native DeFi platform (AMM, afSUI liquid staking, perps) with no evidence of an already-trading AF/afLP token found, though it does have the separate afSUI liquid-staking asset which is not itself a speculative governance token.",
   "source_urls": [
    "https://foundation.aftermath.finance/products/vaults",
    "https://docs.aftermath.finance/liquid-staking/afsui",
    "https://learn.backpack.exchange/articles/what-is-aftermath-finance-on-chain-trading-platform-on-sui"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "monarq": {
  "farm_steps": [
   "Monarq curates the named MXRPY (Monarq XRP Yield Vault) on Flare, built on Upshift's infrastructure and combining options, basis/funding-rate capture, and on-chain DeFi sleeves for FXRP; no separate Monarq token was found trading. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small amount of FXRP into the MXRPY vault on Flare and hold the position rather than withdrawing right away. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Review which of the three MXRPY sleeves (options, basis/funding, or on-chain DeFi) is currently overweighted, since Monarq rebalances dynamically and that changes your real risk exposure. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Make a small additional deposit or partial withdrawal on MXRPY weekly so activity spans more than a single snapshot. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold for at least 60 days, since this listing shows a sharp recent TVL decline (-18.5% over 7 days) and a longer window better reflects typical performance. Cost: capital stays deployed. Time: 60 days.",
   "Check Flare's and Monarq's own announcement pages for any future rewards before withdrawing, and never pay a fee to a third party to claim. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Monarq is a digital asset manager (majority-owned by FalconX) that curates the MXRPY multi-strategy XRP yield vault on Flare, built on Upshift's vault infrastructure; this is a distinct curated-vault product and no evidence surfaced that Monarq itself has an already-trading token.",
   "source_urls": [
    "https://flare.network/news/monarq-flare-and-upshift-launch-mxrpy-a-multi-strategy-xrp-yield-vault-on-flare",
    "https://defillama.com/protocol/monarq",
    "https://flare.network/news/one-signature-xrpfi-for-all"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 },
 "mezzanine": {
  "farm_steps": [
   "Mezzanine splits each vault's yield strategy into senior and junior risk tranches (with an optional middle 'mezzanine' tranche) across Ethereum and Solana; no named points or rewards programme beyond the tranche payout structure itself was found. Cost: under $3 gas. Time: 5 minutes.",
   "Deposit a small amount into either the senior or junior tranche of one Mezzanine vault and hold the position through at least one payout rollover. Cost: $25 capital, ~$4 gas. Time: 15 minutes.",
   "Note which tranche you picked and its loss order (junior typically absorbs losses first, per Mezzanine's own payout split) before adding more capital. Cost: ~$3-6 gas. Time: 15-30 minutes.",
   "Roll your position into the next payout cycle at least once weekly or biweekly rather than letting it sit through only one rollover. Cost: ~$2 gas/week. Time: 10 minutes/week.",
   "Hold for at least 60 days; this is a very new listing (18 days old) with a sharp recent TVL rise, so a longer window avoids over-reacting to early volatility. Cost: capital stays deployed. Time: 60 days.",
   "Check mezz.finance or mezzlab.xyz directly for tranche payout data and any future rewards before withdrawing, and never pay a third party to claim. Cost: no fee to check. Time: 10 minutes."
  ],
  "verification": {
   "reasoning": "Mezzanine (mezz.finance) is a tranching protocol that splits onchain yield vault strategies into senior, junior, and optional mezzanine risk tranches across Ethereum and Solana; it is a distinctly named, independent protocol and no evidence of an already-trading Mezzanine token was found.",
   "source_urls": [
    "https://mezz.finance/",
    "https://defillama.com/protocol/mezzanine",
    "https://www.chainlinkecosystem.com/ecosystem/mezzanine"
   ],
   "tier": "B-batch",
   "verdict": "clear"
  }
 }
};

export const RESEARCH_EXCLUDED: Array<{ slug: string; reason: string }> = [
 {
  "slug": "apex-omni",
  "reason": "ApeX Omni is ApeX Protocol's own product; APEX already trades."
 },
 {
  "slug": "flux-finance",
  "reason": "Built by the Ondo Finance team and governed by Ondo's ONDO token, which already trades."
 },
 {
  "slug": "bitlayer-ybtc-family",
  "reason": "A Bitcoin-pegged wrapped-asset family following the WBTC pattern under a different brand."
 },
 {
  "slug": "xrpl-dex",
  "reason": "The XRP Ledger's own built-in exchange; XRP already trades."
 },
 {
  "slug": "manta-cedefi",
  "reason": "Manta CeDeFi is Manta Network's own CeFi+DeFi product operated with Ceffu; Manta's MANTA token already trades."
 },
 {
  "slug": "plasma-one",
  "reason": "Plasma One is Plasma's own consumer stablecoin-banking and Visa card product built on the Plasma L1, whose native XPL token already trades live."
 },
 {
  "slug": "noon",
  "reason": "Noon Capital already completed its Token Generation Event: its NOON governance token launched (High Noon Season 1) and trades on exchanges."
 },
 {
  "slug": "plasma-saving-vaults",
  "reason": "Plasma Saving Vaults is Plasma's own on-chain savings-vault product hosted at app.plasma.to on the Plasma chain, whose native XPL token already trades."
 },
 {
  "slug": "chain-fusion",
  "reason": "Chain Fusion is DFINITY / Internet Computer Protocol's (ICP) native cross-chain layer minting chain-key assets (ckBTC, ckETH, ckUSDC); ICP already trades."
 },
 {
  "slug": "origami-finance",
  "reason": "Origami Finance is TempleDAO's own protocol (repo under github.com/TempleDAO/origami-public and documented in TempleDAO docs), not an independent pre-token project."
 },
 {
  "slug": "anemoy-capital",
  "reason": "Anemoy Capital is a web3-native asset manager built on and repeatedly described by Centrifuge governance as Centrifuge's asset-management arm; CFG already trades."
 },
 {
  "slug": "d2-finance",
  "reason": "D2 Finance already launched its D2 token in Jan 2024 via a 1:100 airdrop to prior DSQ holders, trading on Camelot V3 (Arbitrum) and tracked on CoinGecko."
 },
 {
  "slug": "xion-finance",
  "reason": "Tracks TVL on the XION Layer-1 chain-abstraction network, whose native XION token launched mainnet in late 2024 and trades on major exchanges including Coinbase."
 },
 {
  "slug": "bouncebit-prime",
  "reason": "BounceBit Prime (BB Prime) is a product line of BounceBit, whose BB token already trades on major exchanges (Binance, KuCoin) and powers BB Prime."
 },
 {
  "slug": "stellar-dex",
  "reason": "Stellar DEX is the Stellar network's own built-in protocol-level exchange and path-payment engine; Stellar's native XLM token already trades globally."
 },
 {
  "slug": "gmx-solana",
  "reason": "GMX Solana (GMSOL) is the GMX team's own Solana deployment funded via GMX DAO governance; GMX already trades on major exchanges."
 },
 {
  "slug": "rif-on-chain",
  "reason": "RIF On Chain is governed by Money On Chain's MoC token and collateralized by Rootstock's RIF token, both of which already trade."
 },
 {
  "slug": "felix-cdp",
  "reason": "Felix mints the feUSD stablecoin on HyperEVM, and its FELIX token already launched on XT exchange on February 6, 2026."
 },
 {
  "slug": "risex",
  "reason": "RISEx's own docs state RISE and RISEx are one team, one vision, one token; public TGE trackers report RISE's TGE occurred on August 27, 2025."
 },
 {
  "slug": "katana-pre-launch",
  "reason": "Pre-TGE deposit campaign for Katana Network's KAT token, which has since completed its token generation event and trades actively."
 },
 {
  "slug": "metalx-swap",
  "reason": "MetalX Swap is explicitly documented as the primary decentralized exchange on XPR Network, tied to the already-trading XPR ecosystem."
 },
 {
  "slug": "katana-dex",
  "reason": "Katana is Sky Mavis's native DEX for the Ronin blockchain, launched alongside the already-trading RON token."
 },
 {
  "slug": "predict-fun",
  "reason": "Predict Fun (predict.fun) launched its native PREDICT token on October 28, 2026 with a confirmed fixed supply and TGE unlock."
 },
 {
  "slug": "reya-perps",
  "reason": "DefiLlama's own page labels Reya Perps 'Part of Reya', and Reya's REYA token already launched via CoinList public sale and active trading."
 },
 {
  "slug": "qearn",
  "reason": "Qearn is Qubic's built-in staking/locking smart contract where users lock QUBIC to earn QUBIC; QUBIC already trades on CoinGecko."
 },
 {
  "slug": "kava-mint",
  "reason": "Kava Mint is the built-in CDP module of the Kava Layer-1 blockchain (minting USDX); Kava's native KAVA token already trades."
 },
 {
  "slug": "antarctic",
  "reason": "Antarctic Exchange (AX) is an Arbitrum perpetual DEX that published its native ATTX token lightpaper in September 2025."
 },
 {
  "slug": "bend",
  "reason": "Bend is Berachain's native in-house lending primitive built on Morpho and integrated into Berachain's Proof-of-Liquidity system; BERA already trades."
 },
 {
  "slug": "boros",
  "reason": "Boros is Pendle's own on-chain interest rate swap platform on Arbitrum, built and operated by the Pendle team (PENDLE already trades)."
 },
 {
  "slug": "btcfi-cdp",
  "reason": "BTCFi's own site states it is built and powered by Bifrost Network and its founding team; Bifrost's native BFC token already trades."
 },
 {
  "slug": "valantis-sthype-restaking",
  "reason": "Valantis stHYPE Restaking issues stHYPE backed 1:1 by HYPE, Hyperliquid's already-trading native token."
 },
 {
  "slug": "swan-dao",
  "reason": "Swan DAO governs swanUSD on Inverse Finance's Monolith infrastructure; SWAN is already listed as a trading governance token."
 },
 {
  "slug": "vault-street",
  "reason": "Confirmed by Resolv Foundation reports and blog as Resolv Labs' institutional RWA business line launched in June 2026 under the same team."
 },
 {
  "slug": "flying-tulip-ftusd",
  "reason": "ftUSD is a product of Andre Cronje's Flying Tulip platform; its FT token completed its public sale and began trading on February 23, 2026."
 },
 {
  "slug": "loopscale-curation",
  "reason": "Orca and Loopscale formally merged into Formation on October 7-8, 2026 (formation.so); official merger terms confirm Loopscale will not launch a separate token and ORCA remains the sole token in the Formation ecosystem."
 },
 {
  "slug": "nucleus",
  "reason": "Nucleus's own official documentation (docs.nucleusearn.io/nucleus-architecture/deprecation-guide) states the protocol was formally deprecated as of December 19, 2025 with its frontend retired, making it a sunset protocol rather than an active pre-token launch candidate."
 }
];
