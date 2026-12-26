#!/usr/bin/env python3
"""온라인 주보 사이트 만들기.

content/church.json          교회 기본 정보 (계좌, 예배 시간, 섬기는 분들 등)
content/bulletins/날짜.json   주보 한 호 (매주 하나씩 추가)
content/pdf/날짜.pdf          인쇄본 PDF (있으면 함께 올라감)

실행: python3 build.py  →  _site/ 폴더에 사이트가 만들어집니다.
"""
import html
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).parent
OUT = ROOT / "_site"
TEMPLATE = (ROOT / "template.html").read_text(encoding="utf-8")


def load(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def page(path, payload, title, desc, church):
    root = payload["root"]
    site = church.get("siteUrl", "").rstrip("/")
    og = f"{site}/og.png" if site else f"{root}og.png"
    data = json.dumps(payload, ensure_ascii=False).replace("</", "<\\/")
    out = (TEMPLATE
           .replace("{{TITLE}}", html.escape(title))
           .replace("{{DESC}}", html.escape(desc))
           .replace("{{ROBOTS}}", "noindex,nofollow" if church.get("noindex") else "index,follow")
           .replace("{{OGIMAGE}}", html.escape(og))
           .replace("{{ROOT}}", root)
           .replace("{{DATA}}", data))
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(out, encoding="utf-8")


def main():
    church = load(ROOT / "content/church.json")
    issues = sorted((load(p) for p in (ROOT / "content/bulletins").glob("*.json")),
                    key=lambda b: b["date"], reverse=True)
    if not issues:
        raise SystemExit("content/bulletins 에 주보가 없습니다.")

    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(ROOT / "assets", OUT)
    (OUT / ".nojekyll").write_text("")
    if church.get("domain"):
        (OUT / "CNAME").write_text(church["domain"] + "\n")
    (OUT / "robots.txt").write_text(
        "User-agent: *\nDisallow: /\n" if church.get("noindex") else "User-agent: *\nAllow: /\n")

    # 성탄 발표 등 가사: content/lyrics/ 의 txt 파일을 읽어 넣는다 (비어 있으면 표시하지 않음)
    for b in issues:
        for grp in b.get("program", []):
            for song in grp.get("songs", []):
                f = ROOT / "content/lyrics" / song.get("file", "")
                if song.get("file") and f.is_file():
                    text = f.read_text(encoding="utf-8").strip()
                    if text:
                        song["lyrics"] = text

    listing = [{"date": b["date"], "season": b.get("season") or b.get("service", ""), "title": b["sermon"]["title"],
                "ref": b["sermon"]["ref"]} for b in issues]
    name = church["name"]

    for i, b in enumerate(issues):
        d = b["date"]
        pdf_src = ROOT / "content/pdf" / f"{d}.pdf"
        pdf_name = f"jubo-{d}.pdf"
        if pdf_src.exists():
            (OUT / d).mkdir(parents=True, exist_ok=True)
            shutil.copy(pdf_src, OUT / d / pdf_name)
        y, m, dd = (int(x) for x in d.split("-"))
        title = f"{name} 주보 · {m}월 {dd}일 {b['season']}"
        desc = f"{b['sermon']['title']} ({b['sermon']['ref']}, {b['sermon']['preacher']}) · {b.get('volume', '')}"
        base = {"mode": "issue", "b": b, "c": church, "list": listing, "latest": issues[0]["date"]}
        page(OUT / d / "index.html",
             {**base, "root": "../", "isLatest": i == 0,
              "pdf": pdf_name if pdf_src.exists() else None}, title, desc, church)
        if i == 0:
            page(OUT / "index.html",
                 {**base, "root": "./", "isLatest": True,
                  "pdf": f"{d}/{pdf_name}" if pdf_src.exists() else None}, title, desc, church)

    page(OUT / "archive/index.html",
         {"mode": "archive", "b": None, "c": church, "list": listing, "root": "../"},
         f"{name} 지난 주보", f"{name} 온라인 주보 목록", church)
    print(f"주보 {len(issues)}호 → {OUT}")


if __name__ == "__main__":
    main()
