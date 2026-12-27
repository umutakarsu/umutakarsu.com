#!/usr/bin/env python3
"""Rebuild related.json (the "Related articles" map). Run after adding or editing a page:

    python3 tools/build_related.py

A page joins the map once index.html, projects.html or research.html links to it.
Unlinked pages are never suggested. Hand-made pairs in tools/related-links.json always win.
Needs macOS (built-in sentence embedding), numpy and scikit-learn.
"""
import hashlib, html, json, re, subprocess, sys
from pathlib import Path

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer

ROOT = Path(__file__).resolve().parent.parent
MIN_SCORE = 0.25   # below this, pages count as unrelated
NEIGHBOURS = 3


def read(slug):
    return (ROOT / f"{slug}.html").read_text()


def links(markup):
    found = re.findall(r'<li><a href="([^"#?:]+)"', markup)
    return [s for s in dict.fromkeys(found) if (ROOT / f"{s}.html").exists()]


def section(name):
    return re.search(rf"<h2>{name}</h2>(.*?)</section>", read("index"), re.S).group(1)


def clean(markup):
    return " ".join(html.unescape(re.sub(r"<[^>]*>", "", markup)).split())


def sentences(slug):
    body = read(slug).split("<body", 1)[1].split(">", 1)[1]
    body = re.sub(r"<(script|style)\b.*?</\1>", "", body, flags=re.S)
    body = re.sub(r'<a [^>]*class="back".*?</a>', "", body, flags=re.S)
    body = re.sub(r"</(p|li|h\d|dd|dt|div)>", "\n", body)
    text = html.unescape(re.sub(r"<[^>]*>", "", body))
    return [s.strip() for line in text.split("\n")
            for s in re.split(r"(?<=[.?!])\s+", line) if s.strip()]


kinds = {s: "List" for s in links(section("Lists"))}
kinds.update({s: "Essay" for s in links(section("Essays"))})
kinds.update({s: "Project" for s in links(read("projects"))})
kinds.update({s: "Research" for s in links(read("research"))})
pages = list(kinds)
works = [p for p in pages if kinds[p] != "List"]

# How close two pages are: meaning (sentence embedding) plus shared rare words (tf-idf).
text = {p: sentences(p) for p in pages}
run = subprocess.run(["swift", str(ROOT / "tools/embed.swift")],
                     input=json.dumps(text).encode(), capture_output=True)
if run.returncode:
    sys.exit(run.stderr.decode())
vectors = json.loads(run.stdout)
emb = np.array([vectors[p] for p in pages])
emb -= emb.mean(axis=0)
emb /= np.linalg.norm(emb, axis=1, keepdims=True)
words = TfidfVectorizer(stop_words="english", sublinear_tf=True).fit_transform(
    " ".join(text[p]) for p in pages)
score = emb @ emb.T + (words @ words.T).toarray()
at = {p: i for i, p in enumerate(pages)}

manual = {p: [] for p in pages}
for a, b in json.loads((ROOT / "tools/related-links.json").read_text()):
    if a not in pages or b not in works:
        sys.exit(f"related-links.json: '{a}' / '{b}' is not a linked page (lists go first)")
    manual[a].append(b)
    if a in works:  # lists get suggestions but are never suggested
        manual[b].append(a)


def neighbours(p):
    ranked = sorted((q for q in works if q != p), key=lambda q: -score[at[p], at[q]])
    close = [q for q in ranked if q not in manual[p] and score[at[p], at[q]] >= MIN_SCORE]
    ranked = manual[p] + close or ranked[:1]  # every page shows at least one
    top = ranked[:NEIGHBOURS]
    # Keep one door open to another kind of work.
    if len(top) == NEIGHBOURS and all(kinds[q] == kinds[p] for q in top):
        other = next((q for q in ranked if kinds[q] != kinds[p]), None)
        if other:
            top[-1] = other
    return top


near = {p: neighbours(p) for p in pages}
out = {}
for p in pages:
    markup = read(p)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", markup, re.S)
    date = re.search(r'class="date"[^>]*>(.*?)<', markup, re.S)
    title = clean(h1.group(1))
    if len(title) > 90:  # drop a long subtitle on the card
        title = title.split(":")[0]
    # One step further: a neighbour of the closest neighbour.
    beyond = next(([i, q] for i, n in enumerate(near[p]) for q in near[n]
                   if q != p and q not in near[p]), None)
    out[p] = {"title": title, "kind": kinds[p],
              "near": near[p], "beyond": beyond}
    if date:
        month, rest = clean(date.group(1)).split(" ", 1)
        out[p]["date"] = f"{month[:3]} {rest}"

(ROOT / "related.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")

# The server lets browsers keep files for a week, so each change gets a new address.
version = lambda *names: hashlib.sha1(b"".join((ROOT / n).read_bytes() for n in names)).hexdigest()[:8]
css, js = version("site.css"), version("related.js", "related.json")
for p in pages:
    old = read(p)
    new = re.sub(r'href="site\.css[^"]*"', f'href="site.css?v={css}"', old)
    if 'src="related.js' not in new:
        new = new.replace("</body>", '<script src="related.js" defer></script>\n</body>')
    new = re.sub(r'src="related\.js[^"]*"', f'src="related.js?v={js}"', new)
    if new != old:
        (ROOT / f"{p}.html").write_text(new)
for p in pages:
    via = f"  → {out[p]['beyond'][1]}" if out[p]["beyond"] else ""
    print(f"{p:26} {', '.join(near[p])}{via}")
