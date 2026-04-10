export type GlobalHotkeyCommand =
  | "voice-toggle-mute"
  | "voice-toggle-deafen"
  | "voice-toggle-camera"
  | "voice-toggle-screenshare";

type Callback = (command: GlobalHotkeyCommand) => void;

class ExtensionBridge {
  private listeners = new Set<Callback>();
  private ready = false;

  constructor() {
    window.addEventListener("message", (event) => {
      if (event.data?.type === "STOAT_EXTENSION_READY") {
        this.ready = true;
        console.log("[ExtensionBridge] ✅ Extension detected");
      }

      if (event.data?.type === "STOAT_GLOBAL_HOTKEY") {
        const command = event.data.command as GlobalHotkeyCommand;
        console.log("[ExtensionBridge] 🎯 Global hotkey:", command);
        this.listeners.forEach((cb) => cb(command));
      }
    });
  }

  isAvailable(): boolean {
    return this.ready;
  }

  onGlobalHotkey(callback: Callback): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }
}

export const extensionBridge = new ExtensionBridge();