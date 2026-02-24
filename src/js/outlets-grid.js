/**
 * All outlets with their names and domain for logo fetching.
 * Uses logo.clearbit.com for real logos.
 */
const OUTLETS = [
  // Tier 1 - Major Publications
  { name: 'Forbes', domain: 'forbes.com' },
  { name: 'Reuters', domain: 'reuters.com' },
  { name: 'Associated Press', domain: 'ap.com' },
  { name: 'USA Today', domain: 'usatoday.com' },
  { name: 'Financial Times', domain: 'ft.com' },
  { name: 'The Guardian', domain: 'theguardian.com' },
  { name: 'LA Times', domain: 'latimes.com' },
  { name: 'Chicago Tribune', domain: 'chicagotribune.com' },
  { name: 'Toronto Star', domain: 'thestar.com' },
  { name: 'National Post', domain: 'nationalpost.com' },
  { name: 'Rolling Stone', domain: 'rollingstone.com' },
  { name: 'Vogue', domain: 'vogue.com' },
  { name: 'Vanity Fair', domain: 'vanityfair.com' },
  { name: 'Architectural Digest', domain: 'architecturaldigest.com' },
  { name: 'Condé Nast Traveler', domain: 'cntraveler.com' },
  { name: 'Business Insider', domain: 'businessinsider.com' },
  { name: 'Fortune', domain: 'fortune.com' },
  { name: 'TechCrunch', domain: 'techcrunch.com' },
  { name: 'Mashable', domain: 'mashable.com' },
  { name: 'Yahoo Finance', domain: 'yahoo.com' },

  // Tier 2 - International & Regional
  { name: 'Globe and Mail', domain: 'theglobeandmail.com' },
  { name: 'Jerusalem Post', domain: 'jpost.com' },
  { name: 'Gulf News', domain: 'gulfnews.com' },
  { name: 'Khaleej Times', domain: 'khaleejtimes.com' },
  { name: 'Fox', domain: 'foxnews.com' },
  { name: 'MSN', domain: 'msn.com' },
  { name: 'Apple News', domain: 'apple.com' },
  { name: 'Entrepreneur', domain: 'entrepreneur.com' },
  { name: 'Fast Company', domain: 'fastcompany.com' },
  { name: 'International Business Times', domain: 'ibtimes.com' },
  { name: 'Benzinga', domain: 'benzinga.com' },
  { name: 'Investing.com', domain: 'investing.com' },
  { name: 'GeekWire', domain: 'geekwire.com' },
  { name: 'VentureBeat', domain: 'venturebeat.com' },
  { name: 'Digital Journal', domain: 'digitaljournal.com' },
  { name: 'HackerNoon', domain: 'hackernoon.com' },
  { name: 'Analytics Insight', domain: 'analyticsinsight.net' },
  { name: 'CoinMarketCap', domain: 'coinmarketcap.com' },
  { name: 'Crypto.news', domain: 'crypto.news' },
  { name: 'CoinCodex', domain: 'coincodex.com' },

  // Tier 3 - Crypto & Tech
  { name: 'Coinpedia', domain: 'coinpedia.org' },
  { name: 'Cryptopolitan', domain: 'cryptopolitan.com' },
  { name: 'NewsBTC', domain: 'newsbtc.com' },
  { name: 'Finance Digest', domain: 'financedigest.com' },
  { name: 'The Street', domain: 'thestreet.com' },
  { name: 'Tech Times', domain: 'techtimes.com' },
  { name: 'Digital Trends', domain: 'digitaltrends.com' },
  { name: 'Interesting Engineering', domain: 'interestingengineering.com' },
  { name: 'Inc', domain: 'inc.com' },
  { name: 'Finance Magnates', domain: 'financemagnates.com' },
  { name: 'The London Economic', domain: 'thelondoneconomic.com' },

  // Tier 4 - Lifestyle & Fashion
  { name: "Harper's Bazaar", domain: 'harpersbazaar.com' },
  { name: 'GQ', domain: 'gq.com' },
  { name: 'Allure', domain: 'allure.com' },
  { name: 'Marie Claire', domain: 'marieclaire.com' },
  { name: 'House & Garden', domain: 'houseandgarden.co.uk' },
  { name: 'Esquire', domain: 'esquire.com' },
  { name: "Men's Health", domain: 'menshealth.com' },
  { name: 'Cosmopolitan ME', domain: 'cosmopolitanme.com' },
  { name: 'CEO Middle East', domain: 'ceo-middleeast.com' },
  { name: 'Edge Middle East', domain: 'edgemiddleeast.com' },

  // Tier 5 - Regional Media
  { name: 'Arabian Business', domain: 'arabianbusiness.com' },
  { name: 'Outlook India', domain: 'outlookindia.com' },
  { name: 'Deccan Herald', domain: 'deccanherald.com' },
  { name: 'The Print', domain: 'theprint.in' },
  { name: 'Free Press Journal', domain: 'freepressjournal.in' },
  { name: 'AsiaOne', domain: 'asiaone.com' },
  { name: 'Herald Sun', domain: 'heraldsun.com.au' },
  { name: 'Portugal News', domain: 'theportugalnews.com' },
  { name: 'Cyprus Mail', domain: 'cyprus-mail.com' },
  { name: 'London Insider', domain: 'londoninsider.co.uk' },
  { name: 'Liverpool Echo', domain: 'liverpoolecho.co.uk' },
  { name: 'Birmingham Mail', domain: 'birminghammail.co.uk' },
  { name: 'Montreal Gazette', domain: 'montrealgazette.com' },
  { name: 'Calgary Herald', domain: 'calgaryherald.com' },
  { name: 'Vancouver Sun', domain: 'vancouversun.com' },
  { name: 'Ottawa Citizen', domain: 'ottawacitizen.com' },

  // Tier 6 - Business & Finance
  { name: 'Economic Insider', domain: 'economicinsider.com' },
  { name: 'Market Daily', domain: 'marketdaily.com' },
  { name: 'US Business News', domain: 'usbusinessnews.com' },
  { name: 'World Reporter', domain: 'worldreporter.com' },
  { name: 'Global Banking & Finance', domain: 'globalbankingandfinance.com' },
  { name: 'Tech Bullion', domain: 'techbullion.com' },
  { name: 'Flaunt Magazine', domain: 'flaunt.com' },
  { name: 'Haute Living', domain: 'hauteliving.com' },
  { name: 'Luxury Lifestyle Magazine US', domain: 'luxurylifestylemag.co.uk' },
  { name: 'Luxury Lifestyle Magazine UK', domain: 'luxurylifestylemag.co.uk' },
  { name: 'Elite Luxury News', domain: 'eliteluxurynews.com' },
  { name: 'Luxury Travel Magazine', domain: 'luxurytravelmagazine.com' },
  { name: 'California Business Journal', domain: 'calbizjournal.com' },
  { name: 'Boss Magazine', domain: 'thebossmagazine.com' },
  { name: 'The Good Men Project', domain: 'goodmenproject.com' },
  { name: 'Smart Tech Daily', domain: 'smarttechdaily.com' },
  { name: 'Technology.org', domain: 'technology.org' },
  { name: 'ReadWrite', domain: 'readwrite.com' },
  { name: 'Retail Insider', domain: 'retail-insider.com' },

  // Tier 7 - Crypto Extended
  { name: 'BeInCrypto', domain: 'beincrypto.com' },
  { name: 'Bitcoinist', domain: 'bitcoinist.com' },
  { name: 'Coinspeaker', domain: 'coinspeaker.com' },
  { name: 'Crypto Potato', domain: 'cryptopotato.com' },
  { name: 'Crypto NewsZ', domain: 'cryptonewsz.com' },
  { name: 'Cryptonews.net', domain: 'cryptonews.net' },
  { name: 'CoinGape', domain: 'coingape.com' },
  { name: 'Blockmanity', domain: 'blockmanity.com' },
  { name: 'Crypto Daily UK', domain: 'cryptodaily.co.uk' },
  { name: 'Crypto Intelligence UK', domain: 'cryptointelligence.co.uk' },

  // Tier 8 - US Regional
  { name: 'US Reporter', domain: 'usreporter.com' },
  { name: 'NY Wire', domain: 'nywire.com' },
  { name: 'Atlanta Wire', domain: 'atlantawire.com' },
  { name: 'Miami Wire', domain: 'miamiwire.com' },
  { name: 'LA Wire', domain: 'lawire.com' },
  { name: 'San Francisco Post', domain: 'sanfranciscopost.com' },
  { name: 'Chicago Journal', domain: 'chicagojournal.com' },
  { name: 'Portland News', domain: 'portlandnews.com' },
  { name: 'Texas Today', domain: 'texastoday.com' },
  { name: 'NY Weekly', domain: 'nyweekly.com' },
  { name: 'Voyage NY', domain: 'voyageny.com' },
  { name: 'Kivo Daily', domain: 'kivodaily.com' },
  { name: 'Net Worth', domain: 'networthspot.com' },
  { name: 'Famous Times', domain: 'famoustimes.com' },
  { name: 'Celebrity News', domain: 'celebritynews.com' },
  { name: 'Artist Weekly', domain: 'artistweekly.com' },
  { name: 'Entertainment Post', domain: 'entertainmentpost.com' },
  { name: 'Music Observer', domain: 'musicobserver.com' },
  { name: "Women's Journal", domain: 'womensjournal.com' },

  // Tier 9 - Mid-Tier Publications
  { name: 'Ritz Herald', domain: 'ritzherald.com' },
  { name: 'Madison Graph', domain: 'madisongraph.com' },
  { name: 'Markets Herald', domain: 'marketsherald.com' },
  { name: 'Bigtime Daily', domain: 'bigtimedaily.com' },
  { name: 'Startup Fortune', domain: 'startupfortune.com' },
  { name: 'Film Daily', domain: 'filmdaily.co' },
  { name: 'Haute Residences', domain: 'hauteresidence.com' },
  { name: 'Huff Mag', domain: 'huffmag.com' },
  { name: 'Tech Round', domain: 'techround.co.uk' },
  { name: 'SF Weekly', domain: 'sfweekly.com' },
  { name: 'Loaded Magazine', domain: 'loaded.co.uk' },
  { name: 'Grit Daily', domain: 'gritdaily.com' },
  { name: 'Mark Meets', domain: 'markmeets.com' },
  { name: 'Knewz', domain: 'knewz.com' },
  { name: 'Wonderwall', domain: 'wonderwall.com' },
  { name: 'Upscale Living', domain: 'upscalelivingmag.com' },

  // Tier 10 - Regional/Niche
  { name: 'Belmont Star', domain: 'belmontstar.com' },
  { name: 'Fairmont Post', domain: 'fairmontpost.com' },
  { name: 'Lincoln Citizen', domain: 'lincolncitizen.com' },
  { name: 'Transit Tomorrow', domain: 'transittomorrow.com' },
  { name: 'California Observer', domain: 'californiaobserver.com' },
  { name: 'The Courier', domain: 'thecourier.com.au' },
  { name: 'The Standard', domain: 'standard.co.uk' },
  { name: 'Examiner', domain: 'examiner.com.au' },
  { name: 'The Land', domain: 'theland.com.au' },
  { name: 'Shepparton News', domain: 'sheppnews.com.au' },
  { name: 'Times New Group', domain: 'timesnewgroup.com' },
  { name: 'The Leader News', domain: 'theleadernews.com.au' },
  { name: 'Southern Highland News', domain: 'southernhighlandnews.com.au' },
  { name: 'Queensland Country Life', domain: 'queenslandcountrylife.com.au' },
  { name: 'Macleay Argus', domain: 'macleayargus.com.au' },
  { name: 'Margaret River Mail', domain: 'margaretrivermail.com.au' },
  { name: 'Jimboomba Times', domain: 'jimboombatimes.com.au' },
  { name: 'Katherine Times', domain: 'katherinetimes.com.au' },
  { name: 'Goulburn Post', domain: 'goulburnpost.com.au' },
];

