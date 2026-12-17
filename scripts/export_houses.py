#!/usr/bin/env python3
"""Export the Timgad houses database (v16 xlsx, HOUSES sheet) to _data/houses.json.

v16 sheet layout: two title rows + section-band row, headers on row 4, one
data row per attested house from row 5. Raw columns are copied verbatim.
Derived fields (marked _derived in name comments): name_en / name_fr, zone,
type_class, area_m2.

v16 column changes handled here:
- "Alternate Names" is now "Alternate Names & Numbers".
- The French name moved to its own "French Name" column; when it is filled it
  wins over any parenthetical embedded in "House Name" (a trailing
  "(Maison ...)" duplicate is stripped from name_en; other trailing
  parentheticals are English glosses and stay). When "French Name" is empty
  the v13 rule applies: the final balanced parenthetical of "House Name"
  splits off as name_fr. A "House Name" cell holding an editorial review flag
  (starts Drop/Flag/Reconsider/Qualify) is not published; the English name is
  reconstructed from the French positional name instead.
- "Quadrant" cells may carry reconciliation prose; the leading quadrant token
  is extracted, falling back to the quadrant segment of the Grid ID.
- Area split into "Footprint L x W (m)" / "Footprint m2" / "Approx. Area";
  area_raw prefers "Approx. Area" (the published m2 figure) and falls back to
  the L x W cell, mirroring the single v13 "Approx. Area (l x w)" column.
- "Verification Status" gained UNVERIFIED, normalized to "review" alongside
  NEEDS REVIEW (the site badge vocabulary stays verified / partial / review).

Changes for the current sheet:
- Header cells are whitespace-normalised ("House Name           (in English)"
  matches "House Name (in English)"), and the columns the current sheet no
  longer has ("Possible Duplicate Of", "Verification Status", "Earliest Source
  Consulted") are optional; when one is missing, the value already published
  in the output file carries over.
- Both spellings, "analyzed" and "analysed post-drawing", are read. A house
  is published as interpreted only when it has an analysis card in
  analysis_data.json and its "Analysis Level" is not "light"; the light-pass
  houses (NE.I9, NE.I14, NE.I26, NE.I30) stay drawn.
- "atrium"/"atria" are no longer italicised (anglicised, like peristyle).
  Analysis summaries and space notes get the same automatic italics as notes.
- Database bookkeeping in "Alternate Names & Numbers" (segments starting
  "formerly TIMG." or "catalogued until") is never published.
- No public field carries a date of the project's own work (when a house
  was drawn, placed, renumbered or analysed): the analysis "date" and
  "date_note" fields are dropped, and such dates are stripped from notes,
  names, citations, analysis summaries and figure captions (see
  strip_work_dates). Dates of excavations and publications stay.
- The output carries no catalog total ("count"); the site never prints it.

The "generated" date is the database date parsed from the xlsx filename
(e.g. ..._YYYY-MM-DD.xlsx), falling back to today's date.
Usage: python3 export_houses.py <xlsx path> <output json path>
"""
import csv, datetime, json, os, re, sys
import openpyxl

XLSX, OUT = sys.argv[1], sys.argv[2]

