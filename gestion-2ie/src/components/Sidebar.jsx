import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Icon = ({ d, size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);
const ICONS = {
    ressources:  "M4 19.5A2.5 2.5 0 0 1 6.5 17H20",
    gestion:     "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
    chevronDown: "M6 9l6 6 6-6",
    dot:         "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    logout:      "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
};
const CATEGORIES = [
    { id:"ressources", label:"Ressources", icon:ICONS.ressources, liens:[
        { path:"/ressources/ecoles",       label:"Écoles"       },
        { path:"/ressources/filieres",     label:"Filières"     },
        { path:"/ressources/cycles",       label:"Cycles"       },
        { path:"/ressources/specialites",  label:"Spécialités"  },
        { path:"/ressources/niveaux",      label:"Niveaux"      },
        { path:"/ressources/parcours",     label:"Parcours"     },
        { path:"/ressources/pays",         label:"Pays"         },
        { path:"/ressources/anneeacademiques", label:"Année Académique" },
        { path:"/ressources/inscriptions", label:"Inscriptions" },
        { path:"/ressources/etudiants",    label:"Étudiants"    },
    ]},
    { id:"gestion", label:"Gestion Étudiants", icon:ICONS.gestion, liens:[
        { path:"/gestion/nouvel-etudiant",  label:"Ajouter un étudiant"  },
        { path:"/gestion/liste-etudiants",  label:"Liste des étudiants"  },
        { path:"/gestion/inscrire-etudiant", label:"Inscrire un étudiant" },
        { path:"/gestion/certificat",       label:"Éditer le certificat d'inscription" },
    ]},
];

function Groupe({ categorie, isOpen, onToggle, currentPath }) {
    const hasActive = categorie.liens.some(l => l.path === currentPath);
    return (
        <div className="sb-group">
            <button className={`sb-group-btn ${isOpen?'open':''} ${hasActive?'has-active':''}`} onClick={onToggle}>
                <span className="sb-group-icon"><Icon d={categorie.icon} size={15}/></span>
                <span className="sb-group-label">{categorie.label}</span>
                <span className={`sb-chevron ${isOpen?'rotated':''}`}><Icon d={ICONS.chevronDown} size={13}/></span>
            </button>
            <div className={`sb-items ${isOpen?'expanded':''}`}>
                {categorie.liens.map(lien => {
                    const actif = currentPath === lien.path;
                    return (
                        <Link key={lien.path} to={lien.path} className={`sb-link ${actif?'active':''}`}>
                            <span className="sb-dot"><Icon d={ICONS.dot} size={6}/></span>
                            {lien.label}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [ouverts, setOuverts] = useState({ ressources:true, gestion:true });
    const [mobileOpen, setMobileOpen] = useState(false);
    const toggle = id => setOuverts(prev => ({ ...prev, [id]: !prev[id] }));
    const handleLogout = () => { logout(); navigate('/login'); };

    const SidebarContent = () => (
        <aside className="val-sidebar">
            <div className="val-sb-header">
                <Link to="/" className="val-logo" onClick={() => setMobileOpen(false)}>
                    <span className="val-logo-icon">♥ 2iE</span>
                    <div className="val-logo-text">
                        <span className="val-logo-title">Gestion</span>
                        <span className="val-logo-sub">Étudiants</span>
                    </div>
                </Link>
            </div>
            <nav className="val-sb-nav">
                <div className="val-nav-label">Navigation</div>
                {CATEGORIES.map(cat => (
                    <Groupe key={cat.id} categorie={cat} isOpen={ouverts[cat.id]}
                            onToggle={() => toggle(cat.id)} currentPath={location.pathname}/>
                ))}
            </nav>
            <div className="val-sb-footer">
                <button className="val-logout-btn" onClick={handleLogout}>
                    <Icon d={ICONS.logout} size={14}/><span>Déconnexion</span>
                </button>
                <div className="val-footer-info">Institut 2iE — 2025/2026</div>
            </div>
        </aside>
    );

    return (
        <>
            <header className="val-topbar d-lg-none">
                <button className="val-burger" onClick={() => setMobileOpen(true)}>
                    <span/><span/><span/>
                </button>
                <span className="val-topbar-title">♥ Gestion 2iE</span>
            </header>
            <div className="val-sidebar-desktop d-none d-lg-flex"><SidebarContent/></div>
            {mobileOpen && (
                <div className="val-overlay" onClick={() => setMobileOpen(false)}>
                    <div className="val-drawer" onClick={e => e.stopPropagation()}>
                        <button className="val-drawer-close" onClick={() => setMobileOpen(false)}>✕</button>
                        <SidebarContent/>
                    </div>
                </div>
            )}
            <style>{`
                :root {
                    --sidebar-w:260px;
                    --val-bg:#fff; --val-surface:#f8f8f8; --val-hover:#f0f0f0;
                    --val-primary:#e91e63; --val-light:#c2185b; --val-gold:#ad1457;
                    --val-text:#333; --val-muted:#666; --val-border:#e0e0e0;
                    --val-active-bg:rgba(233,30,99,0.1);
                }
                .val-sidebar { width:var(--sidebar-w); height:100vh; background:var(--val-bg); border-right:1px solid var(--val-border); display:flex; flex-direction:column; font-family:'DM Sans','Segoe UI',sans-serif; overflow:hidden; }
                .val-sidebar-desktop { position:fixed; top:0; left:0; height:100vh; z-index:100; }
                .val-sb-header { padding:20px 18px 16px; border-bottom:1px solid var(--val-border); flex-shrink:0; }
                .val-logo { display:flex; align-items:center; gap:12px; text-decoration:none; }
                .val-logo-icon { background:linear-gradient(135deg,#e91e63,#ad1457); color:#fff; font-weight:800; font-size:11px; letter-spacing:0.5px; padding:7px 10px; border-radius:8px; flex-shrink:0; box-shadow:0 4px 12px rgba(233,30,99,0.4); }
                .val-logo-text { display:flex; flex-direction:column; line-height:1.15; }
                .val-logo-title { font-size:14px; font-weight:700; color:var(--val-text); letter-spacing:0.3px; }
                .val-logo-sub { font-size:11px; color:var(--val-gold); font-weight:500; letter-spacing:0.8px; text-transform:uppercase; }
                .val-sb-nav { flex:1; overflow-y:auto; padding:12px 0 8px; scrollbar-width:thin; scrollbar-color:var(--val-border) transparent; }
                .val-sb-nav::-webkit-scrollbar { width:4px; }
                .val-sb-nav::-webkit-scrollbar-thumb { background:var(--val-border); border-radius:4px; }
                .val-nav-label { font-size:9.5px; font-weight:700; letter-spacing:1.4px; text-transform:uppercase; color:var(--val-muted); padding:0 18px 8px; }
                .sb-group { margin-bottom:2px; }
                .sb-group-btn { width:100%; display:flex; align-items:center; gap:10px; padding:10px 18px; background:none; border:none; cursor:pointer; color:var(--val-text); font-size:13px; font-weight:600; letter-spacing:0.2px; transition:background 0.2s; }
                .sb-group-btn:hover { background:var(--val-hover); }
                .sb-group-btn.has-active { color:#fff; }
                .sb-group-icon { color:var(--val-primary); flex-shrink:0; opacity:0.9; }
                .sb-group-label { flex:1; text-align:left; }
                .sb-chevron { color:var(--val-muted); transition:transform 0.25s ease; flex-shrink:0; }
                .sb-chevron.rotated { transform:rotate(0deg); }
                .sb-group-btn:not(.open) .sb-chevron { transform:rotate(-90deg); }
                .sb-items { overflow:hidden; max-height:0; transition:max-height 0.3s cubic-bezier(0.4,0,0.2,1); }
                .sb-items.expanded { max-height:500px; }
                .sb-link { display:flex; align-items:center; gap:10px; padding:8px 18px 8px 36px; color:var(--val-muted); text-decoration:none; font-size:12.5px; font-weight:400; transition:color 0.2s,background 0.2s; border-left:2px solid transparent; }
                .sb-link:hover { color:var(--val-text); background:var(--val-hover); }
                .sb-link.active { color:#fff; background:var(--val-active-bg); border-left-color:var(--val-primary); font-weight:600; }
                .sb-dot { color:var(--val-muted); flex-shrink:0; transition:color 0.2s; }
                .sb-link.active .sb-dot { color:var(--val-primary); }
                .val-sb-footer { padding:14px 18px; border-top:1px solid var(--val-border); flex-shrink:0; display:flex; flex-direction:column; gap:8px; }
                .val-logout-btn { display:flex; align-items:center; gap:8px; background:rgba(233,30,99,0.1); border:1px solid rgba(233,30,99,0.25); border-radius:8px; padding:8px 12px; color:var(--val-light); font-size:12.5px; cursor:pointer; transition:background 0.2s; width:100%; }
                .val-logout-btn:hover { background:rgba(233,30,99,0.22); }
                .val-footer-info { font-size:10.5px; color:var(--val-muted); text-align:center; }
                .val-topbar { position:sticky; top:0; z-index:200; height:52px; background:var(--val-bg); border-bottom:1px solid var(--val-border); display:flex; align-items:center; padding:0 16px; gap:14px; }
                .val-burger { background:none; border:none; cursor:pointer; display:flex; flex-direction:column; gap:5px; padding:4px; }
                .val-burger span { display:block; width:22px; height:2px; background:var(--val-text); border-radius:2px; }
                .val-topbar-title { font-size:14px; font-weight:700; color:var(--val-text); }
                .val-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.65); z-index:300; backdrop-filter:blur(2px); }
                .val-drawer { position:absolute; top:0; left:0; height:100%; width:var(--sidebar-w); background:var(--val-bg); overflow-y:auto; }
                .val-drawer-close { position:absolute; top:10px; right:12px; background:none; border:none; color:var(--val-muted); font-size:18px; cursor:pointer; z-index:1; }
                @media (min-width:992px) { body { margin-left:var(--sidebar-w); } }
            `}</style>
        </>
    );
}

export default Sidebar;
