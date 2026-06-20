const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

// Connexion par code texte d'association (Pairing Code)
client.on('qr', async (qr) => {
    console.log('--- CONNEXION SANS DEUXIÈME TÉLÉPHONE ---');
    try {
        // Demande le code d'association à WhatsApp pour ton numéro
        const pairingCode = await client.getPairingCode('243803785667');
        console.log(`\n👉 Ton code de connexion est : ${pairingCode}\n`);
        console.log('Instructions : Ouvre WhatsApp -> Appareils connectés -> Connecter avec un code de téléphone');
    } catch (err) {
        console.log('Erreur lors de la génération du code:', err);
    }
});

client.on('ready', () => {
    console.log('🤖 Nexus-Bot est connecté et prêt sur ton téléphone !');
});

client.on('message', async (msg) => {
    if (msg.body.toLowerCase() === '!ping') {
        await msg.reply('Pong ! 🏓');
    }
});

client.initialize();

