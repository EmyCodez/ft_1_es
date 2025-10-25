import React, { useState } from 'react';

export default function TwoFactorSetup() {
  const [qr, setQr] = useState<string | null>(null);
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-medium">2FA Setup (demo)</h3>
      {qr ? <img src={qr} alt="qr" /> : <button className="mt-2 btn" onClick={() => setQr('data:image/png;base64,...')}>Generate</button>}
    </div>
  );
}
