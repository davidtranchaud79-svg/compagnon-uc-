import { useState } from "react";
export default function Tabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <div>
      <div className="flex gap-2 mb-4">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActive(t.id)} className={`px-4 py-2 rounded-xl text-sm ${active === t.id ? "bg-bordeaux text-ivoire" : "bg-ivoire text-marine hover:bg-ivoire/80"}`}>{t.label}</button>
        ))}
      </div>
      <div>{tabs.map(t => active === t.id && <div key={t.id}>{t.content}</div>)}</div>
    </div>
  );
}