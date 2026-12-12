"""Refresh the dated storefront snapshots used by the patient directory."""
import csv
import io
import json
import re
import sys
from datetime import date, datetime
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import Request, urlopen

import pdfplumber
from bs4 import BeautifulSoup

DATA = Path(__file__).resolve().parents[1] / "src/data/directory"
SOURCES = {
    "CT": "https://data.ct.gov/resource/42yd-3x3d.csv?$limit=50000",
    "RI": "https://ccc.ri.gov/cannabis-office/compassion-centers/licensed-compassion-centers",
    "DE": "https://omc.delaware.gov/dispensaries/",
    "OH": "https://maps.ohio.gov/arcgis/rest/services/Hosted/Geocoded_Dispensaries_/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json",
    "NJ": "https://data.nj.gov/resource/p3ry-ipie.csv?$limit=50000",
    "PA": "https://www.pa.gov/agencies/health/programs/medical-marijuana/dispensaries",
    "MI": "https://jarscannabis.com/mi",
    "CO": "https://livwell.com/locations",
    "CA": "https://goembarc.com/locations",
}


def fetch(url):
    with urlopen(Request(url, headers={"User-Agent": "USRoute420 directory updater/1.0"}), timeout=60) as response:
        return response.read()


def pennsylvania(page):
    link = next(a for a in page.select("a[href]") if "with product" in a.get_text(" ", strip=True).lower())
    url = urljoin(SOURCES["PA"], link["href"])
    records = []
    dates = set()
    with pdfplumber.open(io.BytesIO(fetch(url))) as pdf:
        for page in pdf.pages:
            grid = page.find_table()
            table = grid.extract()
            header = table[0]
            if header[3:8] != ["Dispensary name", "Address", "City", "State", "Zip Code"]:
                raise ValueError("Unexpected Pennsylvania report columns")
            stamp = re.search(r'\d+/\d+/\d{4}', header[2]).group()
            dates.add(datetime.strptime(stamp, "%m/%d/%Y").date().isoformat())
            for row, geometry in zip(table[1:], grid.rows[1:]):
                status = (row[2] or "").strip().lower()
                if status == "no":
                    continue
                if status != "yes" or row[6] != "Pennsylvania":
                    raise ValueError("Unrecognized product availability row")
                # Long names can extend through the cell border. Preserve the
                # PDF drawing order and split at the start of each printed field.
                chars = [c for c in page.chars if geometry.bbox[1] <= c["top"] < geometry.bbox[3]]
                starts = []
                for cell in geometry.cells[3:7]:
                    near = [(i, c) for i, c in enumerate(chars) if 1.0 <= c["x0"] - cell[0] <= 1.7]
                    if not near:
                        raise ValueError(f"Missing PDF field for {row[3]}")
                    starts.append(near[-1][0])
                fields = ["".join(c["text"] for c in chars[i:j]).strip() for i, j in zip(starts, starts[1:])]
                name, address, city = fields
                if not name or not re.match(r"^\d", address) or not city:
                    raise ValueError(f"Uncertain address for {row[3]}: {fields}")
                records.append(dict(name=name, address=address, city=city, zip=row[7], source=url))
    if len(dates) != 1:
        raise ValueError("Inconsistent report dates")
    return dates.pop(), records


def street_parts(address, state):
    region = {"CA": "CA", "MI": "(?:Michigan|MI)"}[state]
    match = re.fullmatch(rf"(.+),\s*([^,]+),\s*{region}\s+(\d{{5}})(?:,\s*(?:USA|United States))?", address)
    if not match:
        raise ValueError(f"Unrecognized street address: {address}")
    return dict(zip=match[3], city=match[2], address=match[1])


def operator_rows(page, state):
    if state == "MI":
        for link in page.select('h3 > a[href^="/mi/"]'):
            address = link.parent.find_next_sibling("p").get_text(" ", strip=True)
            yield dict(name=link.get_text(strip=True), source=urljoin(SOURCES[state], link["href"]), **street_parts(address, state))
    elif state == "CA":
        for card in page.select("#available-locations article"):
            link = card.select_one('a[href^="/location/"]')
            yield dict(name=card.h3.get_text(strip=True), source=urljoin(SOURCES[state], link["href"]),
                       **street_parts(card.address.get_text(" ", strip=True), state))
    elif state == "CO":
        for script in page.select('script[type="application/ld+json"]'):
            data = json.loads(script.get_text())
            if data.get("@type") != "ItemList":
                continue
            for entry in data["itemListElement"]:
                store = entry["item"]
                addr = store["address"]
                if store["@type"] == "Store" and addr["addressRegion"] == state:
                    yield dict(name=store["name"], address=addr["streetAddress"], city=addr["addressLocality"],
                               zip=addr["postalCode"], source=store["url"])


