#!/usr/bin/env python3
"""Turn this repository into the data for the learning app.

Run:  python learning-app/build.py
It reads the roadmap, briefs, evaluations, PROGRESS.md and QUESTIONS.md and fills
learning-app/dist with everything the app consists of. See README.md for the next step.
"""
import io
import json
import re
import shutil
import tarfile
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "learning-app"
DIST = APP / "dist"
STATUS = {"✅": "done", "⚠": "now", "❌": "todo"}
CRITERIA = {"R": "Rigor", "U": "Understanding", "C": "Completeness", "P": "Independence",
            "E": "Engineering", "M": "Communication", "B": "BCI transfer"}
# Libraries that draw Markdown and formulas: npm package, version, files to keep.
LIBRARIES = [("marked", "18.4.0", r"lib/marked\.umd\.js"), ("dompurify", "3.5.0", r"dist/purify\.min\.js"),
             ("katex", "0.18.10", r"dist/(katex\.min\.js|katex\.min\.css|fonts/.+\.woff2)")]
TITLES = {"42": "Literature assistant for BCI papers"}  # the roadmap has no short name for it


def read(path):
    return path.read_text(encoding="utf-8")


def plain(text):
    """Markdown to plain text: links, bold, italics and code marks go away."""
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    return re.sub(r"\*\*|`|(?<!\w)\*|\*(?!\w)", "", text).strip()


def section(text, heading):
    found = re.search(rf"^## {heading}[^\n]*\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    return found.group(1) if found else ""


def rows(text):
    """Cells of every Markdown table row; an escaped \\| stays part of its cell."""
    for line in text.splitlines():
        if line.startswith("|") and not re.match(r"^\|[\s:|-]+$", line):
            yield [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line)[1:-1]]


def hours(text):
    numbers = [float(n) for n in re.findall(r"\d+(?:\.\d+)?", text.split("(")[0])]
    return sum(numbers[:2]) / len(numbers[:2]) if numbers else 0


def numbered(text):
    return re.findall(r"^\d+\. (.+)$", text, re.M)


def milestones(brief):
    out = []
    for item in numbered(section(brief, "Milestones")):
        name, rest = re.match(r"\*\*(.+?)\*\*(.*)$", item).groups()
        out.append({"t": plain(name).rstrip(":."), "d": rest.lstrip(" :.–—").strip(), "s": "todo"})
    return out


def evaluation(text):
    verdict = re.search(r"\*\*(\w[\w ]*)\*\* — \*\*(\d+) % · grade ([\d.]+)\*\*", text)
    crit, status = [], {}
    for cells in rows(text):
        letter = re.match(r"([RUCPEMB]) – ", cells[0])
        if letter and re.match(r"^[\d.]+$", cells[1]):
            crit.append([CRITERIA[letter.group(1)], float(cells[1])])
        step = re.match(r"M(\d+)\b", cells[0])
        if step and cells[1][:1] in STATUS:
            status[int(step.group(1))] = STATUS[cells[1][:1]]
    fixes = []
    for item in numbered(section(text, "Next actions")):
        minutes = re.search(r"\(?~\s?(\d+) min\)?", item)
        body = item.replace(minutes.group(0), "") if minutes else item
        bold = re.match(r"\*\*(.+?)\*\*(.*)$", body)
        title, detail = bold.groups() if bold else (re.sub(r"\s*\([^)]*\)", "", body), "")
        fixes.append({"t": plain(title).rstrip(" .:"), "d": plain(detail).lstrip(" :.").strip(),
                      "min": int(minutes.group(1)) if minutes else 0})
    return {"date": re.search(r"\*\*Date:\*\* (\S+)", text).group(1), "verdict": verdict.group(1),
            "score": int(verdict.group(2)), "grade": verdict.group(3), "crit": crit, "fixes": fixes}, status


def study_path(concepts):
    """Which sections and exercises prepare which milestone (table A1b in CONCEPTS.md)."""
    prep = {}
    for cells in rows(section(concepts, r"A1b\.")):
        target = re.search(r"Milestone (\d+)", cells[-1])
        if target and len(cells) == 5:
            prep[target.group(1)] = {k: plain(v).replace("–", "") for k, v in
                                     zip(("read", "core", "quick"), cells[1:4])}
    return prep


def libraries():
    """Download the pinned libraries once; they stay in dist/vendor."""
    for name, version, wanted in LIBRARIES:
        done = DIST / "vendor" / f"{name}-{version}.txt"
        if done.exists():
            continue
        url = f"https://registry.npmjs.org/{name}/-/{name}-{version}.tgz"
        with tarfile.open(fileobj=io.BytesIO(urllib.request.urlopen(url).read())) as package:
            for item in package:
                path = re.fullmatch(r"package/" + wanted, item.name)
                if path:
                    target = DIST / "vendor" / re.sub(r"^package/(lib|dist)/", "", item.name)
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(package.extractfile(item).read())
        done.write_text(url + "\n", encoding="utf-8")


