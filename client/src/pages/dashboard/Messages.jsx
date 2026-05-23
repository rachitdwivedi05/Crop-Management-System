import { Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { chatRows } from '../../data/platformData';
import { platformService } from '../../services/platformService';

export default function Messages() {
  const [chats, setChats] = useState(chatRows);
  const [selected, setSelected] = useState(chatRows[0]);

  useEffect(() => {
    platformService.getChats().then((data) => {
      setChats(data.length ? data : chatRows);
      setSelected(data[0] || chatRows[0]);
    });
  }, []);

  return (
    <>
      <PageHeader eyebrow="Messages" title="Buyer and farmer conversations" description="Socket.io-ready messaging workspace for negotiation, dispatch, and payment coordination." />
      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <section className="card space-y-3">
          {chats.map((chat) => (
            <button key={chat.name || chat._id} className="w-full rounded-2xl bg-slate-50 p-4 text-left transition hover:bg-field-50 dark:bg-slate-950 dark:hover:bg-field-500/10" onClick={() => setSelected(chat)}>
              <p className="font-bold">{chat.name || chat.participants?.[0]?.name}</p>
              <p className="mt-1 truncate text-sm text-slate-500">{chat.message || chat.messages?.at(-1)?.body || 'No messages yet'}</p>
            </button>
          ))}
        </section>
        <section className="card flex min-h-[520px] flex-col">
          <div className="border-b border-slate-100 pb-4 dark:border-white/10"><h2 className="text-lg font-bold">{selected?.name || 'Conversation'}</h2><p className="text-sm text-slate-500">Usually replies within 20 minutes</p></div>
          <div className="flex-1 space-y-3 py-5">
            {['Can you confirm quantity and dispatch timeline?', selected?.message || 'Yes, stock is available.'].map((message, index) => <div key={message} className={`max-w-[75%] rounded-2xl p-4 text-sm ${index % 2 ? 'ml-auto bg-field-600 text-white' : 'bg-slate-50 dark:bg-slate-950'}`}>{message}</div>)}
          </div>
          <div className="flex gap-3"><input className="input" placeholder="Type a message" /><button className="btn-primary"><Send size={18} /></button></div>
        </section>
      </div>
    </>
  );
}
