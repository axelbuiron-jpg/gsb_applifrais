import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthAPI, setSession } from "../services/api";

export default function SuiviValidation() {
    const [profil, setProfil] = useState(null);
    const [erreur, setErreur] = useState("");
    const [chargement, setChargement] = useState(true);
    const nav = useNavigate();

    useEffect(() => {
        let actif = true;
        AuthAPI.me()
            .then(async (resultat) => {
                if (!actif) return;
                setProfil(resultat);
                if (resultat.role === "comptable" && resultat.statutCompte === "valide") {
                    const session = await AuthAPI.refresh();
                    if (!actif) return;
                    setSession(session.token, session.visiteur);
                    nav("/", { replace: true });
                }
            })
            .catch((err) => {
                if (actif) setErreur(err.message);
            })
            .finally(() => {
                if (actif) setChargement(false);
            });
        return () => {
            actif = false;
        };
    }, [nav]);

    return (
        <section>
            <h1>Suivi de validation du compte</h1>
            {erreur && <p className="banniere-erreur" role="alert">{erreur}</p>}
            {chargement ? <p>Vérification du statut…</p> : (
                <div className="validation-statut">
                    <span className={`statut-pastille ${profil?.statutCompte === "valide" ? "statut-valide" : ""}`}>
                        {profil?.statutCompte === "valide" ? "Validé" : "En attente"}
                    </span>
                    <p>
                        {profil?.statutCompte === "valide"
                            ? "Votre demande a été validée. Votre compte est désormais comptable."
                            : "Votre demande est en attente de validation par un autre comptable."}
                    </p>
                </div>
            )}
        </section>
    );
}
