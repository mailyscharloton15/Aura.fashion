const OPENAI_API_KEY = 'TON_API_KEY_ICI'; // Tu devras remplacer ceci plus tard

async function envoyerMessage() {
    const input = document.getElementById('user-input');
    const message = input.value;
    if (!message) return;

    // Afficher ton message dans le chat
    afficherMessage(message, 'user');
    input.value = '';

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system", 
                        content: "Tu es Maya, l'assistante de luxe d'Aura.fashion. Ton ton est extrêmement élégant, distingué et professionnel. Tu accueilles les clients comme s'ils entraient dans une maison de haute couture à Madrid ou en Suisse."
                    },
                    { role: "user", content: message }
                ]
            })
        });

        const data = await response.json();
        const reponseIA = data.choices[0].message.content;
        
        // Afficher la réponse élégante de Maya
        afficherMessage(reponseIA, 'assistant');
    } catch (error) {
        console.error('Erreur:', error);
    }
}

function afficherMessage(texte, auteur) {
    const chatBox = document.getElementById('chat-box');
    const div = document.createElement('div');
    div.classList.add('message', auteur);
    div.innerText = texte;
    chatBox.appendChild(div);
}
