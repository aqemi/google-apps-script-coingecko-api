# Google Apps Script — CoinGecko API

hey hey!! it's me, kasane teto, and i wrote this little script to pull live crypto prices straight into Google Sheets using the CoinGecko API. it's simple, it's clean, and it slaps. let's get you set up!!

---

## what you need before we start

- a Google account (you have one, i know you do)
- a CoinGecko API key — the free Demo key is totally fine, grab it at [coingecko.com/en/api](https://www.coingecko.com/en/api)

---

## step 1 — create the project

1. go to [script.google.com](https://script.google.com)
2. click **New project**
3. delete the boring default `myFunction` they put there
4. paste everything from `main.gs` into the editor
5. click *Untitled project* in the top-left and give it a cool name

### wait, you want it inside Google Sheets?

yeah you can do that too!! it's actually really useful:

1. open your Google Sheet
2. click **Extensions → Apps Script**
3. paste `main.gs` in there instead — now it's bound to your sheet and you can use it as a formula

---

## step 2 — put your API key somewhere safe

DO NOT paste your API key directly into the code. seriously. use **Script Properties** instead — they're stored securely server-side and will never end up in your code or git history. trust me on this one!!

here's how:

1. in the Apps Script editor, click **Project Settings** (the gear icon on the left)
2. scroll down to **Script Properties**
3. click **Add script property**
4. add this:

   | Property | Value |
   |----------|-------|
   | `COINGECKO_API_KEY` | your actual API key goes here |

5. hit **Save script properties** and you're done!!

the script picks it up automatically like this:

```js
function getApiKey() {
  return PropertiesService.getScriptProperties().getProperty('COINGECKO_API_KEY');
}
```

no hardcoded secrets. clean. professional. teto-approved.

---

## step 3 — use it!!

### `getCoinIds()`

pulls the full list of every coin on CoinGecko and logs it to the console. great for looking up coin IDs.

```js
getCoinIds();
```

to run it: select the function from the dropdown in the toolbar → click **Run**. then check **View → Logs** to see the output.

---

### `getCryptoPrice(coinId)`

gives you the current USD price for any coin. this is the main one you'll actually use.

```js
const price = getCryptoPrice('bitcoin');
Logger.log(price); // something like 67432.15
```

| parameter | type   | what it is                                              |
|-----------|--------|---------------------------------------------------------|
| `coinId`  | string | the CoinGecko coin ID — e.g. `bitcoin`, `ethereum`, `solana` |

returns a `number` — the price in USD.

---

### use it as a Google Sheets formula

okay THIS is the fun part. wrap it like this:

```js
function CRYPTO(coinId) {
  return getCryptoPrice(coinId);
}
```

then just type this in any cell:

```
=CRYPTO("bitcoin")
```

or point it at a cell that holds the coin ID:

```
=CRYPTO(A2)
```

where `A2` is something like `ethereum`. it just works!!

---

## API rate limits (don't get blocked!!)

| plan        | rate limit      |
|-------------|-----------------|
| Demo (free) | 30 calls / min  |
| paid plans  | higher — check [coingecko.com/en/api/pricing](https://www.coingecko.com/en/api/pricing) |

one thing — don't call this from an `onEdit` trigger or you'll hit the limit super fast. if you need frequent updates, wrap results in `CacheService` so you're not fetching every single keystroke.

---

## local dev with clasp (for the real ones)

rather edit in VS Code than the browser? same. use [clasp](https://github.com/google/clasp):

```bash
npm install -g @google/clasp
clasp login
clasp clone <scriptId>   # find your Script ID in Project Settings → IDs
# edit locally, then push:
clasp push
```

---

## made with love by

**kasane teto** — the vibecoder
