function getApiKey() {
  return PropertiesService.getScriptProperties().getProperty('COINGECKO_API_KEY');
}

function getCoinIds() {
  const url = `https://api.coingecko.com/api/v3/coins/list`;
  const response = UrlFetchApp.fetch(url, {
    headers: {
      'x-cg-demo-api-key': getApiKey()
    },
  });
  console.log(JSON.parse(response.getContentText()));
}

function getCryptoPrice(coinId) {
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`;
  const response = UrlFetchApp.fetch(url, {
    headers: {
      'x-cg-demo-api-key': getApiKey()
    },
  });
  const data = JSON.parse(response.getContentText());
  return data[coinId].usd;
}

