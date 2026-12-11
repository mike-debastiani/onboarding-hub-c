"""Erzeugt seed/nordvik.ndjson mit fiktiven Stammdaten für den Firmencase Nordvik.

Alle Namen und Adressen sind erfunden (.example ist eine reservierte Domain).
Ausführen: python3 seed/build-seed.py  ·  Import: npm run seed:import (im Root)
"""
import json
from pathlib import Path

def ref(_id, key=None):
    r = {"_type": "reference", "_ref": _id}
    if key:
        r["_key"] = key
    return r

def text(key, value):
    return {"_type": "block", "_key": key, "style": "normal", "markDefs": [],
            "children": [{"_type": "span", "_key": f"{key}s", "text": value, "marks": []}]}

docs = [
    # Rollen
    {"_id": "role-verkauf-kueche-bad", "_type": "role", "name": "Verkaufsberater:in Küche & Bad",
     "description": "Berät Kundinnen und Kunden zu Küchen- und Badplanung, arbeitet mit dem KI-Planungsassistenten."},
    {"_id": "role-verkauf-wohnen", "_type": "role", "name": "Verkaufsberater:in Wohnen",
     "description": "Berät zu Wohn- und Schlafzimmereinrichtung."},
    {"_id": "role-abteilungsleitung-verkauf", "_type": "role", "name": "Abteilungsleitung Verkauf",
     "description": "Führt ein Verkaufsteam und erstellt Onboardings für neue Mitarbeitende."},
    {"_id": "role-it-support", "_type": "role", "name": "IT-Support",
     "description": "Zugänge, Geräte und Tools."},
    # Personen (fiktiv)
    {"_id": "person-sandra-keller", "_type": "person", "name": "Sandra Keller",
     "email": "sandra.keller@nordvik.example.com", "role": ref("role-abteilungsleitung-verkauf")},
    {"_id": "person-luca-meier", "_type": "person", "name": "Luca Meier",
     "email": "luca.meier@nordvik.example.com", "role": ref("role-verkauf-kueche-bad")},
    {"_id": "person-marco-rossi", "_type": "person", "name": "Marco Rossi",
     "email": "marco.rossi@nordvik.example.com", "role": ref("role-verkauf-kueche-bad")},
    {"_id": "person-nadia-frei", "_type": "person", "name": "Nadia Frei",
     "email": "nadia.frei@nordvik.example.com", "role": ref("role-it-support")},
    # Blockvorlagen
    {"_id": "blockTemplate-kontakt-it-support", "_type": "blockTemplate", "title": "Kontakt IT-Support",
     "description": "Für Zugänge, Passwörter und Geräte. Passt in jedes Onboarding.",
     "block": [{"_type": "contactBlock", "_key": "b1", "person": ref("person-nadia-frei"),
                "reason": "Zugänge, Passwörter und Geräte"}]},
    {"_id": "blockTemplate-link-intranet", "_type": "blockTemplate", "title": "Link Nordvik-Intranet",
     "block": [{"_type": "linkBlock", "_key": "b1", "title": "Nordvik-Intranet",
                "url": "https://intranet.nordvik.example.com",
                "description": "News, Einsatzpläne und Formulare."}]},
    {"_id": "blockTemplate-kontakt-planungsassistent", "_type": "blockTemplate",
     "title": "Kontakt Key User Planungsassistent",
     "block": [{"_type": "contactBlock", "_key": "b1", "person": ref("person-marco-rossi"),
                "reason": "Fragen zum KI-Planungsassistenten"}]},
    # Modulvorlagen
    {"_id": "moduleTemplate-erster-tag", "_type": "moduleTemplate", "title": "Erster Tag im Haus",
     "timing": "tag-1", "category": "team", "goal": "Ankommen, das Team kennenlernen und alle Zugänge haben.",
     "description": "Standardmodul für den ersten Arbeitstag in allen Häusern.",
     "blocks": [
         {"_type": "textBlock", "_key": "b1", "heading": "Willkommen bei Nordvik",
          "body": [text("t1", "Heute geht es ums Ankommen. Niemand erwartet, dass du schon alles weisst.")]},
         {"_type": "checklistBlock", "_key": "b2", "title": "Am ersten Tag",
          "items": ["Badge am Empfang abholen", "Rundgang durch das Haus", "Login ins Intranet testen",
                    "Kaffee mit dem Team"]},
         {"_type": "contactBlock", "_key": "b3", "person": ref("person-nadia-frei"),
          "reason": "Zugänge, Passwörter und Geräte",
          "basedOn": ref("blockTemplate-kontakt-it-support"), "adapted": False},
     ]},
    {"_id": "moduleTemplate-planungsassistent", "_type": "moduleTemplate",
     "title": "Den KI-Planungsassistenten kennenlernen", "timing": "woche-1", "category": "fachlich",
     "goal": "Eine einfache Küchenplanung mit dem Assistenten vorbereiten und mit Kundschaft besprechen können.",
     "description": "Für Rollen, die im Verkauf mit dem Planungsassistenten arbeiten.",
     "roles": [ref("role-verkauf-kueche-bad", "r1")],
     "blocks": [
         {"_type": "textBlock", "_key": "b1", "heading": "Was der Assistent kann",
          "body": [text("t1", "Der Planungsassistent schlägt Grundrisse und Varianten vor. Die Beratung und die Entscheidung bleiben bei dir.")]},
         {"_type": "checklistBlock", "_key": "b2", "title": "Erste Schritte",
          "items": ["Zugang beim IT-Support beantragen", "Demo-Planung durchspielen",
                    "Eine Planung mit Marco besprechen"]},
         {"_type": "contactBlock", "_key": "b3", "person": ref("person-marco-rossi"),
          "reason": "Fragen zum KI-Planungsassistenten",
          "basedOn": ref("blockTemplate-kontakt-planungsassistent"), "adapted": False},
     ]},
]

out = Path(__file__).with_name("nordvik.ndjson")
out.write_text("".join(json.dumps(d, ensure_ascii=False) + "\n" for d in docs), encoding="utf-8")
print(f"{len(docs)} Dokumente nach {out.name} geschrieben")
