# MMD Studio for Android — REA & Decrypted Build Report

**Report date:** 17 December 2026  
**Analysis method:** REA 7.2.0, static reverse engineering  
**Application:** MMD Studio Android v1.0.1  
**Package:** \`com.mmdstudio.app\`  
**Build target:** Android 17 / API 37

---

## Executive summary

The reverse-engineering work on MMD Studio v1.0.1 is substantially complete. The released APK was identified and matched against the developer's public release metadata. Its native/WebView architecture, JavaScript bridge, storage handling, asset encryption, updater, hidden feature gate, permissions, and major security considerations were examined.

The seven encrypted web assets were successfully decrypted. A crucial finding from the final Smali inspection is that the decryption routine already passes ordinary plaintext through unchanged. Therefore, the APK does **not** need a modified asset loader to use decrypted files: replacing the seven encrypted assets with their plaintext equivalents is sufficient.

The conversation records creation of a decrypted, re-signed APK named:

\`MMDStudio-v1.0.1-decrypted-target37.apk\`

The manifest target SDK was changed from 35 to 37 (Android 17). ZIP alignment and APK signature verification completed successfully. **The exported work does not record an installation or runtime test on an Android 17 device**, so this is a statically verified build, not a device-tested release.

## 1. Scope and provenance

### Source repository

- Repository: [hujyjjkkth/MMD-Studio](https://github.com/hujyjjkkth/MMD-Studio)
- Inspected repository revision: \`dd2ccb5\`
- The repository contains documentation, licensing, and the updater configuration. It does **not** contain the Android application source code.
- The app is distributed as a binary APK release.

### Original APK

| Property | Verified value |
|---|---|
| File | \`MMDStudio-v1.0.1.apk\` |
| Size | 17,884,382 bytes |
| SHA-256 | \`152a53dfe3780c6402d021ffcde887aa5f01b21bfa6d3a9e92bd93bb893a56fe\` |
| Package | \`com.mmdstudio.app\` |
| Version | 1.0.1 |
| Version code | 163 |
| Minimum SDK | 24 |
| Original target SDK | 35 |
| Original compile SDK | 35 |

The APK hash matched the v1.0.1 release metadata and the hash in the repository's updater configuration.

### Original signing identity

The original APK used APK Signature Scheme v2 with an RSA-2048 self-signed certificate. Its certificate SHA-256 fingerprint was:

\`aff6ed1d69c525083816108662645079e45d72069ef1584c41c732b897b8a5da\`

The modified APK is signed with a **different modding certificate**. It cannot be installed as an in-place update over the official APK.

## 2. Application architecture

MMD Studio is a hybrid Android application:

- **Native Android layer:** hosts the application, manages permissions and file selection, provides native control sheets, handles logging, exports, and updater installation.
- **WebView layer:** hosts the main editor and 3D rendering application.
- **Rendering engine:** Babylon.js, with a custom MMD engine and physics integration.

The main activity creates a WebView and loads the bundled application from:

\`https://appassets.androidplatform.net/assets/web/index.html\`

JavaScript, DOM storage, and WebView database support are enabled. File and content URL access are disabled, and cleartext traffic is disabled.

### Important native components

- \`MainActivity\`: application shell and WebView lifecycle.
- \`WebBridge\`: JavaScript-to-native bridge, registered as \`AndroidBridge\`.
- \`FileManagerActivity\`: native model, motion, audio, image, stage, and related file picker.
- \`P0.M\`: APK asset request handler.
- \`P0.g2\`: MMDE1 asset decryption routine.
- \`P0.c2\`: external-storage virtual-file-system handler.

### JavaScript bridge

The bridge exposes 19 methods, including:

- File and storage access: \`listDir\`, \`getStorageRoots\`, \`getDefaultDir\`, \`openFileChooser\`, \`openFileManager\`.
- Import and export support: \`saveAppFile\`, \`saveToGallery\`.
- Logging and diagnostics: \`appendLog\`, \`appendLogBatch\`, \`saveCrashLog\`.
- App/device information: \`getAppVersion\`, \`getDeviceName\`, \`getPageUrl\`, \`isAndroid\`, \`hasAllFilesAccess\`.
- UI/system actions: \`pushEvent\`, \`requestAllFilesAccess\`, \`toast\`, \`vibrate\`.

The file manager uses the following shared-storage folders:

\`/storage/emulated/0/MMDStudio/\`

Typical subfolders include Models, Motions, Audios, Pictures, Splats, and Stages.

### Rendering and editing capabilities

The inspected bundles expose a broad MMD editing API through \`window.MMDAPI\`, with readiness signalled through \`window.__mmdReady\`.

The application supports PMX/PMD models and VMD motion, model and morph editing, motion blending and manipulation, camera paths, material controls, lighting, shadows, environment settings, decals, stage/splat assets, screenshots, recording, presets, and GLB export.

Physics uses Ammo.js/Bullet first, with Havok Physics WASM as a fallback. The inspected Ammo configuration uses gravity \`(0, -98, 0)\`, a fixed step of \`1/120\`, and a maximum of 10 substeps.

## 3. Asset encryption and decryption

### Recovered format

The asset format is:

\`MMDE1 | 12-byte nonce | AES-GCM ciphertext | 16-byte authentication tag\`

- Cipher: AES-256-GCM
- Magic header: ASCII \`MMDE1\`
- Key embedded in the APK (Base64):

\`oeuVjRPJMmPNFTaXcKx28HrFjoPpkkvxN/NrYPcMtgs=\`

Because the key is embedded in the application, this mechanism is asset obfuscation rather than strong confidentiality protection.

### Seven decrypted assets

All seven encrypted files were decrypted and authenticated successfully:

1. \`assets/web/index.html\`
2. \`assets/web/assets/index--4LioPaa.js\`
3. \`assets/web/assets/mmd-qR8NzYir.js\`
4. \`assets/web/assets/babylon-OsZUAeS7.js\`
5. \`assets/web/assets/rolldown-runtime-BpQH8Ho1.js\`
6. \`assets/web/assets/HavokPhysics-BqNY-4N9.wasm\`
7. \`assets/web/assets/ammo.wasm-DhG0kEQb.wasm\`

Other web assets, including images, decals, \`sw.js\`, and the small test PMD/VMD files, were already plaintext.

### Important loader finding

The final inspection of \`P0.g2.a([B)[B\` confirmed:

- If the input is null, shorter than 33 bytes, or does not begin with \`MMDE1\`, it is returned unchanged.
- If the magic header is present, the method extracts the nonce and decrypts the remaining bytes with AES-GCM.

**Consequently, plaintext assets are already supported.** The correct modding approach is to replace the seven encrypted assets with the decrypted files. No Smali patch to the asset loader is required. This is a verified correction to the earlier working assumption that the loader always attempted decryption.

## 4. Decrypted APK build

The exported work records a rebuilt APK with the following output name:

\`MMDStudio-v1.0.1-decrypted-target37.apk\`

### Intended build changes

- Replace the seven MMDE1-encrypted web assets with their decrypted plaintext versions.
- Change the manifest target SDK from 35 to 37.
- Preserve the original package identity and application version metadata.
- Sign the modified APK with a newly generated RSA-2048 modding key.

The asset loader itself does not need to be modified because plaintext pass-through was confirmed in \`P0.g2\`.

### Recorded verification

- ZIP alignment completed; \`zipalign -c -v 4\` reported **Verification successful**.
- APK signature verification completed successfully.
- The final APK verified with APK Signature Scheme v2 and v3.
- The new signing certificate SHA-256 fingerprint was:

\`6457e74cfd56f0aafed9b6c55fe45d06a04a6c9c6ae548eb00fe65346d0504e0\`

- The build output was recorded under:

\`$HOME/re/mmdstudio/mod_build/final/MMDStudio-v1.0.1-decrypted-target37.apk\`

### Android 17 qualification

The manifest target SDK is set to **37**, corresponding to Android 17. The original compile-SDK metadata remains 35; this was a targeted manifest change, not a full recompilation of the application against the Android 17 SDK.

No successful on-device installation, launch, model-load, motion-playback, physics, or export test is recorded in the export. Runtime compatibility with Android 17 therefore remains unconfirmed.

### Installation and signing implications

- The modified APK has a different signing certificate from the official release.
- Android will not install it as an update over the official signed app. The official version must be uninstalled first, unless the package ID is changed.
- Future updates to this modified installation must be signed with the same modding keystore. Losing that keystore means the modified app cannot be updated in place.
- The app's built-in updater still points to the official release configuration. A future official update may not install over the modded build because of the signing-certificate mismatch.

## 5. Manifest, permissions, and storage

### Components

- Exported launcher: \`MainActivity\`.
- Exported AndroidX ProfileInstaller receiver, protected by \`android.permission.DUMP\`.
- Non-exported: \`FileManagerActivity\`, FileProvider, and AndroidX startup provider.
- FileProvider authority: \`com.mmdstudio.app.fileprovider\`; configured paths are limited to updater files.

### Permissions

The manifest includes:

- \`INTERNET\`
- \`VIBRATE\`
- Legacy external-storage read/write permissions (limited to older Android versions)
- \`MANAGE_EXTERNAL_STORAGE\`
- \`READ_MEDIA_IMAGES\`, \`READ_MEDIA_AUDIO\`, \`READ_MEDIA_VIDEO\`
- \`REQUEST_INSTALL_PACKAGES\`
- An app-signature-level dynamic receiver permission

The broad storage access is consistent with an editor that imports models, motions, textures, audio, and stages from shared storage. It also means the WebView bridge and bundled JavaScript are important trust boundaries.

## 6. Hidden feature gate

A hidden Settings interaction was identified:

- Ten taps within approximately 1.5 seconds trigger the hidden unlock flow.
- The password verifier uses PBKDF2-HMAC-SHA256 with 20,000 iterations and a fixed salt derived from \`mmdstudio-hidden-v1\`.
- The expected hash is embedded in the APK.
- Unlock state is stored in SharedPreferences under \`feature_gate/unlocked\`.
- Unlocking reveals a hidden fluid-material entry and a body decal/tattoo control group.

Assessment: this is a UI feature gate, not a robust security boundary. Related JavaScript API functions already exist in the application bundle, and a modified APK or local preference change can bypass the UI restriction. The hidden password was not recovered.

## 7. Updater and network behaviour

The updater retrieves signed configuration from the project's GitHub repository, using jsDelivr first and raw GitHub as a fallback.

- Configuration signatures are checked using ECDSA with an embedded P-256 public key.
- The repository's current configuration signature was independently verified with OpenSSL.
- Successful update checks are throttled for six hours; failed attempts for 30 minutes.
- APK downloads are checked against the configured SHA-256 when supplied.
- The updater then opens the APK through the app's FileProvider for Android package installation.

Static inspection found no analytics, advertising, Firebase, Crashlytics, Sentry, or attribution SDKs. No WebSocket, EventSource, or sendBeacon usage was found. The inspected application bundles use local asset/VFS paths; network use was consistent with the documented update flow.

## 8. Security and privacy assessment

The most relevant observations are:

1. **Asset key embedded in the APK:** the encryption is reversible obfuscation, not a meaningful secret boundary.
2. **Powerful JavaScript bridge:** local JavaScript can list external storage, load user files, save exports, and access native functionality. The current design relies on keeping trusted bundled code inside the WebView.
3. **Broad storage permission:** expected for the application's use case, but grants wide access to shared storage.
4. **Hidden gate is bypassable:** it controls UI visibility rather than protecting a privileged backend capability.
5. **Backup enabled:** \`allowBackup=true\` and no explicit backup/data-extraction rules were found.
6. **Logs may contain device information and diagnostic details:** crash and log exports are written to storage and can be shared by the user.
7. **Updater trust:** the signed configuration and APK hash provide useful integrity checks, but control of the repository signing key and update configuration is security-critical.

No clear evidence of telemetry or third-party tracking was found in the inspected code. This is a static-analysis conclusion, not proof about every possible runtime behaviour.

## 9. Third-party and engine inventory

Identified components include:

- AndroidX libraries and Material Components.
- Babylon.js.
- Ammo.js/Bullet physics.
- Havok Physics WASM.
- The application's custom MMD engine and solver.

The APK contains one DEX file with 1,327 classes, including 32 identifiable application classes. No native \`.so\` libraries were found.

## 10. Evidence, limitations, and next steps

### Evidence locations from the original REA workspace

- \`$HOME/re/mmdstudio/REPORT.md\` — detailed REA report.
- \`$HOME/re/mmdstudio/out/\` — structured REA evidence and extracted metadata.
- \`$HOME/re/mmdstudio/apktool_out/\` — decoded manifest, resources, and Smali.
- \`$HOME/re/mmdstudio/decrypted_web/\` — decrypted web assets.
- \`$HOME/re/mmdstudio/extracted/\` — extracted APK contents.
- \`$HOME/re/mmdstudio/config_verify/\` — updater configuration signature verification.
- \`$HOME/re/mmdstudio/mod_build/final/\` — modified APK and signing/build outputs.

These are paths from the Android/AntiGem REA workspace; they are not automatically available in another computer or chat session.

### What is complete

- APK provenance and package analysis.
- Static architecture and WebView/native bridge analysis.
- Asset encryption reverse engineering.
- Successful decryption of all seven encrypted web assets.
- Hidden feature gate analysis.
- Updater, manifest, permissions, storage, and security review.
- Creation and cryptographic/ZIP-alignment verification of a target-SDK-37 decrypted APK.

### What remains

1. Install the modified APK on an Android 17 device.
2. Confirm first launch and WebView startup.
3. Load a PMX/PMD model and VMD motion.
4. Test physics, materials, camera, audio, and stage loading.
5. Test screenshot/recording and export.
6. Confirm the built-in updater does not cause an unwanted update prompt or install failure.
7. Preserve the modding keystore and use it for every future build.

### Overall conclusion

The static REA is complete enough to support APK modding. The seven encrypted web assets are now understood and have plaintext replacements, and the APK build/signing workflow has produced a cryptographically verified Android 17-targeted package. The remaining uncertainty is runtime behaviour on an actual Android 17 device—not the asset decryption mechanism.
