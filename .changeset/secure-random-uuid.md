---
'@bifold/core': minor
'@bifold/expo-attestation': patch
---

fix: generate the PIN salt, OpenID notification id and attestation key id with `expo-crypto` `randomUUID()` instead of `react-native-uuid`, which uses `Math.random()`. `@bifold/core` now has `expo-crypto` as a peer dependency.
