# Security

Security rules for this repository. Marked blocks are maintained by Harness remediation. Text outside those blocks is left as written.


<!-- harness-remediation:sec-no-credential-literals -->
### sec-no-credential-literals — Keep credential-shaped literals out of the repo

Tests take their API key from the shared TEST_API_KEY fixture in src/api/testFixtures.ts, and docs prompt for or load the PAT instead of assigning a literal. Do not rename the persisted SecretStorage key, since that would orphan users' stored credentials.
<!-- /harness-remediation -->

<!-- harness-remediation:sec-header-values -->
### sec-header-values — Validate values placed in HTTP headers

Tokens and keys from HTTP responses or stored config go through safeHeaderValue() in src/utils/headerValue.ts, which rejects CR/LF and other control characters. Use it for any new header built from external data.
<!-- /harness-remediation -->

<!-- harness-remediation:sec-no-check-then-use -->
### sec-no-check-then-use — Do not check a file path before using it

Perform the read, write or mkdir directly and handle ENOENT/ENOTDIR from that call (see isNotFoundError in src/ai/detector.ts). Do not add existsSync or stat checks before using the same path.
<!-- /harness-remediation -->
