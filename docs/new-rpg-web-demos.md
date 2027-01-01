# Web RPG demos (2027-01-01)

Both public browser demos are Godot 4.8 single-threaded Compatibility exports. Only the executable game data, necessary HTML/runtime, splash/icon assets, notices and curated screenshots are distributed. The private game source repositories remain private.

- Yggdrasil Online: source tree identical to main 7ec39e5b5dd99cd23afa2a8fa303ca9d7479f003; verified existing build 6e8ccff92e654183a01499fdb8ab4926b9a5b14f. PC offline prototype, fourteen fields. The HTML shell restricts connections to the same origin; public multiplayer is not deployed. Select Offline on the title screen. No January 1 unmerged mobile change is included.
- Oath of Azure Thunder: exact merged main 89be9129ac7f5f79244b77d41b25259989bac5f1, private web-export CI run 53109753433. Japanese demo covering Chapters 1–6; the full original novel and development files are not distributed.

The stable v0.1.0 directories retain browser-local Godot save scope on future releases. Public pack names are versioned; `scripts/game-packs/studio-demos.json` records source pack size, SHA-256 and compressed part count, verified at build time. Use the identical verified single-threaded Godot runtime already used by Survivors and Yoiyami Kaidan. Pack parts are stored outside public and unpacked only after verification. Old localhost saves do not automatically transfer to the production domain; progress stays on the same browser and site.

First downloads are about 60 MB and 126 MB respectively (uncompressed file sizes). No public backend, account or payments changes; existing three game URLs and saves remain unchanged. Actual mobile hardware has not been verified.
