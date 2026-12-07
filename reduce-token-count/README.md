# Prompt token reducer

A browser app that reduces Large Language Model (LLM) prompt token counts using rules, byte-pair encoding (BPE) token counting, and an optional AI step.

## Features

* **Local app:** The app runs in your browser with no server, network request, or API cost.
* **Format detection:** The app detects prose, JSON, or code, and then applies matching compression rules.
* **Safe and Aggressive modes:**
  * **Safe (Balanced):** Removes articles, filler words, and long phrases while keeping text readable.
  * **Aggressive (Max Savings):** Removes more glue words, joins list items onto single lines, and lowers alias limits.
* **Browser BPE token count:** Loads the `gpt-tokenizer` package from the Content Delivery Network (CDN) URL `https://esm.sh/gpt-tokenizer` to count BPE tokens, or uses a simple fallback count if the browser is offline or the request is blocked.
* **Token check:** Keeps compressed text only when the new token count is lower than the starting count (`finalTokens < origTokens`).
* **Optional AI step:** Keeps a Gemini API key in browser memory for the current session, and then uses the model output only when it has fewer BPE tokens than the baseline text.

## Quick start

1. Clone or download `hymanshu/tw-tools` repository, and then open the `reduce-token-count/index.html` file in a browser.
2. Paste your prompt text, JSON, or code into the input box, or click **Load .txt / .md File** to upload the file.
3. Select **Mode: Safe (Balanced)** or **Mode: Aggressive (Max Savings)**, and then click **Compress & Reduce Tokens**.
4. Optional: To test AI compression, enter your Gemini API key in the session box, select a model, and then click **Compress With AI (Optional)**.

## How it works

### 1. Input type detection (`detectType`)

* **JSON:** Parses text that starts with `{` or `[` by using `JSON.parse()`.
* **Code:** Checks the first 50 lines for code keywords (`def`, `class`, `function`, `const`, `import`, `#include`), braces, semicolons, comparison or arrow operators, or comment markers (`//`, `/*`).
* **Prose:** Treats other text as prose.

### 2. Prose compression (`compressProse`)

The `compressProse` function runs the following steps:

1. **Hide important parts:** Swaps quotes, web links, numbers, contractions (such as `can't`), hyphenated words (such as `in-band`), and rule words (`not`, `must`, `only`, `if`) with temporary labels such as `ZXPRT0XZ`.
2. Because normal text rarely contains that pattern, the script can safely clean up the rest of the text without altering your links, numbers, or rules.
3. **Shorten phrases:** Swaps long phrases (such as `in the event that` to `if` and `with respect to` to `re:`) and drops filler such as `please note that` or `basically`.
4. **Remove extra words:** Drops articles and filler words; in Aggressive mode, also drops common prepositions, conjunctions, and helping verbs.
5. **Flatten lists and lines:** Turns nested bullets into `|` and top-level bullets into `;`; in Aggressive mode, joins lines onto one line.
6. **Bring back hidden parts:** Swaps the `ZXPRT0XZ` labels back to their original text, and then cleans up extra spaces and punctuation.
7. **Alias repeated phrases (`applyPhraseAliases`):** Replaces repeated 5-to-8-word phrases (`count >= 2`) with `p0` and `p1`, and then adds `PHRASES:` only if BPE tokens drop.
8. **Alias repeated words (`applyWordAliases`):** Replaces repeated lowercase words (`>= 5` characters in Aggressive mode, `>= 7` characters in Safe mode; `count >= 2`) with `w0` and `w1`, and then adds `MAP:` only if BPE tokens drop.

### 3. JSON compression (`compressJson`)

* Removes extra spaces by using `JSON.stringify()`.
* Changes arrays of two or more flat objects with matching keys into a pipe-separated table when the table uses fewer BPE tokens than compact JSON.

### 4. Code compression (`compressCode`)

* Saves string literals and removes comments.
* Renames repeated non-keyword names (`>= 4` characters in Aggressive mode, `>= 7` characters in Safe mode; `count >= 2`) to `v0` and `v1`.
* Removes extra spaces around symbols, keeps indentation for Python code, and joins lines for brace-based code.

### 5. Token counting and optional AI step

* **Token counter:** Uses `countTokens()` from `gpt-tokenizer` when loaded, or `heuristicTokenCount()` as a fallback.
* **Optional AI step (`compressWithAIOption`):** Sends the baseline text to the selected Gemini model with instructions to keep facts, numbers, URLs, and rules intact. The app keeps the AI text only when `aiTokens < baseTokens && aiTokens < origTokens`. Because an API call uses request and response tokens, use this step mainly when you compress a static prompt once and reuse that prompt many times.

## Limits

* **No meaning check:** The rule pipeline does not detect repeated ideas that are written with different words.
* **No word-form match:** The word alias step treats singular and plural words (such as `packet` and `packets`) as different text.
* **Shortened text in Aggressive mode:** Removing glue words creates compact text for prompts rather than smooth text for human reading.
* **Tokenizer differences:** Token counts from `gpt-tokenizer` match OpenAI BPE rules and can differ slightly from tokenizers that other models use.