const BATCH_SIZE = 20;
let currentIndex = 0;

function createOutletItem(outlet) {
  const item = document.createElement('div');
  item.className = 'outlet-item';

  const logoUrl = `https://logo.clearbit.com/${outlet.domain}`;

  item.innerHTML = `
    <img
      class="outlet-item__logo"
      src="${logoUrl}"
      alt="${outlet.name}"
      loading="lazy"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    >
    <span class="outlet-item__name" style="display:none;">${outlet.name}</span>
    <div class="outlet-item__overlay"><span>Inquire</span></div>
  `;

  return item;
}

function loadBatch(grid) {
  const fragment = document.createDocumentFragment();
  const batch = OUTLETS.slice(currentIndex, currentIndex + BATCH_SIZE);

  batch.forEach(outlet => {
    fragment.appendChild(createOutletItem(outlet));
  });

  grid.appendChild(fragment);
  currentIndex += BATCH_SIZE;
}

export function initOutletsGrid() {
  const grid = document.getElementById('outlets-grid');
  const btn = document.getElementById('outlets-see-more');

  if (!grid) return;

  // Load initial batch
  loadBatch(grid);

  if (btn) {
    btn.addEventListener('click', () => {
      loadBatch(grid);

      if (currentIndex >= OUTLETS.length) {
        btn.style.display = 'none';
      }
    });

    // Hide button if all already shown
    if (currentIndex >= OUTLETS.length) {
      btn.style.display = 'none';
    }
  }
}
