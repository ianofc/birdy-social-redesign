import { Home, Compass, MessageCircle, Users, Layers, Settings, User } from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: User, label: "Perfil", id: "profile" },
  { icon: Home, label: "Início", id: "home" },
  { icon: Compass, label: "Explorar", id: "explore" },
  { icon: MessageCircle, label: "Mensagens", id: "messages" },
  { icon: Users, label: "Sua Rede", id: "network" },
  { icon: Layers, label: "Comunidades", id: "communities" },
];

export function LeftSidebar() {
  const [active, setActive] = useState("home");

  return (
    <aside className="fixed left-4 top-1/2 -translate-y-1/2 z-50">
      <nav className="bird-glass-strong rounded-2xl py-4 px-2 flex flex-col items-center gap-1 shadow-lg">
        {navItems.map((item, i) => (
          <div key={item.id}>
            {i === 1 && <div className="w-8 h-px bg-border my-2" />}
            <button
              onClick={() => setActive(item.id)}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
                active === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
              title={item.label}
            >
              <item.icon className="w-5 h-5" />
            </button>
          </div>
        ))}
        <div className="w-8 h-px bg-border my-2" />
        <button
          onClick={() => setActive("settings")}
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
            active === "settings"
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
          title="Configurações"
        >
          <Settings className="w-5 h-5" />
        </button>
      </nav>
    </aside>
  );
}
