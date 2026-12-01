<h1 align="center">🚩 CTF Challenges</h1>

<p align="center">
  Web and misc challenges I wrote for <b>Nexus Security Club</b> events at ESTIN (NexZero, NexTrace, Cicada), 2023 – 2025.<br/>
  Author: <b>l1ch</b> (<a href="https://github.com/louay009">@louay009</a>)
</p>

<p align="center">
  <img src="https://img.shields.io/badge/challenges-8-7c3aed?style=flat-square" />
  <img src="https://img.shields.io/badge/category-web%20%7C%20misc-1e3a8a?style=flat-square" />
  <img src="https://img.shields.io/badge/deploy-Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/format-CTFd%20challenge.yml-0f172a?style=flat-square" />
</p>

> ⚠️ **Spoilers:** flags (and some solutions) are included. The events are over, so these are published for learning and practice.
> All challenges are **intentionally vulnerable**. Run them locally or in an isolated lab, never on a public server.

## 📋 Challenges

| Challenge | Category | Difficulty | Stack | Vulnerability |
|---|---|---|---|---|
| [**arcane**](arcane) | Web | Easy | Next.js 12 | Middleware authorization bypass ([CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)) |
| [**cursed**](cursed) | Web | Easy | PHP | Local file inclusion |
| [**feedback**](feedback) | Web | Easy | Flask | OS command injection |
| [**iselda-store**](iselda-store) | Web | Medium | Flask, lxml | Flask session forgery → XXE |
| [**iselda-store-xinclude**](iselda-store-xinclude) | Web | Medium | Flask, lxml | Flask session forgery → XInclude injection |
| [**saml-roulette**](saml-roulette) | Web | Medium | Ruby, nginx | SAML signature wrapping via namespace confusion |
| [**the-vault**](the-vault) | Web | Extremely hard | Flask, nginx | Timing attack, filtered SQLi, SSTI, token forgery |
| [**vibes**](vibes) | Misc | Medium | — | Git history / rebase forensics, Spotify code |

## 🐳 Running a challenge

Each folder is self-contained:

```bash
cd iselda-store
docker compose up --build
```

Folders without a `docker-compose.yml` build from their `Dockerfile`:

```bash
cd cursed
docker build -t cursed . && docker run --rm -p 8080:80 cursed
```

The `challenge.yml` in each folder uses the [CTFd](https://ctfd.io/) format and holds the description, flag, scoring and tags, so the challenges can be imported with `ctfcli`.

## 📁 Layout

```
<challenge>/
├── challenge.yml        # CTFd metadata: description, flag, scoring
├── Dockerfile           # image served to players
├── docker-compose.yml   # (optional) multi-container setup
├── challenge/           # application source
├── flag.txt             # flag copied into the container
└── solution/            # (optional) write-up
```
