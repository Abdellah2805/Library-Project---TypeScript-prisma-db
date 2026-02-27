var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
var StatutLivre;
(function (StatutLivre) {
    StatutLivre["Disponible"] = "DISPONIBLE";
    StatutLivre["Emprunte"] = "EMPRUNTE";
})(StatutLivre || (StatutLivre = {}));
class Library {
    constructor() {
        this.livres = [];
    }
    ajouterLivre(titre, auteur) {
        return __awaiter(this, void 0, void 0, function* () {
            const nouveauLivre = yield prisma.livre.create({
                data: {
                    titre: titre,
                    auteur: auteur,
                    statut: StatutLivre.Disponible
                }
            });
            console.log(`Enregistré en base : ${nouveauLivre.titre} (ID: ${nouveauLivre.id})`);
        });
    }
    afficherInventaire() {
        return __awaiter(this, void 0, void 0, function* () {
            const livres = yield prisma.livre.findMany();
            console.log("\n--- INVENTAIRE REEL (base de donnée) ---");
            if (livres.length === 0) {
                console.log("La base de donnés est vide.");
            }
            else {
                livres.forEach(l => {
                    console.log(`${l.id}. ${l.titre} - ${l.auteur} [${l.statut}]`);
                });
            }
        });
    }
    emprunter(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const livreMisAJour = yield prisma.livre.update({
                    where: { id: id },
                    data: { statut: StatutLivre.Emprunte }
                });
                console.log(`Succès : Vous avez emprunté "${livreMisAJour.titre}"`);
            }
            catch (error) {
                console.log(`Erreur : le livre av ec l'ID ${id} n'existe pas.`);
            }
        });
    }
}
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const maBiblio = new Library();
        yield maBiblio.ajouterLivre("L'Alchimiste", "Paulo Coelho");
        yield maBiblio.ajouterLivre("Le petit Prince", "Antoine de Saint-Exupéry");
        console.log("\nTentative d'emprunt du livre ID 1...");
        yield maBiblio.emprunter(1);
        yield maBiblio.afficherInventaire();
    });
}
main()
    .catch(e => console.error(e))
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));
//# sourceMappingURL=index.js.map