# Public-notes overlay: prose rewrites of the working notes, keyed by grid_id.
# When a grid_id appears here, its note replaces the xlsx note at export time,
# so the public site carries readable prose while the database keeps its
# working shorthand.
OVERLAY_CSV = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public_notes.csv")
PUBLIC_NOTES = {}
if os.path.exists(OVERLAY_CSV):
    with open(OVERLAY_CSV, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            PUBLIC_NOTES[row["grid_id"].strip()] = row["note"].strip()

# Analysis progress comes from the HOUSES "Status" column (the working tracker);
# its stages map onto the site vocabulary pending / drawn / interpreted.
# The csv overlay remains as a fallback for sheets without the
# Status column.
ANALYSIS_CSV = os.path.join(os.path.dirname(os.path.abspath(__file__)), "analysis_status.csv")
ANALYSIS_STATUS = {}
if os.path.exists(ANALYSIS_CSV):
    with open(ANALYSIS_CSV, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            ANALYSIS_STATUS[row["grid_id"].strip()] = row["status"].strip()

# Post-drawing analysis results (counts, syntax measures, figures, summary) are
# kept in analysis_data.json keyed by grid_id and attached as house["analysis"];
# the summary's *asterisks* become <em> in summary_html. Written by the
# per-house "publish TIMG.X" step after each redraw.
ANALYSIS_JSON = os.path.join(os.path.dirname(os.path.abspath(__file__)), "analysis_data.json")
ANALYSIS_DATA = {}
if os.path.exists(ANALYSIS_JSON):
    with open(ANALYSIS_JSON, encoding="utf-8") as f:
        ANALYSIS_DATA = json.load(f)

# Houses that publish full records (notes, references); all other houses
# publish index metadata only.
SAMPLE_IDS = {
    "TIMG.E-SW.I1", "TIMG.E-SW.I2", "TIMG.SW.I5", "TIMG.E-SW.I5",
    "TIMG.NW.I6", "TIMG.E-NW.I20", "TIMG.SE.I2", "TIMG.NW.I17",
    "TIMG.SW.I8", "TIMG.E-NW.I18", "TIMG.E-NW.I19", "TIMG.NW.I25",
}

HEADER_ROW = 4  # v16: rows 1-2 titles, row 3 section bands, row 4 headers

# Rows retired from the catalog (merged into another record) that may still
# sit in the working sheet; never exported. UNK.H27 was folded into NE.I28,
# UNK.H20 (old-plan carré LI) into NE.I8.
RETIRED_IDS = {"TIMG.UNK.H27", "TIMG.UNK.H26", "TIMG.E-SE.I1", "TIMG.UNK.H20", "TIMG.UNK.H2", "TIMG.UNK.H3", "TIMG.UNK.H4", "TIMG.UNK.H21", "TIMG.UNK.H22", "TIMG.UNK.H23", "TIMG.UNK.H24", "TIMG.E-SE.I6"}

def clean(v):
    if v is None: return ""
    return re.sub(r"\s+", " ", str(v)).strip()

def strip_editorial_tags(s):
    # Public output stays clean: drop "[moved from ...]" editorial markers,
    # database-version tokens like ", v16", and whole working segments that are
    # addressed to the editor rather than the reader ("Correction proposed (...)",
    # "Name review (...)"). Notes are stored as " | "-separated segments, so an
    # editorial segment is dropped whole. The xlsx keeps everything; this is
    # export-side only.
    s = re.sub(r"\s*\[moved from[^\]]*\]\s*", " ", s, flags=re.IGNORECASE)
    s = re.sub(r",\s*v1\d+\]", "]", s)
    segments = [seg.strip() for seg in s.split("|")]
    segments = [seg for seg in segments if seg and not re.match(
        r"^(correction proposed|name review|correction applied|proposed correction)\b",
        seg, flags=re.IGNORECASE)]
    s = " | ".join(segments)
    return re.sub(r"\s+", " ", s).strip()

# Dates of the project's own work (drawing, placing, renumbering, analysis)
# are private and never published. Only month-name or ISO dates in the
# project's years (2025-2029) are touched, so excavation and publication
# dates ("May 7, 1902", "Fisher 2023") stay.
_MON = (r"(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|"
        r"Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?")
_WORK_DATE = (r"(?:%s\s+\d{1,2},?\s+202[5-9]|%s\s+202[5-9]|\d{1,2}\s+%s\s+202[5-9]|"
              r"202[5-9]-\d{2}-\d{2})" % (_MON, _MON, _MON))
_WORK_VERB = (r"(?:re-?)?(?:placed|drawn|drew|traced|renumbered|numbered|analy[sz]ed|"
              r"digiti[sz]ed|added|folded|merged|retired|moved|checked|verified|updated|"
              r"revised|corrected|catalogued|published)")
_DATE_PATTERNS = [
    # "(Mon D, YYYY)", "(drawing, Mon D, YYYY)", "(placed Mon D, YYYY)":
    # a bracket holding only a short label and the date goes whole; a date
    # inside a longer bracket is handled by the next two patterns
    re.compile(r"\s*\(\s*(?:[A-Za-z'\- ]{0,30}[,;]?\s+)?%s\s*\)" % _WORK_DATE, re.IGNORECASE),
    # "placed Mon D, YYYY", "drawn in Mon YYYY", "added on YYYY-MM-DD"
    re.compile(r"[,;]?\s*\b%s\s+(?:on\s+|in\s+)?%s" % (_WORK_VERB, _WORK_DATE), re.IGNORECASE),
    # any remaining bare date of that kind, with its preposition
    re.compile(r"[,;]?\s*\b(?:on|in|since|from|until|by)?\s*%s" % _WORK_DATE, re.IGNORECASE),
]

def strip_work_dates(s):
    if not isinstance(s, str) or not s:
        return s
    orig = s
    for p in _DATE_PATTERNS:
        s = p.sub("", s)
    if s == orig:
        return s  # nothing removed: leave the text exactly as it was
    s = re.sub(r"\(\s*[,;]?\s*\)", "", s)        # emptied brackets
    s = re.sub(r"\s+([,;)]|\.(?!\.))", r"\1", s)   # space before punctuation
    s = re.sub(r"([,;])\s*([,;]|\.(?!\.))", r"\2", s)  # doubled punctuation
    s = re.sub(r"^[\s,;]+", "", s)
    return re.sub(r"[ \t]+", " ", s).strip()

def strip_dates_deep(o):
    # Recursively strip work dates from every string; drop date fields.
    if isinstance(o, dict):
        return {k: strip_dates_deep(v) for k, v in o.items() if k not in ("date", "date_note")}
    if isinstance(o, list):
        return [strip_dates_deep(v) for v in o]
    return strip_work_dates(o)

def clean_citation(s):
    # Drop internal workflow tokens from public citation fields; the xlsx
    # keeps them. Applied to first_published_by only.
    s = re.sub(r"no text in corpus|volume not held locally|no local text", "not seen", s)
    s = re.sub(r"earliest local source mention;\s*", "", s)
    s = re.sub(
        r"\s*\((?:printed; verify in text|printed; needs scan receipt|"
        r"probable; needs scan receipt|exact page needs [A-Z][a-z]+)\)", "", s)
    s = s.replace("BIAA-Af-Alg-24, ", "").replace("(BIAA-Af-Alg-24)", "")
    s = re.sub(r"(:\s*)~(\d)", r"\1\2", s)  # "Ballu 1911: ~78-79" -> ": 78-79"
    return re.sub(r"\s+", " ", s).strip()

# Non-English words are italicised on the public cards. Notes mark them with
# *asterisks*; this list catches the common Latin terms in notes that were
# written before that convention. Longer phrases come first.
ITALIC_TERMS = [
    "Decumanus Maximus", "Cardo Maximus", "decumanus maximus", "cardo maximus",
    "Decumanus", "decumanus", "decumani", "Cardo", "cardo", "cardines",
    "tablinum", "triclinium", "triclinia", "oecus", "fauces",
    "alae", "impluvium", "compluvium", "peristylium", "tabernae", "taberna",
    "cubiculum", "cubicula", "domus", "insulae", "insula", "fullonicae",
    "fullonica", "frigidarium", "caldarium", "tepidarium", "macellum",
    "bifrons", "piscina", "horrea", "cenacula", "posticum", "balineum",
]
_TERM_RE = re.compile(r"(?<![\w*])(%s)(?![\w*])" % "|".join(re.escape(t) for t in ITALIC_TERMS))

def mark_italics(s):
    # Leave text already inside *...* alone, mark bare terms elsewhere.
    parts = re.split(r"(\*[^*]+\*)", s)
    return "".join(p if p.startswith("*") and p.endswith("*") and len(p) > 2
                   else _TERM_RE.sub(r"*\1*", p) for p in parts)

# Alternate names are shown on the grid; old catalog IDs and fold dates are
# database bookkeeping and stay in the sheet.
BOOKKEEPING_ALT = re.compile(r"^(?:formerly(?: also)? TIMG\.|formerly catalogued\b|catalogued until\b)", re.IGNORECASE)

def public_alt_names(s):
    segs = [seg.strip() for seg in s.split(";")]
    return "; ".join(seg for seg in segs if seg and not BOOKKEEPING_ALT.match(seg))

def html_escape(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
             .replace('"', "&quot;"))

def notes_html(s):
    return re.sub(r"\*([^*]+)\*", r"<em>\1</em>", html_escape(s))

def notes_plain(s):
    return re.sub(r"\*([^*]+)\*", r"\1", s)

def split_name(name):
    # Split off the final balanced parenthetical as the French name; handles
    # nested parentheses like "House 83 (formerly 91) (Maison 83 (ex-91))".
    if name.endswith(")"):
        depth = 0
        for i in range(len(name) - 1, -1, -1):
            if name[i] == ")":
                depth += 1
            elif name[i] == "(":
                depth -= 1
                if depth == 0:
                    return name[:i].strip(), name[i + 1:-1].strip()
    return name, ""

# v16 stores editorial review flags in a few "House Name" cells; they start
# with an imperative and always sit beside a filled "French Name".
EDITORIAL_NAME = re.compile(r"(?:Drop|Flag|Reconsider|Qualify)\b")
FR_POSITIONAL = re.compile(
    r"(nord|sud)-(ouest|est) quartier, (\d+)(?:e|ère|re) rangée(?:, position (\d+))?")

def english_from_french(fr):
    # Rebuild the neutral English positional name ("House NW Quarter Row 2
    # Position 1") from the French positional name when the English cell
    # holds an editorial flag instead of a name.
    m = FR_POSITIONAL.search(fr)
    if not m: return ""
    quad = {"nord": "N", "sud": "S"}[m.group(1)] + {"ouest": "W", "est": "E"}[m.group(2)]
    s = "House %s Quarter Row %s" % (quad, m.group(3))
    if m.group(4): s += " Position %s" % m.group(4)
    return s

def names(raw, fr_col):
    # -> (name, name_en, name_fr)
    if fr_col:
        fr = fr_col
        if EDITORIAL_NAME.match(raw):
            en = english_from_french(fr_col) or fr_col
        else:
            base, emb = split_name(raw)
            # A trailing "(Maison ...)" duplicates the French Name column;
            # strip it. Other trailing parentheticals are English glosses
            # ("(Philadelphi)", "(Jardinières)") and stay in name_en.
            en = base if re.match(r"(?i)maison\b", emb) else raw
    else:
        en, fr = split_name(raw)
        # Only treat the peeled parenthetical as French when it reads like a
        # French house name; otherwise it is an English gloss or numbering
        # note ("(Insula 24)", "(Lohmann numbering)") and stays in name_en.
        if fr and not re.match(r"(?i)(maison|habitat|grande|petite|villa|demeure|la|le|les|entrepôt)\b", fr):
            en, fr = raw, ""
    name = "%s (%s)" % (en, fr) if fr else en
    return name, en, fr

QUAD_TOKEN = re.compile(r"(E-)?(NW|NE|SW|SE)\b")

def quadrant(qraw, gid):
    # The Grid ID is authoritative for the published quadrant/zone so the
    # catalog card never contradicts the ID the legend teaches readers to
    # decode. v16 Quadrant cells carry corrections pending a grid-ID
    # migration (see CHANGELOG); until the IDs are re-keyed, the cell token
    # is used only where the Grid ID itself is unlocated (TIMG.UNK.*).
    m = re.match(r"TIMG\.((?:E-)?(?:NW|NE|SW|SE))\.", gid)
    if m: return m.group(1)
    m = QUAD_TOKEN.match(qraw)
    if m: return (m.group(1) or "") + m.group(2)
    return "UNK"

def zone(q):
    if q in ("NW","NE","SW","SE"): return "Intramural " + q
    if q.startswith("E-"): return "Extramural " + q[2:]
    return "Unlocated"

def type_class(bt):
    t = bt.lower()
    if "elite" in t or "flamen" in t: return "Elite house"
    if "collective" in t or "warehouse" in t or "mixed-use" in t: return "Mixed-use / other"
    if "block" in t or "insula" in t: return "Residential block"
    if "isolated" in t: return "Freestanding house"
    if "house" in t or "residential" in t: return "House"
    return "Uncertain"


STATUS_MAP = {
    "not started": "pending",
    "in progress": "pending",
    "drawn in QGIS": "drawn",
    "analyzed post-drawing": "interpreted",
    "analysed post-drawing": "interpreted",
    "space syntax in progress": "interpreted",
    "completed": "interpreted",
    # known only from an excavator's inference, with nothing of it left to draw
    # (TIMG.NE.I7.H1, the block under the library)
    "not drawn": "notdrawable",
}

def stage_of(part):
    # Tracker stages map onto the site vocabulary; any later tracker stage
    # ending "finished" publishes as interpreted, the furthest public stage.
    if part in STATUS_MAP:
        return STATUS_MAP[part]
    if part.endswith("finished"):
        return "interpreted"
    return None

# Working tags in the tracker that are not listed above are never published;
# the site vocabulary stops at "interpreted".
STAGE_ORDER = ["pending", "notdrawable", "drawn", "interpreted"]

def analysis_status(status_cell, gid, level=""):
    # The Status cell may hold several comma-separated stages ("drawn in QGIS,
    # analyzed post-drawing"); the furthest stage reached is published. The csv
    # overlay can only move a house forward, so a site-side update is not lost
    # when the sheet lags behind. "interpreted" needs an analysis card in
    # analysis_data.json and an Analysis Level other than "light": a light pass
    # (counts only, no space syntax) publishes as drawn.
    stages = [st for st in (stage_of(p.strip()) for p in status_cell.split(",")) if st]
    if gid in ANALYSIS_STATUS:
        v = ANALYSIS_STATUS[gid]
        # any value beyond the public vocabulary publishes as interpreted
        stages.append(v if v in STAGE_ORDER else "interpreted")
    if not stages:
        return "pending"
    stage = max(stages, key=STAGE_ORDER.index)
    if stage == "interpreted" and (level.lower() == "light" or gid not in ANALYSIS_DATA):
        stage = "drawn"
    return stage

VSTATUS = {
    "VERIFIED": "verified",
    "PARTIALLY VERIFIED": "partial",
    "NEEDS REVIEW": "review",
    "UNVERIFIED": "review",  # site badge vocabulary has no fourth value
}

def verification_status(v):
    key = clean(v).upper()
    if not key:
        return "review"
    if key not in VSTATUS:
        raise ValueError(f"Unexpected Verification Status: {v!r}")
    return VSTATUS[key]

def area_m2(raw, footprint_m2):
    m = re.search(r"~?\s*([\d][\d\s.,]*)\s*m²", raw) if raw else None
    if m:
        n = m.group(1).replace(" ", "").replace(",", "")
        try: return round(float(n))
        except ValueError: pass
    if isinstance(footprint_m2, (int, float)):
        return round(footprint_m2)
    return None

# Verification status lives in the HOUSES sheet when the working copy is
# exported; the committee copy keeps it in the separate changelog workbook. When
# the column is absent, the values already published in the output file carry
# over, and houses new to the catalog start as "review". The same carry-over
# applies to the other columns the current sheet no longer has.
PREVIOUS = {}
if os.path.exists(OUT):
    with open(OUT, encoding="utf-8") as f:
        for h in json.load(f).get("houses", []):
            PREVIOUS[h["grid_id"]] = h
PREVIOUS_VSTATUS = {g: h.get("verification_status", "review") for g, h in PREVIOUS.items()}

def carried(row, col, gid, field):
    # Column value when the sheet has the column, else the published value.
    if col in row:
        return clean(row[col])
    return PREVIOUS.get(gid, {}).get(field, "")

_ov_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public_overrides.json")
PUBLIC_OVERRIDES = json.load(open(_ov_path, encoding="utf-8")) if os.path.exists(_ov_path) else {}

wb = openpyxl.load_workbook(XLSX, data_only=True)
ws = wb["HOUSES"]
# Header cells are normalised so stray spaces or line breaks in a header
# ("House Name           (in English)") do not hide a column.
hdr = [" ".join(str(c.value).split()) if c.value is not None else None for c in ws[HEADER_ROW]]
houses = []
for r in ws.iter_rows(min_row=HEADER_ROW + 1):
    row = dict(zip(hdr, [c.value for c in r]))
    if not any(v not in (None, "") for v in row.values()): continue
    gid = clean(row["Grid ID"])
    if gid in RETIRED_IDS: continue
    name, en, fr = names(clean(row.get("House Name (in English)") or row.get("House Name")), clean(row["French Name"]))
    q = quadrant(clean(row["Quadrant"]), gid)
    ar = clean(row["Approx. Area"]) or clean(row["Footprint L x W (m)"])
    houses.append({
        "grid_id": gid,
        "name": name,
        "name_en": en,
        "name_fr": fr,
        "alternate_names": public_alt_names(clean(row["Alternate Names & Numbers"])),
        "quadrant": q,
        "zone": zone(q),
        "building_type": clean(row["Building Type"]),
        "type_class": type_class(clean(row["Building Type"])),
        "confidence": clean(row["Confidence"]).lower(),
        "mapping_confidence": clean(row["Mapping Confidence"]).lower() or "pending",
        "verification_status": (verification_status(row["Verification Status"])
                                if "Verification Status" in row
                                else PREVIOUS_VSTATUS.get(gid, "review")),
        "analysis_status": analysis_status(clean(row.get("Status")), gid, clean(row.get("Analysis Level"))),
        "area_raw": ar,
        "area_m2": area_m2(ar, row["Footprint m2"]),
        "first_published_by": clean_citation(clean(row["First Published By"])),
        "earliest_source": clean_citation(carried(row, "Earliest Source Consulted", gid, "earliest_source")),
        "key_references": clean(row["Key References"]),
        # only the identifier is exported; the reasoning stays in the database
        "possible_duplicate_of": (re.match(r"TIMG\.[\w.\-]+", carried(row, "Possible Duplicate Of", gid, "possible_duplicate_of")) or [""])[0],
        "notes": strip_editorial_tags(clean(row["Notes"])),
    })
    h = houses[-1]
    h["sample"] = h["grid_id"] in SAMPLE_IDS
    if not h["sample"]:
        h["notes"] = ""
        h["key_references"] = ""
    if h["grid_id"] in PUBLIC_NOTES:
        h["notes"] = PUBLIC_NOTES[h["grid_id"]]
    for k in ("name", "name_en", "name_fr", "alternate_names", "first_published_by",
              "earliest_source", "key_references", "notes", "area_raw", "building_type"):
        h[k] = strip_work_dates(h[k])
    marked = mark_italics(h["notes"])
    h["notes"] = notes_plain(marked)      # plain text: previews, search, grid viewer
    h["notes_html"] = notes_html(marked)  # escaped, with <em> for non-English words
    # internal flags never reach the site
    h["first_published_by"] = re.sub(r"\s*[A-Z]{3} TO [A-Z]+[^.;]*[.;]?", "", h["first_published_by"]).strip()

    # Published wording that differs from the sheet's own (title-case names,
    # English glosses, fuller citations) is kept in public_overrides.json. An
    # override applies only while the sheet still holds the value it was made
    # against, so any later change to the sheet cell wins.
    for k, ov in PUBLIC_OVERRIDES.get(h["grid_id"], {}).items():
        if h.get(k) == ov["sheet"]:
            h[k] = ov["site"]

    if h["grid_id"] in ANALYSIS_DATA:
        a = strip_dates_deep(dict(ANALYSIS_DATA[h["grid_id"]]))
        summary = mark_italics(a["summary"])
        a["summary_html"] = notes_html(summary)
        a["summary"] = notes_plain(summary)
        if a.get("spaces_note"):
            a["spaces_note_html"] = notes_html(mark_italics(a["spaces_note"]))
        h["analysis"] = a

houses.sort(key=lambda h: h["grid_id"])
m = re.search(r"(\d{4}-\d{2}-\d{2})", os.path.basename(XLSX))
generated = m.group(1) if m else datetime.date.today().isoformat()
# no catalog total in the output; the site never prints it
out = {"generated": generated, "houses": houses}
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print("wrote", OUT)
import collections
print("type_class:", dict(collections.Counter(h["type_class"] for h in houses)))
print("zones:", dict(collections.Counter(h["zone"] for h in houses)))
print("areas parsed:", sum(1 for h in houses if h["area_m2"]))
print("full records (sample):", sum(1 for h in houses if h["sample"]))
