import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useApp } from '../lib/store';

function ConversationPreview({
  conversation,
  active,
  onClick,
}: {
  conversation: {
    id: string;
    withName: string;
    initials: string;
    offerTitle: string;
    messages: { text: string; author: 'me' | 'them'; time: string }[];
  };
  active: boolean;
  onClick: () => void;
}) {
  const last = conversation.messages[conversation.messages.length - 1];
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'w-full rounded-xl p-4 text-left transition-all duration-200',
        active
          ? 'bg-gradient-to-r from-indigo-500/15 to-violet-500/10 ring-1 ring-indigo-500/40'
          : 'hover:bg-slate-800/60',
      ].join(' ')}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/30 text-xs font-bold text-indigo-300 ring-1 ring-indigo-500/30">
          {conversation.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-semibold text-white">{conversation.withName}</p>
            {last && <span className="shrink-0 text-xs text-slate-500">{last.time}</span>}
          </div>
          <p className="truncate text-xs text-indigo-400">{conversation.offerTitle}</p>
          {last && (
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {last.author === 'me' ? 'Vous : ' : ''}
              {last.text}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

export default function Messages() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, conversations, sendMessage } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Conversation ciblée depuis le bouton « Contacter » d'une offre
  const preselectedId = (location.state as { conversationId?: string } | null)?.conversationId ?? null;

  const selected = useMemo(
    () => conversations.find((c) => c.id === selectedId) ?? null,
    [conversations, selectedId],
  );

  useEffect(() => {
    if (preselectedId) {
      setSelectedId(preselectedId);
      setMobileThreadOpen(true);
      navigate(location.pathname, { replace: true, state: null });
    } else if (!selectedId && conversations.length > 0) {
      setSelectedId(conversations[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedId, conversations.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected?.messages.length, selectedId]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim() || !selectedId) return;
    sendMessage(selectedId, draft.trim());
    setDraft('');
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Messagerie</h1>
        <p className="mt-2 text-slate-400">
          Discutez avec les freelances pour cadrer vos trocs et vos missions.
        </p>
      </div>

      <div className="grid overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 md:grid-cols-[320px_1fr]">
        {/* Liste des conversations */}
        <div
          className={`border-slate-800 md:border-r ${mobileThreadOpen ? 'hidden md:block' : 'block'}`}
        >
          <div className="border-b border-slate-800/80 px-5 py-4">
            <p className="text-sm font-semibold text-white">Conversations</p>
          </div>
          <div className="max-h-[300px] space-y-1 overflow-y-auto p-2 md:max-h-[560px]">
            {conversations.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-slate-500">
                Aucune conversation pour le moment. Contactez un freelance depuis une offre.
              </p>
            ) : (
              conversations.map((c) => (
                <ConversationPreview
                  key={c.id}
                  conversation={c}
                  active={c.id === selectedId}
                  onClick={() => {
                    setSelectedId(c.id);
                    setMobileThreadOpen(true);
                  }}
                />
              ))
            )}
          </div>
        </div>

        {/* Fil de discussion */}
        <div
          className={`flex min-h-[420px] flex-col md:border-l-0 ${mobileThreadOpen ? '' : 'hidden md:flex'}`}
        >
          {selected ? (
            <>
              <div className="flex items-center gap-3 border-b border-slate-800/80 px-5 py-4">
                <button
                  type="button"
                  onClick={() => setMobileThreadOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white md:hidden"
                  aria-label="Retour aux conversations"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-600/30 text-xs font-bold text-indigo-300 ring-1 ring-indigo-500/30">
                  {selected.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{selected.withName}</p>
                  <Link
                    to="/services"
                    className="truncate text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    {selected.offerTitle}
                  </Link>
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5 md:max-h-[440px]">
                {selected.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.author === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={[
                        'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[70%]',
                        m.author === 'me'
                          ? 'rounded-br-sm bg-gradient-to-r from-indigo-500 to-violet-600 text-white'
                          : 'rounded-bl-sm bg-slate-800 text-slate-200',
                      ].join(' ')}
                    >
                      <p>{m.text}</p>
                      <p
                        className={`mt-1 text-right text-[10px] ${
                          m.author === 'me' ? 'text-indigo-200/70' : 'text-slate-500'
                        }`}
                      >
                        {m.time}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              <form
                onSubmit={handleSend}
                className="flex items-center gap-3 border-t border-slate-800/80 p-4"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Écrivez votre message..."
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="submit"
                  disabled={draft.trim() === ''}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-400 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                  aria-label="Envoyer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-slate-500">
              Sélectionnez une conversation à gauche.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
