import toast from 'react-hot-toast';
import { registerSW } from 'virtual:pwa-register';

export function registerAppServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      toast(
        (t) => (
          <div className="flex items-center gap-3 text-sm">
            <span>New update ready</span>
            <button
              type="button"
              onClick={() => {
                toast.dismiss(t.id);
                void updateSW(true);
              }}
              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#c25934] text-white hover:bg-[#a84826] transition"
            >
              Reload
            </button>
          </div>
        ),
        {
          id: 'pwa-update',
          duration: 15000,
        }
      );
    },
    onOfflineReady() {
      toast.success('App ready for offline study', {
        id: 'pwa-offline-ready',
        duration: 2800,
      });
    },
  });
}
