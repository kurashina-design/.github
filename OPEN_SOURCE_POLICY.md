# Kurashina Design Open Source Policy

[日本語](OPEN_SOURCE_POLICY.ja.md)

## Purpose

Kurashina Design publishes selected software as open source to make useful
tools available, enable inspection and improvement, and support sustainable
maintenance. Each project chooses a license appropriate to that project.

## Copyright and brand

Kurashina Design is currently a brand, not a separate corporation or other
legal entity. Software created by Tomohiro Kaneda is therefore identified with
the individual copyright holder and the brand together:

```text
Copyright (c) 2026 Tomohiro Kaneda (Kurashina Design)
```

The parenthetical name identifies the brand under which the work is published;
it does not represent a second copyright holder.

Projects use this notice from their first public release.

## Product licenses remain authoritative

Every open-source product must include its own LICENSE file. Packages and
archives must include that license as required by their ecosystem. Projects
using Apache License 2.0 should keep the standard LICENSE text unchanged and
place applicable attribution in NOTICE.

This policy explains shared decisions but does not add to, remove, or replace
the permissions and conditions in a product's LICENSE.

## License selection

- MIT is appropriate for small libraries where a short, permissive license is
  preferred.
- Apache License 2.0 may be selected when an explicit patent license and NOTICE
  mechanism are useful.
- The choice is recorded in each product repository. Products do not need to
  use the same license merely for visual consistency.

## Contributions

Unless a repository states otherwise, a contribution submitted to a project is
provided under the same license as that project. Contributors must have the
right to submit their contribution.

Kurashina Design projects do not currently require a Contributor License
Agreement or Developer Certificate of Origin by default. A project may adopt a
DCO if contribution provenance needs stronger, recorded confirmation. A CLA is
considered only when rights consolidation, relicensing, or dual licensing
creates a concrete need for it.

Contributors retain any copyright they hold in their contributions. A general
phrase such as “and contributors” is not a substitute for contribution terms,
a DCO, or a CLA.

The copyright notice in a product's LICENSE names only the project's copyright
holder; individual contributions are recorded in the repository history.
Contributors may include their own copyright notice in files they
substantially author, and such notices must not be removed.

On GitHub, a repository's own CONTRIBUTING file replaces the default file in
the `kurashina-design/.github` repository. Each product's CONTRIBUTING file must therefore state the
contribution term above or link to this policy.

## Third-party code

When code from another open-source project is copied or adapted, keep the
original copyright notice and license text at the top of each affected file.
Because build tools may remove comments from published output, also record the
original project, its copyright notice, and its license text in a
`THIRD_PARTY_NOTICES.md` file that is included in published packages and
archives. Projects that do not include third-party code do not need this file.

## Years in notices

New projects use the year of first publication, for example `2026`. The year
does not need to be changed mechanically every calendar year. A project may use
a fixed range such as `2026-2028` when it intentionally records later periods
of substantial authorship. The meaning of `present` changes over time, so fixed
years are preferred for new Kurashina Design notices.

## Future incorporation or transfer

Creating a corporation does not by itself transfer existing copyrights. If a
future corporation is to own existing work, the transfer should be documented
in writing and the affected notices reviewed at that time. Under Japanese
copyright law, an author's moral rights cannot be transferred, so such a written
transfer should also include an agreement not to exercise moral rights against
the corporation. The specific terms should be confirmed at that time. New work owned by a
corporation may use an additional notice with the corporation's exact legal
name.

## Package and commit identity

Package metadata may identify the author as:

```json
{
  "name": "Tomohiro Kaneda (Kurashina Design)",
  "email": "oss@kurashina.jp"
}
```

`oss@kurashina.jp` is the public contact for open-source projects. Add a `url`
for the author only when it points to a working website. Git commits should identify the human author, for example
`Tomohiro Kaneda`. Public repositories use the author's GitHub-provided
`noreply` address (`ID+USERNAME@users.noreply.github.com`) so that a personal
email address is not recorded in public history. The `noreply` address cannot
receive email and is not used as a support, package, or account-recovery
contact. The identifier `kurashina-design` remains appropriate for the GitHub account
and package scopes.

## Website analytics

Project websites and documentation sites do not use analytics. They set no
cookies that identify visitors and load no scripts that send browsing data to
outside services. Usage is understood from aggregate figures available outside
the sites, such as package registry download counts and GitHub traffic
statistics.

If analytics become necessary in the future, cookie-based analytics will still
not be used. Before any cookieless analytics are added, this policy will be
updated and each site will describe the data it sends.

## Trademarks and endorsement

An open-source software license does not by itself define permission to use
Kurashina Design names or visual identity as though a derivative product were
official or endorsed. Kurashina Design is not currently represented here as a
registered trademark. Any future trademark registration or detailed logo-use
rules will be documented separately and reflected in this policy.

## Project checklist

Each public project should:

- include its own LICENSE and, when required, NOTICE;
- include the license in published packages and archives;
- state the license in its README and package metadata;
- link to this policy for shared rationale;
- state the contribution term, or link to this policy, in its own CONTRIBUTING
  file, together with any project-specific contribution terms;
- keep analytics off its website;
- preserve third-party license and attribution notices, and include
  `THIRD_PARTY_NOTICES.md` in published packages when third-party code is
  included.

