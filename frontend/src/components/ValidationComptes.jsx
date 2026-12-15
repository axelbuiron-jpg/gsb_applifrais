import { useEffect, useState } from "react";
import { AuthAPI } from "../services/api";

export default function ValidationComptes() {
    const [comptes, setComptes] = useState([]);
    const [erreur, setErreur] = useState("");
    const [actionEnCours, setActionEnCours] = useState("");
    const [chargement, setChargement] = useState(true);

    useEffect(() => {
        let actif = true;
        AuthAPI.listerComptesEnAttente()
            .then((resultat) => {
                if (actif) setComptes(resultat);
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
    }, []);

    async function valider(compte) {
        setErreur("");
        setActionEnCours(`${compte._id}:valider`);
        try {
            await AuthAPI.validerCompteComptable(compte._id);
            setComptes((courants) => courants.filter((courant) => courant._id !== compte._id));
        } catch (err) {
            setErreur(err.message);
        } finally {
            setActionEnCours("");
        }
    }

    async function refuser(compte) {
        if (!window.confirm(`Refuser la demande de ${compte.prenom} ${compte.nom} ?`)) return;
        setErreur("");
        setActionEnCours(`${compte._id}:refuser`);
        try {
            await AuthAPI.refuserCompteComptable(compte._id);
            setComptes((courants) => courants.filter((courant) => courant._id !== compte._id));
        } catch (err) {
            setErreur(err.message);
        } finally {
            setActionEnCours("");
        }
    }

    return (
        <section>
            <h1>Validation des comptes comptables</h1>
            <p className="validation-intro">
                Confirmez les demandes de rôle comptable en attente.
            </p>
            {erreur && <p className="banniere-erreur" role="alert">{erreur}</p>}
            {chargement ? <p>Chargement des demandes…</p> : comptes.length === 0 ? (
                <p className="validation-vide">Aucune demande en attente.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>E-mail</th>
                            <th>Demande</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {comptes.map((compte) => (
                            <tr key={compte._id}>
                                <td>{compte.prenom} {compte.nom}</td>
                                <td>{compte.email}</td>
                                <td>Comptable</td>
                                <td className="actions-validation">
                                    <button
                                        type="button"
                                        onClick={() => valider(compte)}
                                        disabled={actionEnCours !== ""}
                                    >
                                        {actionEnCours === `${compte._id}:valider` ? "Validation…" : "Valider"}
                                    </button>
                                    <button
                                        type="button"
                                        className="bouton-refus"
                                        onClick={() => refuser(compte)}
                                        disabled={actionEnCours !== ""}
                                    >
                                        {actionEnCours === `${compte._id}:refuser` ? "Refus…" : "Refuser"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}
