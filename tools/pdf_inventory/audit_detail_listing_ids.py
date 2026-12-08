#!/usr/bin/env python3
"""Read listing metadata from a pinned Git commit, without modifying the checkout.

From the repository root:
  python3 tools/pdf_inventory/audit_detail_listing_ids.py SHA OUTPUT_JSON
"""
import collections
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from urllib.parse import urlsplit

ID = re.compile(r"(?:plugin_asdk_app_|plugins_|plugin_connector_(?:1p_)?)\w{32}$", re.ASCII)
HEX = re.compile(r"(?:plugin_asdk_app_|plugins_|plugin_connector_(?:1p_)?)[0-9a-f]{32}$", re.ASCII)
URL_FIELDS = ("official_url", "official_detail_url", "source_url", "original_description_source")
ID_FIELDS = ("current_official_plugin_id", "official_plugin_id", "official_id", "plugin_id")
RELEASE_NAMES = ("official_app_name", "official_name", "app_name", "name", "title")


def fields(value, keys):
    return {key: value[key].strip() for key in keys if isinstance(value.get(key), str) and value[key].strip()}


def key_name(value):
    return " ".join(unicodedata.normalize("NFKC", value).casefold().split()) if isinstance(value, str) else ""


def parse_card_url(value):
    if not isinstance(value, str):
        return (None, None)
    try:
        parsed = urlsplit(value.strip())
    except ValueError:
        return (None, None)
    parts = parsed.path.strip("/").split("/")
    if parsed.scheme != "https" or parsed.netloc.lower() != "chatgpt.com" or len(parts) < 2 or parts[0] not in ("plugins", "apps"):
        return (None, None)
    if len(parts) > 3:
        return (None, None)
    code = parts[1]
    if HEX.fullmatch(code):
        return (code, None)
    if len(parts) != 2 or not code or ID.fullmatch(code):
        return (None, None)
    return (None, f"/{parts[0]}/{code}")


def metadata(path, raw):
    core = fields(raw, URL_FIELDS)
    links = raw.get("sources")
    listed = [x.get("url") for x in links if isinstance(x, dict)] if isinstance(links, list) else []
    declared = fields(raw, ID_FIELDS)
    explicit = {i for u in core.values() if (i := parse_card_url(u)[0])}
    source_ids = {i for u in listed if (i := parse_card_url(u)[0])}
    aliases = {a for u in core.values() if (a := parse_card_url(u)[1])}
    declared_ids = {v for v in declared.values() if HEX.fullmatch(v)}
    labels = raw.get("verification_status") or []
    if isinstance(labels, str):
        labels = [labels]
    provider_only = isinstance(labels, list) and any(isinstance(t, str) and re.search(
        r"提供元(?:の)?(?:説明|資料|公式(?:の)?資料)のみ|provider_(?:documentation|source)_only", t
    ) for t in labels)
    if provider_only:
        kind = "explicit_provider_only_marker"
    elif len(explicit) > 1 or (explicit and declared_ids - explicit):
        kind = "conflicting_primary_ids"
    elif len(explicit) == 1:
        kind = "one_primary_url_id"
    elif declared_ids or source_ids:
        kind = "id_only_in_secondary_source_or_metadata"
    elif aliases:
        kind = "card_slug_only"
    else:
        kind = "no_primary_id_or_card_slug"
    titles = fields(raw, RELEASE_NAMES)
    return {
        "path": path, "classification": kind,
        "stored_name": next(iter(titles.values()), None),
        "provider": raw.get("provider") if isinstance(raw.get("provider"), str) else raw.get("developer") if isinstance(raw.get("developer"), str) else None,
        "version": raw.get("version") if isinstance(raw.get("version"), str) else None,
        "recorded_on": raw.get("observed_at") or raw.get("checked_on") or raw.get("captured_at"),
        "primary_url_id_fields": {k:u for k,u in core.items() if parse_card_url(u)[0]},
        "primary_ids": sorted(explicit),
        "declared_id_fields": declared,
        "secondary_source_ids": sorted(source_ids),
        "primary_card_slugs": sorted(aliases),
    }


