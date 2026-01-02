import { useFeedStore } from "../Store/feedStore"

function Feed() {
  const events = useFeedStore((state) => state.events)

  return (
    <aside className="w-full md:w-80 border-l border-slate-800 bg-slate-950/60">
      <div className="h-full flex flex-col">
        <div className="px-4 py-3 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-slate-100">
            Live Activity
          </h2>
          <p className="text-xs text-slate-500">
            Reactions and comments (local only for now)
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {events.length === 0 ? (
            <p className="text-xs text-slate-500">
              No activity yet. React or comment on an image!
            </p>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                className="bg-slate-900/80 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200"
              >
                {event.type === 'reaction' ? (
                  <p>
                    Reacted {event.emoji} to{' '}
                    <span className="font-medium">
                      {event.imageDescription}
                    </span>
                  </p>
                ) : (
                  <p>
                    Commented “{event.text}” on{' '}
                    <span className="font-medium">
                      {event.imageDescription}
                    </span>
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  )
}

export default Feed
