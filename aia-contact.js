// Bouton « Copier l'adresse » : affiché seulement si le script tourne.
document.querySelectorAll('[data-copier]').forEach(b => {
    const texte = b.textContent;
    let retour = 0;
    b.hidden = false;
    b.addEventListener('click', async () => {
        let ok = true;
        try { await navigator.clipboard.writeText(b.dataset.copier); }
        catch {
            const adresse = b.previousElementSibling, sel = getSelection(), plage = document.createRange();
            plage.selectNodeContents(adresse); sel.removeAllRanges(); sel.addRange(plage);
            try { ok = document.execCommand('copy'); } catch { ok = false; }
        }
        b.textContent = ok ? 'Adresse copi\u00e9e' : 'Adresse s\u00e9lectionn\u00e9e';
        clearTimeout(retour);
        retour = setTimeout(() => { b.textContent = texte; }, 2500);
    });
});