def run(commit):
    command = lambda *args: subprocess.check_output(["git", *args], text=True)
    head = command("rev-parse", "--verify", commit + "^{commit}").strip()
    files = sorted(x for x in command("ls-tree", "-r", "--name-only", head, "inventory/plugin_details").splitlines() if x.endswith(".json") and not x.rsplit("/",1)[-1].startswith("catalog_name_audit_"))
    metas = []
    with subprocess.Popen(["git", "cat-file", "--batch"], stdin=subprocess.PIPE, stdout=subprocess.PIPE) as p:
        for f in files:
            p.stdin.write(f"{head}:{f}\n".encode())
            p.stdin.flush()
            header = p.stdout.readline().split()
            if len(header)!=3 or header[1]!=b"blob":
                raise ValueError(f"Unexpected object: {f}")
            source=json.loads(p.stdout.read(int(header[2])))
            if p.stdout.read(1) != b"\n":
                raise ValueError(f"Unexpected blob separator: {f}")
            metas.append(metadata(f,source))
        p.stdin.close()
        if p.wait():
            raise RuntimeError("git cat-file failed")

    groups=collections.defaultdict(list)
    by_name=collections.defaultdict(set)
    buckets=collections.Counter(x["classification"] for x in metas)
    for m in metas:
        if m["classification"] != "one_primary_url_id":
            continue
        ident=m["primary_ids"][0]
        groups[ident].append(m)
        n=key_name(m["stored_name"])
        if n:
            by_name[n].add(ident)
    slugs=collections.defaultdict(list)
    for m in metas:
        if m["classification"]=="card_slug_only" and len(m["primary_card_slugs"])==1:
            slugs[m["primary_card_slugs"][0]].append(m)
    slug_repeats=[{"slug":a,"records":[m["path"] for m in rs],"stored_names":sorted({m["stored_name"] for m in rs if m["stored_name"]})} for a,rs in sorted(slugs.items()) if len(rs)>1]
    slug_with_named_ids=[]
    for a,rs in sorted(slugs.items()):
        for m in rs:
            candidate=sorted(by_name.get(key_name(m["stored_name"]),set()))
            if candidate:slug_with_named_ids.append({"slug":a,"slug_record":m["path"],"name":m["stored_name"],"same_title_primary_id_candidates":candidate,"identity_confirmed":False})
    prevfile="inventory/roster_audits/roster_name_collisions_2026-12-09.json"
    old=json.loads(command("show",head+":"+prevfile))
    prev_ids={g["listing_id"] for r in old["rows"] for g in r["listing_groups"] if len(g["detail_refs"])>1}
    repeats=[]; overlay=collections.Counter()
    for ident, rows in sorted(groups.items()):
        if len(rows)<2:continue
        vals={k: sorted({r[k] for r in rows if isinstance(r[k],str) and r[k].strip()}) for k in ("stored_name","provider","version")}
        vary={k:len({key_name(x) for x in v})>1 for k,v in vals.items()}
        empty=[k for k in vals if any(not key_name(r[k]) for r in rows)]
        if any(vary.values()):overlay["repeated_groups_with_any_metadata_difference"]+=1
        if empty:overlay["repeated_groups_with_any_missing_metadata"]+=1
        for k,v in vary.items():
            if v:overlay[k+"_variants"]+=1
        repeats.append({"id":ident,"record_count":len(rows),"distinct_stored_values":vals,"normalized_value_varies":vary,"missing_fields":empty,"records":rows})
    repeats.sort(key=lambda g:(-sum(g["normalized_value_varies"].values()), -g["record_count"],g["id"]))
    cross_ids=[m for m in metas if m["classification"]=="conflicting_primary_ids"]
    secondary_diff=[{"path":m["path"],"primary_id":m["primary_ids"][0],"other_secondary_source_ids":sorted(set(m["secondary_source_ids"])-set(m["primary_ids"]))} for m in metas if m["classification"]=="one_primary_url_id" and set(m["secondary_source_ids"])-set(m["primary_ids"])]
    assert sum(buckets.values())==len(files)
    assert sum(len(x) for x in groups.values())==buckets["one_primary_url_id"]
    assert len(groups)+sum(g["record_count"]-1 for g in repeats)==buckets["one_primary_url_id"]
    summary={
      "file_count_excluding_catalog_audit":len(files),
      "file_classification":dict(buckets),
      "distinct_primary_url_ids_in_grouped_files":len(groups),
      "single_record_id_groups":sum(len(v)==1 for v in groups.values()),
      "repeated_id_groups":len(repeats),
      "records_in_repeated_id_groups":sum(g["record_count"] for g in repeats),
      "records_above_one_per_repeated_id":sum(g["record_count"]-1 for g in repeats),
      "repeated_group_metadata_flags":dict(overlay),
      "normalized_names_linked_to_multiple_distinct_ids":sum(len(v)>1 for v in by_name.values()),
      "grouped_files_with_additional_ids_in_secondary_sources":len(secondary_diff),
      "repeated_groups_previously_found_in_22_roster_name_collisions":len(prev_ids&{g["id"] for g in repeats}),
      "unique_primary_card_slug_paths_from_slug_only_records":len(slugs),
      "slug_only_files_with_one_slug_and_same_title_as_explicit_id_group":len(slug_with_named_ids),
      "slug_paths_with_multiple_slug_only_records":len(slug_repeats),
      "new_detail_records":0,
    }
    return {"baseline_dot_commit":head,"checked_on":"2026-12-09","timezone":"Asia/Tokyo","scope":"個別詳細JSONの公開掲載メタデータのみ。現行公式本文・機能・提供元規約・掲載の有効性はこの回に再取得していない。",
            "method":[
            "ChatGPT公式ドメインの /apps または /plugins の主要URL欄で確認できる固定書式のIDを使用。末尾の表示言語・カテゴリ・検索条件はグループに影響させない。",
            "主要URL内でIDが複数、または明示ID欄と不一致の記録は自動分類しない。補助出典だけのIDは関連記事・別カードを含み得るためグルーピングに使わない。提供元資料のみの明示マーカーを別扱い。",
            "名称・提供元・版の比較は NFKC、大小文字、空白のみ正規化。差異がないとは元の説明・機能・条件が同じという意味ではない。欠損は差異と別集計。",
            "掲載IDのユニーク数は調査済み件数・実在する現行掲載数・名簿の対象行数ではない。記録の上書き・削除・統合は行わない。"],
            "summary":summary,"method_test":"Python標準ライブラリのみ。固定スナップショットの再生成とID、スラッグ、補助URL、提供元資料の判定例を確認。",
            "repeated_id_metadata_priority":repeats[:20],"proof_sensitive_field_conflicts":cross_ids[:24],"other_ids_in_secondary_urls_sample":secondary_diff[:20],
            "slug_with_same_title_id_candidates":slug_with_named_ids[:32],"repeated_slug_paths":slug_repeats[:24],
            "next":"スラッグ記録と同名の明示ID候補を、公開カードの提供元・アプリ欄・公式のリダイレクトや明示IDなどで確認する。名称だけの関連付けは保留。実在する掲載か不明なものを新規詳細として数えない。"}
if __name__=="__main__":
    audit=run(sys.argv[1])
    Path(sys.argv[2]).write_text(json.dumps(audit,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps(audit["summary"],ensure_ascii=False))