def state_directory(state, raw):
    if state == "CT":
        for record in csv.DictReader(io.StringIO(raw.decode("utf-8-sig"))):
            name = record["dba"] or record["business"]
            yield dict(name=f"{name} — {record['type']}", address=record["street"],
                       city=record["city"].title(), zip=record["zipcode"].split("-")[0],
                       source="https://data.ct.gov/d/42yd-3x3d")
        return

    if state == "DE":
        page = BeautifulSoup(raw, "html.parser")
        for pin in page.select("p i.fa-map-pin"):
            address, city, region = str(pin.next_sibling).strip().rsplit(",", 2)
            zipcode = re.fullmatch(r"DE (\d{5})", region.strip())[1]
            source = SOURCES[state]
            if (address.strip(), city.strip(), zipcode) == ("800 Ogletown Rd", "Newark", "19911"):
                zipcode, source = "19711", "https://freshcannabis.co/locations/"
            yield dict(name=pin.parent.a.get_text(" ", strip=True), address=address.strip(),
                       city=city.strip(), zip=zipcode, source=source)
        return

    if state == "RI":
        page = BeautifulSoup(raw, "html.parser")
        for row in page.select("table tr"):
            cells = [c.get_text(" ", strip=True) for c in row.select("td")]
            if not cells or not cells[0].startswith("MMP CC"):
                continue
            address = re.fullmatch(r"(.+?)[, ]+(Providence|Portsmouth|Warwick|Exeter|Central Falls|Pawtucket|Foster|Woonsocket),? RI (\d{5})", cells[2])
            if not address:
                raise ValueError(f"Review Rhode Island address: {cells[2]}")
            street, city, zipcode = address.groups()
            source = SOURCES[state]
            if (street, city, zipcode) == ("1136 Lonsdale Avenue", "Central Falls", "02806"):
                zipcode, source = "02863", "https://auracannaco.com/contact/"
            yield dict(name=cells[1], address=street, city=city, zip=zipcode, source=source)
        return

    if state == "OH":
        data = json.loads(raw)
        if data.get("exceededTransferLimit"):
            raise ValueError("Incomplete Ohio source response")
        for feature in data["features"]:
            r = feature["attributes"]
            if r["user_lic_1"] == "Active":
                yield dict(name=r["user_dispe"] or r["user_busin"], address=r["user_stree"],
                           city=r["user_city"], zip=str(r["user_zip"]), source=SOURCES[state].split("/query?")[0])
        return

    stores = {}
    for r in csv.DictReader(io.StringIO(raw.decode("utf-8-sig"))):
        address = r["address"].split(" (")[0].strip()
        match = re.fullmatch(r"(.+),\s*([^,]+),\s*NJ\s+(\d{5})(?:-\d{4})?(?:, USA)?", address)
        if not match:
            print(f"Skipping incomplete NJ address: {r['name']} — {address}", file=sys.stderr)
            continue
        street, city, zipcode = match.groups()
        key = (street.strip().casefold(), zipcode)
        if key not in stores:
            stores[key] = dict(name=r["name"], address=street.strip(), city=city.strip(), zip=zipcode,
                               source="https://www.nj.gov/cannabis/dispensaries/find/")
        store = stores[key]
        types = store.setdefault("types", [])
        if r["type"] not in types:
            types.append(r["type"])
    for store in stores.values():
        store["name"] += " — " + " / ".join(store.pop("types"))
        yield store


def refresh(state):
    raw = fetch(SOURCES[state])
    stamp = date.today().isoformat()
    if state in {"CT", "RI", "DE", "OH", "NJ"}:
        rows = list(state_directory(state, raw))
    else:
        page = BeautifulSoup(raw, "html.parser")
        if state == "PA":
            stamp, rows = pennsylvania(page)
        else:
            rows = list(operator_rows(page, state))
    path = DATA / f"{state}.json"
    previous = json.loads(path.read_text()) if path.exists() else {"rows": [], "asOf": ""}
    for row in rows:
        for key in row:
            row[key] = " ".join(row[key].split())
        if not all(row.values()) or not re.fullmatch(r'\d{5}', row["zip"]) or not row["source"].startswith("https://"):
            raise ValueError("Incomplete storefront")
    rows.sort(key=lambda row: (row["city"], row["address"], row["name"]))
    keys = {(r["zip"], r["address"].casefold(), r["name"].casefold()) for r in rows}
    if len(keys) != len(rows) or not rows or len(rows) < len(previous["rows"]) * .8 or stamp < previous["asOf"]:
        raise ValueError("Source empty, duplicated, older or substantially smaller; keeping prior snapshot")
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(dict(asOf=stamp, rows=rows), indent=2, ensure_ascii=False) + "\n")
    tmp.replace(path)
    print(f"{state}: {len(rows)} storefronts, {stamp}")


def export_csv():
    export = DATA / "storefronts.csv"
    with export.open("w", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=["state", "name", "address", "city", "zip", "evidence", "asOf", "source"])
        writer.writeheader()
        reviewed = json.loads((DATA / "reviewed.json").read_text())
        for state in [*SOURCES, "UT", "VT", "MA", "TX", "SD", "NM", "OK", "OR", "WA"]:
            file = DATA / f"{state}.json"
            if file.exists():
                data = json.loads(file.read_text())
                evidence = "State reported product available" if state == "PA" else "Listed by operator"
                if state in {"UT", "VT", "MA"}:
                    evidence = "Medical access directory snapshot"
                if state == "TX":
                    evidence = "Operator prescription pickup directory snapshot"
                if state in {"NM", "OK", "OR", "WA"}:
                    evidence = "CTU retailer directory; operation unconfirmed"
                if state in {"CT", "RI", "DE", "OH", "NJ"}:
                    evidence = "State dispensary directory"
                writer.writerows(dict(row, state=state, evidence=evidence, asOf=data["asOf"]) for row in data["rows"])
                imported = {(row["zip"], row["address"].strip().lower()) for row in data["rows"]}
                for row in reviewed:
                    if row["state"] == state and (row["zip"], row["address"].strip().lower()) not in imported:
                        writer.writerow(dict(row, evidence="Operator address manually reviewed"))


if __name__ == "__main__":
    errors = []
    for state in SOURCES:
        try:
            refresh(state)
        except Exception as exc:
            errors.append(f"{state}: {exc}")
    export_csv()
    if errors:
        sys.exit("\n".join(errors))
