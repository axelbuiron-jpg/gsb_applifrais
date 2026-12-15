import { NavLink, Outlet, Link } from "react-router-dom";
import { getVisiteur, logout } from "../services/api";

export default function Layout() {
    const v = getVisiteur();
    const demandeComptableEnAttente =
        v?.role === "visiteur"
        && v?.roleDemande === "comptable"
        && v?.statutCompte === "en_attente";
    const classeBarre = v?.role === "comptable"
        ? " barre-comptable"
        : demandeComptableEnAttente
            ? " barre-en-attente"
            : " barre-visiteur";
    return (
        <>
            <header className={`barre${classeBarre}`}>
                <Link to="/">GSB AppliFrais</Link>
                {v?.role === "comptable" && (
                    <>
                        <NavLink
                            to="/statistiques"
                            className={({ isActive }) =>
                                `lien-statistiques${isActive ? " actif" : ""}`}
                        >
                            Statistiques
                        </NavLink>
                        <NavLink
                            to="/validation-comptes"
                            className={({ isActive }) =>
                                `lien-statistiques${isActive ? " actif" : ""}`}
                        >
                            Validations
                        </NavLink>
                    </>
                )}
                {demandeComptableEnAttente && (
                    <NavLink
                        to="/suivi-validation"
                        className={({ isActive }) =>
                            `lien-statistiques${isActive ? " actif" : ""}`}
                    >
                        Suivi du compte
                    </NavLink>
                )}
                <span>{v?.prenom} {v?.nom} — {v?.role}</span>
                <button onClick={logout}>Déconnexion</button>
            </header>
            <main><Outlet /></main>
        </>
    );
}
