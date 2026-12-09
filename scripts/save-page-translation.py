# Saves translations given as a list in the same order as src/i18n/pages/en/<page>.json.
# Usage: python3 scripts/save-page-translation.py <page> <lang> <list.json>
import json, sys, os
page, lang, src = sys.argv[1:4]
root = os.path.join(os.path.dirname(__file__), '..', 'src', 'i18n', 'pages')
en = json.load(open(os.path.join(root, 'en', page + '.json')))
items = json.load(open(src))
if isinstance(items, dict):
    # Keyed by id; ids left out keep the English.
    unknown = set(items) - set(en)
    if unknown:
        sys.exit(f'{page}/{lang}: unknown ids {sorted(unknown)}')
    items = [items.get(k) for k in en]
if len(items) != len(en):
    sys.exit(f'{page}/{lang}: {len(items)} translations for {len(en)} English strings')
os.makedirs(os.path.join(root, lang), exist_ok=True)
# null means: keep the English (metadata visitors never see, brand names).
out = {k: (v if v is not None else en[k]) for k, v in zip(en.keys(), items)}
json.dump(out, open(os.path.join(root, lang, page + '.json'), 'w'), ensure_ascii=False, indent=1)
print(f'{page}/{lang}: {sum(v is not None for v in items)} of {len(items)} translated')
