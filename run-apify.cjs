const { ApifyClient } = require('apify-client');
const fs = require('fs');

const client = new ApifyClient({
    token: 'apify_api_TWaYF4cl8eOWwt3Ep9WsVuHFJOdhtd29avPW',
});

async function run() {
    console.log('Starting Apify SERP Actor...');
    
    // Using apify/google-search-scraper
    const input = {
        "queries": "non-surgical knee osteoarthritis treatment\nknee cartilage repair without surgery\nphyto-molecular arthritis therapy",
        "resultsPerPage": 10,
        "countryCode": "in", // India focus based on locations
        "languageCode": "en",
        "maxPagesPerQuery": 1,
        "saveHtml": false,
        "saveHtmlToKeyValueStore": false,
        "includeUnfilteredResults": false,
        "customDataFunction": "async ({ input, $, request, response, html }) => {\n  return {\n    pageTitle: $('title').text(),\n  };\n}",
    };

    try {
        const run = await client.actor("apify/google-search-scraper").call(input);

        console.log(`Actor run completed with ID: ${run.id}`);
        console.log('Fetching results...');

        const { items } = await client.dataset(run.defaultDatasetId).listItems();

        fs.writeFileSync('apify-results.json', JSON.stringify(items, null, 2));
        console.log(`Saved ${items.length} results to apify-results.json`);
    } catch (e) {
        console.error('Error running Apify actor:', e);
    }
}

run();