def build():
    roadmap = read(ROOT / "BCI_ROADMAP.md")
    kinds, new_titles, modules, phases, order = {}, {}, {}, [], []
    for cells in rows(roadmap):
        if re.match(r"^\d\d$", cells[0]) and len(cells) == 4:
            kinds[cells[0]] = re.sub(r"\W", "", cells[2])[:1]
            bold = re.search(r"\*\*(.+?)\*\*", cells[3])
            new_titles[cells[0]] = bold.group(1) if bold else ""
        elif re.match(r"^\*\*B\d\d\*\*$", cells[0]):
            modules[plain(cells[0])] = {"t": plain(cells[1]).replace(" — ", ": "), "h": float(cells[3]), "sub": plain(cells[4])}
        elif re.match(r"^\*\*\d — ", cells[0]):
            number, name = re.match(r"\*\*(\d) — (.+?)\*\*", cells[0]).groups()
            phases.append({"n": int(number), "name": name, "when": cells[1], "goal": plain(cells[3])})
            order += [(p, int(number)) for p in re.findall(r"\b(B\d\d|\d\d)[RS]?\b", cells[2])]
    order = [(f"{n:02d}", 0) for n in range(1, 6)] + order

    shutil.rmtree(DIST / "docs", ignore_errors=True)
    (DIST / "docs" / "img").mkdir(parents=True)
    folders = {p.name.split("_")[0]: p for p in ROOT.iterdir() if re.match(r"^(\d\d|B\d\d)_", p.name)}
    projects = []
    for pid, phase in order:
        kind = "B" if pid[0] == "B" else kinds.get(pid, "K")
        project = {"id": pid, "ph": phase, "kind": kind, "docs": []}
        folder = folders.get(pid)
        brief = read(folder / f"{folder.name}.md") if folder else ""
        ready = bool(brief) and (kind != "R" or "BCI rewrite" in brief)
        if ready:
            head = re.search(r"^# \S+ (.+)$", brief, re.M).group(1).split(" — ", 1)
            time = re.search(r"\*\*Estimated time:\*\*\s*([^|\n]+)", brief).group(1)
            full = kind == "S" and "shortened" not in time  # a brief whose header still shows the full version
            project.update(t=head[0], sub=head[1] if len(head) > 1 else "", ms=milestones(brief),
                           h=round(hours(time) * (0.55 if full else 1), 1))
            sources = {"task": folder / f"{folder.name}.md", "concepts": folder / "CONCEPTS.md",
                       "evaluation": folder / "evaluation.md"}
            for name, source in sources.items():
                if source.exists():
                    project["docs"].append(name)
                    (DIST / "docs" / f"{pid}-{name}.md").write_text(read(source), encoding="utf-8", newline="\n")
            if sources["concepts"].exists():
                project["prep"] = study_path(read(sources["concepts"]))
                for picture in sorted((folder / "img").glob("*.svg")):
                    shutil.copy(picture, DIST / "docs" / "img" / f"{pid}-{picture.name}")
            if sources["evaluation"].exists():
                project["eval"], status = evaluation(read(sources["evaluation"]))
                for number, state in status.items():
                    project["ms"][number - 1]["s"] = state
        elif pid in modules:
            project.update(t=modules[pid]["t"], sub=modules[pid]["sub"], h=modules[pid]["h"], ms=[])
        else:
            estimate = hours(re.search(r"\*\*Estimated time:\*\*\s*([^|\n]+)", brief).group(1))
            project.update(t=TITLES.get(pid, plain(new_titles[pid])), sub="", h=estimate, ms=[])
        projects.append(project)

    watch = []
    for item in numbered(section(read(ROOT / "PROGRESS.md"), "Recurring patterns")):
        name = re.match(r"\*\*(.+?)\*\*", item)
        if name and "→" in item:
            watch.append({"t": re.sub(r"\s*\(.*?\)|:$", "", plain(name.group(1))).strip(),
                          "d": re.split(r"[;(]", plain(item.split("→", 1)[1]))[0].rstrip(" .") + "."})
    questions = []
    for cells in rows(section(read(ROOT / "QUESTIONS.md"), "Active")):
        if re.match(r"^Q\d+$", cells[0]):
            questions.append({"id": cells[0], "due": cells[1], "n": int(cells[2].split("/")[0]),
                              "from": cells[3], "q": cells[4], "last": cells[5]})

    data = {"built": date.today().isoformat(), **json.loads(read(APP / "sync.json")), "goal": 14,
            "phases": phases, "projects": projects, "watch": watch, "questions": questions,
            "dates": json.loads(read(APP / "dates.json"))}
    (DIST / "data.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")
    return data


if __name__ == "__main__":
    result = build()
    libraries()
    for name in ("index.html", "app.js"):
        shutil.copy(APP / name, DIST / name)
    documents = sorted((DIST / "docs").glob("*.md"))
    print(f"{len(result['projects'])} stops, {sum(len(p['ms']) for p in result['projects'])} milestones, "
          f"{len(result['questions'])} questions, {len(documents)} documents")
