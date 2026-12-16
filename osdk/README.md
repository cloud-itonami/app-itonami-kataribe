<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kataribe — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kataribe-v1`
- **Display Name**: Kataribe Press & Translation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kataribePressTranslationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kataribePressTranslationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommunityChronicle` (PK: `entityId`) — Per-community-site quarterly historical record drafted and attested by kataribe actors.
- `DoctrineCommentary` (PK: `entityId`) — Cross-doctrinal Wellbecoming commentary published through the kataribe press pipeline.
- `TranslationRecord` (PK: `entityId`) — Multilingual translation artifact tracking source-to-target language conversion and attestation.
- `WhistleblowerReport` (PK: `entityId`) — Confidential report submitted through the chigiri.ipLicenseClaim whistleblower channel.
- `PublicationChannel` (PK: `entityId`) — Distribution channel through which kataribe artifacts are published, governed by consent and channel gates.
- `LexiconAttestation` (PK: `entityId`) — Formal attestation record binding a lexicon entry to a validated publication artifact.
