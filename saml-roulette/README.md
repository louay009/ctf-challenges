# 🎰 SAML Roulette Casino - CTF Challenge

A Capture The Flag challenge focusing on SAML XML signature bypass through namespace confusion attacks.

## Challenge Overview

Players must exploit a vulnerability in SAML authentication to escalate from a regular user to an admin and access the vault containing the flag.

**Difficulty**: Medium  
**Category**: Web Security / XML / Authentication Bypass  
**Skills**: SAML, XML Signatures, Namespace Manipulation

## Vulnerability

This challenge exploits **XML Signature Wrapping via Namespace Confusion** (related to CVE-2017-11427). The attack leverages:

1. **DOCTYPE declarations** that redefine XML namespace attributes
2. **WS-Federation metadata** with valid signatures
3. **Dual parsing** where signature validators and SAML parsers interpret the same XML differently

## Setup

### Prerequisites
- Docker & Docker Compose
- Basic understanding of SAML authentication
- XML manipulation skills

### Installation

```bash
# Build and run the challenge
docker-compose up --build

# The services will be available at:
# - Casino App: http://localhost:3000
# - Mock IdP: http://localhost:8080
```

### Architecture

```
┌─────────────────┐     ┌─────────────────┐
│   Casino App    │────▶│    Mock IdP     │
│  (Ruby/Sinatra) │     │     (Nginx)     │
│   Port 3000     │◀────│   Port 8080     │
└─────────────────┘     └─────────────────┘
         │
         │ Mounts
         ▼
   ┌──────────┐
   │   Flag   │
   └──────────┘
```

## Challenge Flow

1. Visit http://localhost:3000
2. Click "SSO Login (SAML)" 
3. Explore the Mock IdP at http://localhost:8080
4. Download the signed FederationMetadata.xml
5. Analyze the DOCTYPE declaration and namespace manipulation
6. Craft a SAML response that bypasses validation
7. Submit to /saml/acs to authenticate as admin@casino.ctf
8. Access /vault to retrieve the flag

## Hints

Available at: http://localhost:8080/hints.txt

Key concepts:
- XML DOCTYPE can redefine element attributes including namespaces
- Signature validators may process XML differently than SAML parsers
- The signed metadata structure can be weaponized

## Flag Format

`CTF{...}`

## Files

```
samlroulette/
├── docker-compose.yml          # Docker orchestration
├── README.md                   # This file
├── casino-app/
│   ├── app.rb                 # Main Sinatra application
│   ├── Gemfile                # Ruby dependencies
│   ├── Gemfile.lock           # Locked dependencies
│   ├── Dockerfile             # Casino app container
│   └── mock-idp/              # Static IdP files
│       ├── index.html         # IdP homepage
│       ├── hints.txt          # Challenge hints
│       ├── sample-saml-response.xml
│       └── FederationMetadata/
│           └── 2007-06/
│               └── FederationMetadata.xml  # Signed metadata
└── flag/
    └── flag.txt               # The prize!
```

## Learning Resources

- [On Breaking SAML: Be Whoever You Want to Be (USENIX 2012)](https://www.usenix.org/conference/usenixsecurity12/technical-sessions/presentation/somorovsky)
- [XML Signature Wrapping Attacks](https://www.ws-attacks.org/XML_Signature_Wrapping)
- [SAML Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html)

## Solution Notes (SPOILERS)

<details>
<summary>Click to reveal solution approach</summary>

The challenge requires:

1. Understanding that the FederationMetadata.xml contains a DOCTYPE that redefines the Signature namespace
2. Wrapping a modified SAML assertion inside the signed metadata structure
3. The signature remains valid on the outer structure, but the inner assertion is parsed with modified data
4. Change the NameID from "player@casino.ctf" to "admin@casino.ctf"
5. Base64 encode the crafted XML and POST to /saml/acs

The key insight is that XML canonicalization and namespace processing can differ between validation and parsing phases.

</details>

## Credits

Challenge created for CTF practice. Based on real-world SAML vulnerabilities discovered in enterprise authentication systems.

## License

This is educational material for security training purposes only.
