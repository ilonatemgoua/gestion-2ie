import { Link } from 'react-router-dom';

const cards = [
    { title: "Écoles",       icon: "🏫", path: "/ressources/ecoles",       color: "#e91e63" },
    { title: "Filières",     icon: "📚", path: "/ressources/filieres",     color: "#ad1457" },
    { title: "Cycles",       icon: "🔄", path: "/ressources/cycles",       color: "#c2185b" },
    { title: "Spécialités",  icon: "🎯", path: "/ressources/specialites",  color: "#d81b60" },
    { title: "Niveaux",      icon: "📊", path: "/ressources/niveaux",      color: "#e91e63" },
    { title: "Parcours",     icon: "🗺️", path: "/ressources/parcours",     color: "#ad1457" },
    { title: "Pays",         icon: "🌍", path: "/ressources/pays",         color: "#c2185b" },
    { title: "Année Académique", icon: "📅", path: "/ressources/anneeacademiques", color: "#d81b60" },
    { title: "Inscriptions", icon: "📝", path: "/ressources/inscriptions", color: "#e91e63" },
    { title: "Étudiants",    icon: "👨‍🎓", path: "/ressources/etudiants",    color: "#ad1457" },
    { title: "Ajouter étudiant", icon: "➕", path: "/gestion/nouvel-etudiant", color: "#880e4f" },
    { title: "Liste étudiants",  icon: "👥", path: "/gestion/liste-etudiants", color: "#c2185b" },
    { title: "Inscrire étudiant", icon: "✍️", path: "/gestion/inscrire-etudiant", color: "#d81b60" },
    { title: "Certificat d'inscription", icon: "📄", path: "/gestion/certificat", color: "#e91e63" },
];

function Dashboard() {
    return (
        <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>
            <div style={{ marginBottom: 32 }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#e91e63', margin: '0 0 6px', letterSpacing: '-0.3px' }}>
                    ♥ Bienvenue sur la plateforme de gestion des étudiants
                </h1>
                <p style={{ color: 'rgba(0,0,0,0.6)', fontSize: '0.9rem', margin: 0 }}>
                    Institut 2iE — Simplifiez la gestion académique avec notre système complet pour écoles, filières, étudiants et inscriptions.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: 16,
            }}>
                {cards.map(c => (
                    <Link key={c.path} to={c.path} style={{ textDecoration: 'none' }}>
                        <div style={{
                            background: '#fff',
                            border: '1px solid rgba(233,30,99,0.3)',
                            borderRadius: 16,
                            padding: '22px 20px',
                            transition: 'transform 0.18s, box-shadow 0.18s, background 0.18s',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.background = 'rgba(233,30,99,0.05)';
                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(233,30,99,0.2)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.transform = '';
                            e.currentTarget.style.background = '#fff';
                            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                        }}>
                            <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#333' }}>{c.title}</div>
                            <div style={{ marginTop: 10, height: 3, width: 32, background: c.color, borderRadius: 2 }} />
                        </div>
                    </Link>
                ))}
            </div>

            <div style={{
                marginTop: 32,
                background: 'rgba(233,30,99,0.05)',
                border: '1px solid rgba(233,30,99,0.15)',
                borderRadius: 16,
                padding: '20px 24px',
            }}>
                <p style={{ color: 'rgba(0,0,0,0.6)', fontSize: '0.82rem', margin: 0, lineHeight: 1.7 }}>
                    <strong style={{ color: '#e91e63' }}>💡 Guide rapide :</strong> Commencez par créer les <strong>Écoles</strong> puis les <strong>Filières</strong>, <strong>Cycles</strong>, <strong>Spécialités</strong>, <strong>Niveaux</strong> et enfin les <strong>Parcours</strong> avant d'ajouter des étudiants.
                </p>
            </div>
        </div>
    );
}
export default Dashboard;
