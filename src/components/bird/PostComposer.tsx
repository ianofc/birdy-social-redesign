import { Image, Video, Smile, Send } from "lucide-react";
import { useState } from "react";

export function PostComposer() {
  const [text, setText] = useState("");

  return (
    <div className="bird-glass-strong rounded-2xl p-5 mb-6 shadow-sm">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">
          IA
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="No que você está pensando?"
          className="flex-1 bg-transparent resize-none outline-none text-foreground placeholder:text-muted-foreground min-h-[40px] pt-2"
          rows={1}
        />
      </div>
      <div className="flex items-center justify-between border-t border-border pt-3">
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors text-primary">
            <Image className="w-5 h-5" />
          </button>
          <button className="w-9 h-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors text-destructive">
            <Video className="w-5 h-5" />
          </button>
          <button className="w-9 h-9 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors text-amber-500">
            <Smile className="w-5 h-5" />
          </button>
        </div>
        <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-md">
          Publicar <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
