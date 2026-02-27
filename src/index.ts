import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


enum StatutLivre {
    Disponible = "DISPONIBLE",
    Emprunte = "EMPRUNTE"
}

interface ILivre {
    id: number;
    titre: string;
    auteur: string;
    statut: StatutLivre;
}


class Library {
    private livres: ILivre[] = []; 

    
    async ajouterLivre(titre: string, auteur: string): Promise<void> {
        const nouveauLivre = await prisma.livre.create({
            data: {
                titre: titre,
                auteur: auteur,
                statut: StatutLivre.Disponible
            }
        });
        console.log(`Enregistré en base : ${nouveauLivre.titre} (ID: ${nouveauLivre.id})`);
    }

   
    async afficherInventaire(): Promise<void> {
        const livres = await prisma.livre.findMany();
        console.log("\n--- INVENTAIRE REEL (base de donnée) ---");
        if (livres.length === 0) {
            console.log("La base de donnés est vide.");
        } else {
            livres.forEach(l => {
                console.log(`${l.id}. ${l.titre} - ${l.auteur} [${l.statut}]`);
            });
        }
    }

    async emprunter(id: number): Promise<void> {
        try {
            const livreMisAJour = await  prisma.livre.update({
               where: { id: id },
               data: { statut:StatutLivre.Emprunte }

            });
            console.log(`Succès : Vous avez emprunté "${livreMisAJour.titre}"`);
        } catch(error) {
            console.log(`Erreur : le livre av ec l'ID ${id} n'existe pas.`);
        }
    }
    
}


async function main() {
    const maBiblio = new Library();

    await maBiblio.ajouterLivre("L'Alchimiste", "Paulo Coelho");
    await maBiblio.ajouterLivre("Le petit Prince", "Antoine de Saint-Exupéry");
    console.log("\nTentative d'emprunt du livre ID 1...");
    await maBiblio.emprunter(1);
    await maBiblio.afficherInventaire();
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });


