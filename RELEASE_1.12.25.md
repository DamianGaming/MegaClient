# MegaClient 1.12.25

- Removed the local Minecraft server hosting feature, including its renderer page, IPC bridge, main-process service, startup initialisation and shutdown hooks. Existing files in the user's data directory are not deleted.
- Kept the partner Servers page and WillowSMP connection (`play.willowsmp.co.uk`) intact.
- Reworked Discover sorting and category filters to use the launcher's own dropdown component and responsive sizing.
- Discover now checks the selected instance's installed mods, resource packs and shaders and marks matching projects as **Installed** instead of offering a duplicate install action. It also recognises the selected instance's active modpack.
- Manage now displays clear **Enabled** / **Disabled** labels beside mod, resource-pack and shader toggles.
- Refined the WillowSMP server card with calmer spacing, a more balanced icon area, subtle hover feedback and reduced-motion support.
- Kept the protected Minecraft 26.2 and 26.3 client payloads and the launch responsiveness changes unchanged.
