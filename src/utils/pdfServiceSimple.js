import jsPDF from "jspdf";

export const pdfService = {

    exportProjectsToPDF: (projects, fileName = "projets") => {
        try {
            const doc = new jsPDF();

            // ==== En-tête ====
            doc.setFillColor(99, 102, 241);
            doc.rect(0, 0, 210, 30, "F");
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(18);
            doc.text("RAPPORT DES PROJETS", 105, 15, { align: "center" });

            doc.setFontSize(10);
            doc.text(`Généré le ${new Date().toLocaleDateString("fr-FR")}`, 105, 23, { align: "center" });

            // ==== Résumé ====
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(14);
            doc.text("Résumé des Projets", 14, 45);

            const totalProjects = projects.length;
            const activeProjects = projects.filter(p => p.status === "active" || p.status === "En cours").length;
            const completedProjects = projects.filter(p => p.status === "completed" || p.status === "Terminé").length;

            doc.setFontSize(11);
            doc.text(`Total des projets : ${totalProjects}`, 14, 60);
            doc.text(`Projets actifs : ${activeProjects}`, 14, 68);
            doc.text(`Projets terminés : ${completedProjects}`, 14, 76);

            // ==== Tableau ====
            let y = 100;
            doc.setFillColor(230, 230, 230);
            doc.rect(14, y, 182, 8, "F");

            doc.setFontSize(10);
            doc.text("Projet", 18, y + 5);
            doc.text("Client", 70, y + 5);
            doc.text("Statut", 110, y + 5);
            doc.text("Budget", 145, y + 5);
            doc.text("Progression", 175, y + 5);

            y += 14;

            const cleanText = (text) => {
                if (typeof text !== 'string') return String(text);
                return text
                    .replace(/&[^;]+;/g, '') // Supprime les entités HTML
                    .replace(/[^\w\sàâäéèêëïîôöùûüçÀÂÄÉÈÊËÏÎÔÖÙÛÜÇ.,!?@#$%^&*()\-+=<>/[\]{}:;'"|\\~`]/g, '') // Garde les caractères autorisés avec accents
                    .normalize('NFC')
                    .trim();
            };
            
            projects.forEach((p, i) => {
                if (y > 270) {
                    doc.addPage();
                    y = 20;
                }

                if (i % 2 === 0) {
                    doc.setFillColor(245, 245, 245);
                    doc.rect(14, y - 4, 182, 8, "F");
                }

                doc.setTextColor(0, 0, 0);

                doc.text(cleanText(p.name), 18, y);
                doc.text(cleanText(p.client), 70, y);
                doc.text(cleanText(p.status), 110, y);
                
                // Budget : affichage direct comme texte, sans cast
                doc.text(p.budget ? String(p.budget) : "N/A", 145, y, { align: "left" });

                doc.text((p.progress || 0) + "%", 175, y);
                y += 10;
            });

            // ==== Pied de page ====
            const totalPages = doc.internal.getNumberOfPages();
            for (let i = 1; i <= totalPages; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(120, 120, 120);
                doc.text(`Page ${i}/${totalPages}`, 195, 285, { align: "right" });
            }

            doc.save(`${fileName}-${new Date().toISOString().split("T")[0]}.pdf`);
            return true;

        } catch (e) {
            console.error("Erreur export PDF :", e);
            return false;
        }
    },

    exportAnalyticsToPDF: (analyticsData, fileName = 'rapport-analytique') => {
        try {
        const doc = new jsPDF();
        
        // Configuration de l'encodage
        doc.setLanguage('fr-FR');
        
        // En-tête
        doc.setFillColor(99, 102, 241);
        doc.rect(0, 0, 210, 35, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.text('RAPPORT ANALYTIQUE', 105, 18, { align: 'center' });
        doc.setFontSize(10);
        doc.text('Tableau de Bord de Performance des Projets', 105, 25, { align: 'center' });
        doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 105, 30, { align: 'center' });
        
        // Section Résumé
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(16);
        doc.text('MÉTRIQUES DE PERFORMANCE', 14, 50);
        
        let yPosition = 65;
        
        // Métriques
        analyticsData.forEach((item, index) => {
            if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
            }
            
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text(pdfService.cleanTextSafe(item.metric), 14, yPosition);
            
            doc.setFont(undefined, 'normal');
            doc.text(pdfService.cleanTextSafe(item.value), 100, yPosition);
            
            // Indicateur de tendance
            const trendColor = item.trend.startsWith('+') ? [34, 197, 94] : [239, 68, 68];
            doc.setTextColor(...trendColor);
            doc.text(pdfService.cleanTextSafe(item.trend), 150, yPosition);
            
            doc.setTextColor(100, 100, 100);
            doc.setFontSize(10);
            doc.text(pdfService.cleanTextSafe(item.category), 170, yPosition);
            
            doc.setTextColor(0, 0, 0);
            yPosition += 15;
        });
        
        // Section Recommandations
        yPosition += 10;
        doc.setFontSize(14);
        doc.text('RECOMMANDATIONS', 14, yPosition);
        
        yPosition += 15;
        doc.setFontSize(10);
        const recommendations = [
            '• Maintenir le taux de réussite actuel',
            '• Continuer à réduire les délais de livraison',
            '• Surveiller l\'utilisation du budget',
            '• Capitaliser sur la satisfaction client élevée'
        ];
        
        recommendations.forEach(rec => {
            doc.text(pdfService.cleanTextSafe(rec), 20, yPosition);
            yPosition += 8;
        });
        
        // Pied de page
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(100, 100, 100);
            doc.text('Rapport Confidentiel - Usage Interne', 14, 285);
            doc.text(`Page ${i} / ${pageCount}`, 195, 285, { align: 'right' });
        }
        
        doc.save(`${fileName}-${new Date().toISOString().split('T')[0]}.pdf`);
        return true;
        
        } catch (error) {
        console.error('Erreur export PDF analytique:', error);
        return false;
        }
    },

    // Helper functions
    getStatusText: (status) => {
        const statusMap = {
        'planned': 'Planifié',
        'active': 'En cours',
        'completed': 'Terminé',
        'on-hold': 'En attente',
        'Planifié': 'Planifié',
        'En cours': 'En cours',
        'Terminé': 'Terminé',
        'En attente': 'En attente'
        };
        return statusMap[status] || status;
    },

    getPriorityText: (priority) => {
        const priorityMap = {
        'high': 'Élevée',
        'medium': 'Moyenne',
        'low': 'Basse',
        'Élevée': 'Élevée',
        'Moyenne': 'Moyenne',
        'Basse': 'Basse'
        };
        return priorityMap[priority] || priority;
    },

    // NOUVELLE FONCTION : Nettoyage sécurisé qui garde les accents
    cleanTextSafe: (text) => {
        if (typeof text !== 'string') return String(text);
        
        // Supprimer seulement les entités HTML problématiques
        return text
        .replace(/&[^;]+;/g, '') // Supprime les entités HTML
        .replace(/[^\w\sàâäéèêëïîôöùûüçÀÂÄÉÈÊËÏÎÔÖÙÛÜÇ.,!?@#$%^&*()\-+=<>/[\]{}:;'"|\\~`]/g, '') // Garde les caractères autorisés AVEC accents
        .normalize('NFC'); // Utiliser NFC pour garder les accents intacts
    },

    // Ancienne fonction (à éviter)
    cleanText: (text) => {
        if (typeof text !== 'string') return String(text);
        return text
        .replace(/&[^;]+;/g, '')
        .normalize('NFC'); // Simplifié pour garder les accents
    }
};