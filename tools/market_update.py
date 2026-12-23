#!/usr/bin/env python3
"""Daily update of the market page (zh/id/en market-pricing.html).

Public page shows only Indonesian prices:
  - official: Ministry of Trade CPO reference price (HR), kept in assets/data/market.json (updated monthly)
  - auction: KPBN INACOM tender results for CPO and palm kernel (daily, as reported by Palm Oil Magazine)
  - estimate: Indonesian CPO export parity (FOB) worked out from several public inputs

Exchange (futures) prices are never written to the public page or to the repo.
With --internal FILE.csv the script also appends every number it read (GAPKI daily table,
ICDX settlements) to a private CSV kept outside the repo.

Usage: python3 tools/market_update.py [--site DIR] [--internal FILE.csv]
If a source cannot be read, the last values are kept and their dates stay as they were.
"""
import argparse, csv, datetime as dt, html, json, os, re, sys, urllib.request

UA = "Mozilla/5.0 (compatible; dingsun-market/1.0; +https://dingsuntech.com)"
POM_FEED = "https://palmoilmagazine.com/cpo-price/feed/"
GAPKI_FEED = "https://gapki.id/en/feed/"
ICDX_API = "https://www.icdx.co.id/cms/api/table-price-physical/get"
PORT_USD = 15  # port and handling, assumption shown on the page
MON = {m: i for i, m in enumerate(["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}


def get(url, data=None, headers=None):
    h = {"User-Agent": UA}
    h.update(headers or {})
    req = urllib.request.Request(url, data=data, headers=h)
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8", "replace")


def text_of(fragment):
    t = re.sub(r"<[^>]+>", " | ", fragment)
    return re.sub(r"\s+", " ", html.unescape(t))


def num_id(s):
    """'15.350' or '15,350' -> 15350.0 ; '1.066,25' -> 1066.25"""
    s = s.strip()
    if re.fullmatch(r"\d{1,3}(\.\d{3})+(,\d+)?", s):
        return float(s.replace(".", "").replace(",", "."))
    if re.fullmatch(r"\d{1,3}(,\d{3})+(\.\d+)?", s):
        return float(s.replace(",", ""))
    return float(s.replace(",", "."))


def items(feed):
    out = []
    for it in feed.split("<item>")[1:]:
        title = html.unescape(re.search(r"<title>(.*?)</title>", it, re.S).group(1))
        link = re.search(r"<link>(.*?)</link>", it, re.S).group(1).strip()
        pub = re.search(r"<pubDate>(.*?)</pubDate>", it, re.S).group(1)
        c = re.search(r"<content:encoded><!\[CDATA\[(.*?)\]\]>", it, re.S)
        out.append((title, link, pub, c.group(1) if c else ""))
    return out


def tender_date(title, pub):
    pubd = dt.datetime.strptime(pub[5:16], "%d %b %Y").date()
    m = re.search(r"\((?:[A-Za-z]+,?\s)?([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})(?:,\s*(\d{4}))?\)", title) or \
        re.search(r"on\s+(?:[A-Za-z]+,?\s+)?\(?([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})(?:,\s*(\d{4}))?", title)
    if m and m.group(1).lower() in MON:
        y = int(m.group(3)) if m.group(3) else pubd.year - (1 if MON[m.group(1).lower()] > pubd.month else 0)
        return dt.date(y, MON[m.group(1).lower()], int(m.group(2)))
    return pubd - dt.timedelta(days=1)


def rows(section_text):
    """'Franco Dumai 15,600 CTI, AGM FOB Talang Duku 15,340 AGM' -> [(place, price, remark)]"""
    out = []
    for m in re.finditer(r"([A-Z][A-Za-z .\-/]+?)\s*\|?\s*([\d.,]{5,7})\s*\|?\s*([A-Z]{2,4}(?:,\s*[A-Z]{2,4})*)?(?=\s|\||$)", section_text):
        place = m.group(1).strip(" |")
        if place.lower().startswith(("delivery", "price", "remarks", "note")):
            continue
        try:
            out.append((place, num_id(m.group(2)), (m.group(3) or "").strip()))
        except ValueError:
            pass
    return out


def tables_with_context(h):
    """[(text before the table, [[cell, ...], ...]), ...]"""
    out, pos = [], 0
    for m in re.finditer(r"<table.*?</table>", h, re.S):
        before = text_of(h[pos:m.start()])[-200:]
        rows = []
        for tr in re.findall(r"<tr.*?</tr>", m.group(0), re.S):
            rows.append([re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", c))).strip()
                         for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", tr, re.S)])
        out.append((before, rows))
        pos = m.end()
    return out


def read_kpbn():
    for title, link, pub, content in items(get(POM_FEED)):
        if "kpbn" not in title.lower():
            continue
        got = {"cpo": [], "pk": []}
        for before, rows in tables_with_context(content):
            kind = "pk" if "Palm Kernel" in before else "cpo" if "Crude Palm Oil" in before else None
            if not kind or not rows or "Delivery" not in " ".join(rows[0]):
                continue
            for r in rows[1:]:
                if len(r) >= 2 and re.fullmatch(r"[\d.,]+", r[1]):
                    got[kind].append((r[0], num_id(r[1]), r[2] if len(r) > 2 else ""))
        if got["cpo"] or got["pk"]:
            return {"date": tender_date(title, pub).isoformat(), "url": link, **got}
    raise RuntimeError("no KPBN tender table in feed")


def pick(rs):
    """Best sold price; if everything was withdrawn, the asking price and the highest bid."""
    sold = [r for r in rs if "WD" not in r[2] and not r[0].lower().startswith("highest")]
    bids = [r for r in rs if r[0].lower().startswith("highest")]
    if sold:
        best = max(sold, key=lambda r: r[1])
        return {"status": "sold", "price": best[1], "place": best[0]}
    if rs:
        ask = [r for r in rs if not r[0].lower().startswith("highest")]
        return {"status": "withdrawn", "price": ask[0][1] if ask else None, "place": ask[0][0] if ask else "",
                "bid": bids[0][1] if bids else None}
    return None


GAPKI_ROWS = [("cbot_soybean_uscents_bu", "CBOT soybean"), ("cbot_soyoil_uscents_lb", "Soy oil"),
              ("rotterdam_cpo_cif_usd_t", "cif Rott"), ("rbd_olein_fob_my_usd_t", "RBD Olein"),
              ("bmd_cpo_myr_t", "(MDEX)"), ("icdx_cpo_idr_kg", "(ICDX)"), ("jfx_ole_idr_kg", "(JFX)"),
              ("kpbn_cpo_idr_kg", "KPB Nusantara")]


def read_gapki():
    for title, link, pub, content in items(get(GAPKI_FEED)):
        if "commodity price position" not in title.lower():
            continue
        lines = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", x))).strip()
                 for x in re.split(r"<br\s*/?>|</p>", content)]
        d = re.search(r"Date\s+([A-Z][a-z]+ \d{1,2}, \d{4})", " ".join(lines))
        day = dt.datetime.strptime(d.group(1), "%B %d, %Y").date() if d else None
        raw, fx = {}, None
        for ln in lines:
            clean = re.sub(r"\(\d{1,2} [A-Za-z]+.?\)", " ", ln)
            m = re.search(r"IDR\s*=\s*([\d.,]+)", clean)
            if m:
                fx = num_id(m.group(1))
                continue
            for key, label in GAPKI_ROWS:
                if label in ln:
                    u = list(re.finditer(r"US ?Cents|US\$|MYR|IDR", clean))
                    vals = re.findall(r"\d[\d.,]*", clean[u[-1].end():]) if u else []
                    raw[key] = num_id(vals[-1]) if vals else None
        return {"date": day.isoformat() if day else None, "url": link, "usd_idr": fx, "raw": raw}
    raise RuntimeError("no GAPKI daily table in feed")


def read_icdx(today):
    out = {}
    for prod in ("CPOTR", "OLEINTR"):
        body = json.dumps({"orderBy": {"field": "date", "type": "asc"}, "filters": [
            {"key": "product", "value": prod},
            {"key": "MONTH(date) = ?", "value": today.month, "type": "raw_equal"},
            {"key": "YEAR(date) = ?", "value": today.year, "type": "raw_equal"}]}).encode()
        d = json.loads(get(ICDX_API, body, {"Content-Type": "application/json"}))["data"]
        d = [x for x in d if x.get("SettlementPrice")]
        if d:
            last = d[-1]["date"]
            x = [r for r in d if r["date"] == last][0]  # nearest contract on the latest day
            out[prod] = {"date": x["date"], "contract": x["Contract"], "settlement": float(x["SettlementPrice"])}
    return out


def derive(m):
    """Cost-plus estimates for by-products (multiple sources, not quotes)."""
    P, a = m.get("derive"), m.get("auction") or {}
    cpo = (a.get("cpo") or {}).get("price") if (a.get("cpo") or {}).get("status") == "sold" else None
    fx = (m.get("estimate") or {}).get("usd_idr")
    if not P or not fx:
        return None
    pks = P["hba_usd_t"] * P["pks_kcal"] / P["hba_kcal"] * fx / 1000           # Rp/kg, energy equivalent of coal
    need = (P["tbs_idr_kg"] + P["mill_cost_idr_kg_tbs"]) * (1 + P["mill_margin"])  # Rp per kg TBS
    x = (need - P["shell"] * pks) / (P["oer"] + P["ker"] * P["pk_cpo_ratio"])     # mill-side CPO
    out = {"date": a.get("date"), "cpo_mill": x, "pk": x * P["pk_cpo_ratio"], "pks": pks}
    if cpo:
        need_r = (cpo + P["refine_cost_idr_kg"]) * (1 + P["refine_margin"])
        w = sum(P["yield"][k] * P["ratio"][k] for k in P["yield"])
        y = need_r / w
        for k in P["yield"]:
            out[k] = y * P["ratio"][k]
    return {k: (round(v) if isinstance(v, float) else v) for k, v in out.items()}


# ---------------- rendering ----------------
def idr(v, lang):
    s = f"{v:,.0f}"
    return s.replace(",", ".") if lang == "id" else s


def usd(v, lang):
    s = f"{v:,.0f}"
    return s.replace(",", ".") if lang == "id" else s


def dstr(iso, lang):
    d = dt.date.fromisoformat(iso)
    if lang == "zh":
        return f"{d.year} 年 {d.month} 月 {d.day} 日"
    if lang == "id":
        bl = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"]
        return f"{d.day} {bl[d.month - 1]} {d.year}"
    return d.strftime("%-d %b %Y")


def per_ton_zh(idr_kg):
    juta = idr_kg * 1000 / 1e6
    return f"每吨 {juta:.1f} 条，约 {round(idr_kg * 1000 / 2600, -2):,.0f} 元"


T = {
    "zh": {"chk": "自动检查：每个工作日两次 · 最近一次 {t}（雅加达时间）· 每个数字后面写着它自己的日期", "h_ref": "市场参考", "ref_note": "多方参考，不是报价，未成交", "h_off": "官方价", "h_auc": "INACOM 拍卖价", "h_est": "参考估算",
           "hr": "印尼贸易部 CPO 参考价 (HR)", "cpo": "KPBN INACOM 拍卖 · CPO", "pk": "KPBN INACOM 拍卖 · 棕榈仁 (PK)",
           "par": "印尼 CPO 出口平价（离岸估算）", "kg": "盾/公斤", "t": "美元/吨",
           "wd": "流拍，卖方要价", "bid": "最高出价", "src_auc": "来源：KPBN INACOM 拍卖结果（转引 Palm Oil Magazine）",
           "est_note": "估算，不是报价 · 多方参考", "asof": "数据截至",
           "h_der": "副产品推算参考价", "der_note": "多方参考，估算，不是报价",
           "d_pk": "棕榈仁 PK", "d_pks": "棕榈壳 PKS", "d_olein": "RBD 棕榈液油", "d_stearin": "RBD 棕榈硬脂", "d_pfad": "PFAD 脂肪酸馏出物", "pfad_usd": "约 {u} 美元/吨 FOB · 参考价，以确认为准",
           "der_fine": "推算方法：从政府公布的鲜果串收购价出发，加上工厂加工成本和合理利润，按出油率、出仁率、出壳率分摊到各产品；精炼产品从 CPO 拍卖价出发，加精炼成本和利润，按得率分摊；棕榈壳按煤炭参考价折算热值。",
           "fine": "官方价来自印尼贸易部，每月初更新；拍卖价是 KPBN INACOM 当日拍卖结果，不含增值税，每个工作日更新；参考估算由国内拍卖价加出口税、出口专项基金和港口费（假设每吨 15 美元）推算，多方参考，不是报价，不能作为结算依据。DINGSUN 不在本站报价。"},
    "id": {"chk": "Pemeriksaan otomatis: dua kali setiap hari kerja · terakhir {t} WIB · setiap angka mencantumkan tanggalnya sendiri", "h_ref": "Acuan pasar", "ref_note": "Berbagai sumber, bukan penawaran, belum transaksi", "h_off": "Harga resmi", "h_auc": "Harga lelang INACOM", "h_est": "Estimasi acuan",
           "hr": "Harga Referensi CPO (Kemendag)", "cpo": "Lelang KPBN INACOM · CPO", "pk": "Lelang KPBN INACOM · Inti sawit (PK)",
           "par": "Paritas ekspor CPO Indonesia (estimasi FOB)", "kg": "Rp/kg", "t": "US$/MT",
           "wd": "Withdraw, harga penawaran", "bid": "penawaran tertinggi", "src_auc": "Sumber: hasil lelang KPBN INACOM (dikutip dari Palm Oil Magazine)",
           "est_note": "Estimasi, bukan penawaran · berbagai sumber", "asof": "Data per",
           "h_der": "Estimasi harga produk turunan", "der_note": "Berbagai sumber, estimasi, bukan penawaran",
           "d_pk": "Inti sawit (PK)", "d_pks": "Cangkang sawit (PKS)", "d_olein": "RBD Olein", "d_stearin": "RBD Stearin", "d_pfad": "PFAD", "pfad_usd": "≈ US${u}/ton FOB · harga acuan, final setelah konfirmasi",
           "der_fine": "Cara hitung: dari harga TBS yang ditetapkan pemerintah, ditambah biaya olah pabrik dan margin wajar, lalu dibagi ke tiap produk menurut rendemen minyak, inti, dan cangkang; produk rafinasi dihitung dari harga lelang CPO ditambah biaya rafinasi dan margin, dibagi menurut rendemen; cangkang dihitung setara kalori dengan harga batubara acuan.",
           "fine": "Harga resmi dari Kementerian Perdagangan, diperbarui setiap awal bulan; harga lelang adalah hasil lelang harian KPBN INACOM, belum termasuk PPN, diperbarui setiap hari kerja; estimasi acuan dihitung dari harga lelang dalam negeri ditambah bea keluar, pungutan ekspor, dan biaya pelabuhan (asumsi US$15/MT), dari berbagai sumber, bukan penawaran dan tidak dapat dipakai untuk penyelesaian transaksi. DINGSUN tidak memberi penawaran harga di situs ini."},
    "en": {"chk": "Checked automatically twice every working day · last check {t} (Jakarta time) · each figure shows its own date", "h_ref": "Market reference", "ref_note": "Multiple sources, not a quote, not a done deal", "h_off": "Official price", "h_auc": "INACOM auction prices", "h_est": "Reference estimate",
           "hr": "CPO Reference Price (Ministry of Trade)", "cpo": "KPBN INACOM tender · CPO", "pk": "KPBN INACOM tender · Palm kernel (PK)",
           "par": "Indonesian CPO export parity (FOB estimate)", "kg": "IDR/kg", "t": "US$/MT",
           "wd": "Withdrawn, asking price", "bid": "highest bid", "src_auc": "Source: KPBN INACOM tender results (as reported by Palm Oil Magazine)",
           "est_note": "Estimate, not a quote · multiple sources", "asof": "Data as of",
           "h_der": "By-product reference estimates", "der_note": "Multiple sources, estimate, not a quote",
           "d_pk": "Palm kernel (PK)", "d_pks": "Palm kernel shell (PKS)", "d_olein": "RBD palm olein", "d_stearin": "RBD palm stearin", "d_pfad": "PFAD", "pfad_usd": "≈ US${u}/t FOB · reference price, subject to confirmation",
           "der_fine": "Method: start from the government-set fresh fruit bunch price, add mill processing cost and a fair margin, and split by oil, kernel and shell yields; refined products start from the CPO auction price plus refining cost and margin, split by yield; shell is valued at the heat-equivalent of the coal reference price.",
           "fine": "The official price comes from Indonesia's Ministry of Trade and is updated at the start of each month; auction prices are KPBN INACOM's daily tender results, excluding VAT, updated every working day; the reference estimate adds export duty, export levy and port costs (assumed US$15/MT) to the domestic auction price, from multiple sources, and is not a quote or a basis for settlement. DINGSUN does not quote prices on this site."},
}


REF_DAYS = 14  # approved market quotes stay on the page this many days


def card(label, value, unit, sub):
    return f'<div><small>{label}</small><b>{value} <span class="u">{unit}</span></b><small>{sub}</small></div>'


def render(m, lang):
    L = T[lang]
    o = m["official"]
    hr_val = f"{o['value']:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".") if lang == "id" else f"{o['value']:,.2f}"
    hr = card(L["hr"], f"US$ {hr_val}", L["t"].replace("US$/", "/ ").replace("美元/吨", "/ 吨") if False else ("/ 吨" if lang == "zh" else "/ MT"),
              f'<a href="{o["url"]}" target="_blank" rel="noopener">{o["label_" + lang]}</a> · {o["valid_" + lang]}')
    chk = f'<p class="mkchk">{L["chk"].format(t=m["checked"])}</p>' if m.get("checked") else ""
    out = [f'<!--mk-->{chk}<h3 class="mkh">{L["h_off"]}</h3><div class="kpi one">{hr}</div>']
    a = m.get("auction")
    if a:
        cards = []
        for key, lab in (("cpo", L["cpo"]), ("pk", L["pk"])):
            p = a.get(key)
            if not p or p.get("price") is None:
                continue
            if p["status"] == "sold":
                sub = f'{p["place"]} · {dstr(a["date"], lang)}'
                if lang == "zh":
                    sub = f'{per_ton_zh(p["price"])} · {sub}'
                cards.append(card(lab, "Rp " + idr(p["price"], lang), "/ kg" if lang != "zh" else "/ 公斤", sub))
            else:
                bid = f' · {L["bid"]} Rp {idr(p["bid"], lang)}' if p.get("bid") else ""
                cards.append(card(lab, "Rp " + idr(p["price"], lang), "/ kg" if lang != "zh" else "/ 公斤",
                                  f'{L["wd"]}{bid} · {dstr(a["date"], lang)}'))
        if cards:
            out.append(f'<h3 class="mkh">{L["h_auc"]}</h3><div class="kpi two">{"".join(cards)}</div>'
                       f'<p class="fine"><a href="{a["url"]}" target="_blank" rel="noopener">{L["src_auc"]}</a></p>')
    e = m.get("estimate")
    if e:
        out.append(f'<h3 class="mkh">{L["h_est"]}</h3><div class="kpi one">'
                   + card(L["par"], "US$ " + usd(e["parity_usd_t"], lang), "/ 吨" if lang == "zh" else "/ MT",
                          f'{L["est_note"]} · {L["asof"]} {dstr(e["date"], lang)}') + "</div>")
    today = dt.date.today()
    refs = [r for r in m.get("market_ref", []) if r.get("approved")
            and (today - dt.date.fromisoformat(r["date"])).days <= REF_DAYS]
    if refs:
        cards = []
        for r in refs:
            sub = f'{r["terms_" + lang]} · {dstr(r["date"], lang)} · {L["ref_note"]}'
            cards.append(card(r["product_" + lang], r["price"], r["unit_" + lang], sub))
        out.append(f'<h3 class="mkh">{L["h_ref"]}</h3><div class="kpi two">{"".join(cards)}</div>')
    dv = m.get("derived")
    if dv:
        cards = []
        for k in ("pk", "pks", "olein", "stearin", "pfad"):
            if dv.get(k):
                sub = (per_ton_zh(dv[k]) + " · " if lang == "zh" else "") + L["der_note"]
                fx = (m.get("estimate") or {}).get("usd_idr")
                if k == "pfad" and fx:
                    sub = L["pfad_usd"].format(u=f"{round(dv[k] * 1000 / fx / 10) * 10:,}")
                cards.append(card(L["d_" + k], "Rp " + idr(dv[k], lang), "/ 公斤" if lang == "zh" else "/ kg", sub))
        out.append(f'<h3 class="mkh">{L["h_der"]}</h3><div class="kpi two">{"".join(cards)}</div>'
                   f'<p class="fine">{L["der_fine"]} {L["asof"]} {dstr(dv["date"], lang)}{"。" if lang == "zh" else "."}</p>')
    out.append(f'<p class="fine">{L["fine"]}</p><!--/mk-->')
    return "".join(out)


def write_pages(site, m):
    for lang in ("zh", "id", "en"):
        f = os.path.join(site, lang, "market-pricing.html")
        s = open(f, encoding="utf-8").read()
        block = render(m, lang)
        if "<!--mk-->" in s:
            s2 = re.sub(r"<!--mk-->.*?<!--/mk-->", lambda _: block, s, count=1, flags=re.S)
        else:
            s2, n = re.subn(r'<div class="kpi one">.*?<p class="fine">.*?</p>', lambda _: block, s, count=1, flags=re.S)
            assert n == 1, f
        if s2 != s:
            open(f, "w", encoding="utf-8").write(s2)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    ap.add_argument("--internal")
    ap.add_argument("--render-only", action="store_true")
    a = ap.parse_args()
    jf = os.path.join(a.site, "assets", "data", "market.json")
    m = json.load(open(jf, encoding="utf-8"))
    log = []
    if not a.render_only:
        g = None
        try:
            k = read_kpbn()
            m["auction"] = {"date": k["date"], "url": k["url"], "cpo": pick(k["cpo"]), "pk": pick(k["pk"])}
            log.append(("kpbn", k))
        except Exception as ex:
            print("KPBN: kept last values:", ex, file=sys.stderr)
        try:
            g = read_gapki()
            log.append(("gapki", g))
        except Exception as ex:
            print("GAPKI: kept last values:", ex, file=sys.stderr)
        au = m.get("auction") or {}
        fx = (g or {}).get("usd_idr") or (m.get("estimate") or {}).get("usd_idr")
        if au.get("cpo") and au["cpo"].get("status") == "sold" and fx:
            o = m["official"]
            par = au["cpo"]["price"] * 1000 / fx + o["export_duty_usd"] + o["export_levy_usd"] + PORT_USD
            m["estimate"] = {"date": au["date"], "parity_usd_t": round(par), "usd_idr": fx,
                             "inputs": "KPBN CPO / USD-IDR + export duty + export levy + port 15"}
        if a.internal:
            try:
                log.append(("icdx", read_icdx(dt.date.today())))
            except Exception as ex:
                print("ICDX:", ex, file=sys.stderr)
            new = not os.path.exists(a.internal)
            with open(a.internal, "a", newline="", encoding="utf-8") as fh:
                w = csv.writer(fh)
                if new:
                    w.writerow(["run_utc", "source", "date", "item", "value", "unit_or_note", "url"])
                now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M")
                for src, d in log:
                    if src == "kpbn":
                        for kind in ("cpo", "pk"):
                            for place, price, rem in d[kind]:
                                w.writerow([now, "KPBN INACOM", d["date"], f"{kind.upper()} {place}", price, f"IDR/kg {rem}", d["url"]])
                    elif src == "gapki":
                        for kk, v in d["raw"].items():
                            w.writerow([now, "GAPKI daily", d["date"], kk, v if v is not None else "", "", d["url"]])
                        w.writerow([now, "GAPKI daily", d["date"], "usd_idr", d["usd_idr"], "middle rate", d["url"]])
                    elif src == "icdx":
                        for kk, v in d.items():
                            w.writerow([now, "ICDX", v["date"], kk + " " + v["contract"], v["settlement"], "settlement", ICDX_API])
                est = m.get("estimate")
                if est:
                    w.writerow([now, "DINGSUN estimate", est["date"], "cpo_export_parity_usd_t", est["parity_usd_t"], est["inputs"], ""])
        m["derived"] = derive(m) or m.get("derived")
        m["updated"] = dt.date.today().isoformat()
        m["checked"] = dt.datetime.now(dt.timezone(dt.timedelta(hours=7))).strftime("%Y-%m-%d %H:%M")
        json.dump(m, open(jf, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    write_pages(a.site, m)
    print(json.dumps({k: m.get(k) for k in ("auction", "estimate")}, ensure_ascii=False))


if __name__ == "__main__":
    main()
