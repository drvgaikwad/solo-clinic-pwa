import React, { useEffect, useState } from 'react';
import { requestPersistentStorage } from './lib/offlineDb';
import { ConsultationPad } from './pages/ConsultationPad';

export default function App() {
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    requestPersistentStorage();
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {!isOnline && (
        <div className="bg-amber-600 text-white text-center text-xs font-semibold py-1.5 px-3">
          Offline Mode Active - Local clinical entries & PDF Rx remain available and will sync automatically.
        </div>
      )}
      <ConsultationPad />
    </div>
  );
}
