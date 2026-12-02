import { useState } from 'react';

// A reset button that asks first, in the page: "Reset?" → Yes, reset / Cancel.
export default function ConfirmReset({ what, detail, onReset, label = 'Reset progress' }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <button type="button" className="ghost reset-btn" onClick={() => setAsking(true)}>↺ {label}</button>;
  return (
    <div className="confirm" role="alertdialog" aria-labelledby="confirm-q" aria-describedby="confirm-d">
      <p id="confirm-q"><b>Reset your progress in {what}?</b></p>
      <p id="confirm-d" className="small">{detail} This can't be undone.</p>
      <div className="confirm-actions">
        <button type="button" className="primary danger" onClick={() => { onReset(); setAsking(false); }}>Yes, reset</button>
        <button type="button" className="ghost" autoFocus onClick={() => setAsking(false)}>Cancel</button>
      </div>
    </div>
  );
}
