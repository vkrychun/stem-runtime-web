# Security Policy

## Supported versions

StemRuntime for Web follows semantic versioning. Security fixes are applied to the latest released version.

Consumers should track the latest release of this repository.

## Reporting a vulnerability

**Please do not file public issues for security vulnerabilities.** Public disclosure before a fix is available puts every consumer at risk.

Report vulnerabilities privately via either channel:

1. **GitHub private vulnerability reporting** — the preferred channel. Open the repository's *Security* tab and click *"Report a vulnerability"*. GitHub forwards the report privately to the maintainer.
2. **Email** — `vkrychun@stemjson.com` with the subject line `[SECURITY] StemRuntime for Web`.

Include in your report:

- Affected runtime version(s).
- A clear description of the vulnerability and its potential impact.
- A minimal reproduction — a StemJSON payload, host-page code, or configuration that triggers the issue.
- The browser, its version and the operating system used to reproduce, and the page's Content-Security-Policy if it matters.
- Any proof-of-concept evidence.
- Your disclosure timeline preferences (see below).

## What to expect

- **Acknowledgement** on a best-effort basis, typically within a few business days.
- **Assessment** — severity classification and confirmation whether the report constitutes a vulnerability.
- **Fix timeline** — communicated after assessment; depends on severity and complexity.
- **Coordinated disclosure** — a public disclosure date is agreed with the reporter; disclosure by default coincides with the fixed release.
- **Credit** — researchers are credited in the CHANGELOG and GitHub security advisory unless they request otherwise.

## Scope

**In scope:**
- Memory-safety or type-safety vulnerabilities exploitable via malformed StemJSON payloads.
- Expression-language parser flaws leading to crash, memory corruption, or unauthorised state access.
- Network-layer issues in the built-in `remote` repository — request-smuggling, credential exposure.
- Any path allowing a malicious StemJSON payload to inject script or markup into the host page.
- Any path allowing a malicious StemJSON payload to escape its module's state or context isolation.

**Out of scope:**
- Security issues in pages *built with* the runtime that result from your own configuration or integration choices (developer responsibility, per §3 and §10 of the LICENSE).
- Denial-of-service vulnerabilities caused by pathological-but-valid StemJSON payloads (e.g., deeply nested structures). These are bug reports, not security issues.
- Third-party dependencies used by the runtime — report those upstream; we will follow their advisory cadence.
- Suitability of the runtime for safety-critical or life-critical use (aviation, nuclear, medical, automotive safety, military, emergency systems) — see §8 of the LICENSE. The runtime is not certified for those uses.

## No bug bounty

This policy is not a paid bug bounty program. Credit in the CHANGELOG and in any GitHub security advisory is the only acknowledgement offered. No monetary rewards are paid for submissions.

## Safe harbour

Good-faith security research performed in accordance with this policy is welcome. The maintainer will not pursue legal action against researchers who:

- Make a good-faith effort to avoid privacy violations, service disruption, and data destruction.
- Report vulnerabilities privately before disclosing publicly.
- Give reasonable time for a fix to be released.

Research that violates applicable law, destroys data, exfiltrates personally identifiable information, or targets live consumer sites without authorisation is not protected.

---

For non-security support (bug reports, feature requests, questions), see [SUPPORT.md](SUPPORT.md).
