const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ===== Route principale =====
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ===== Route formulaire de contact =====
app.post('/contact', (req, res) => {
  const { nom, telephone, email, service, message } = req.body;

  // Validation basique
  if (!nom || !telephone || !service || !message) {
    return res.status(400).json({ success: false, error: 'Champs obligatoires manquants.' });
  }

  // Log dans la console Railway (visible dans les logs du projet)
  console.log('\n📬 NOUVEAU DEVIS REÇU ====================');
  console.log(`👤 Nom       : ${nom}`);
  console.log(`📞 Téléphone : ${telephone}`);
  console.log(`📧 Email     : ${email || 'Non renseigné'}`);
  console.log(`🔧 Service   : ${service}`);
  console.log(`💬 Message   : ${message}`);
  console.log(`🕒 Date      : ${new Date().toLocaleString('fr-FR')}`);
  console.log('==========================================\n');

  // TODO: Pour recevoir les demandes par email, décommentez et configurez :
  //
  // const nodemailer = require('nodemailer');
  // const transporter = nodemailer.createTransport({
  //   host: process.env.SMTP_HOST,
  //   port: 587,
  //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  // });
  // await transporter.sendMail({
  //   from: process.env.SMTP_USER,
  //   to: 'votre@email.fr',
  //   subject: `Nouveau devis - ${service} - ${nom}`,
  //   text: `Nom: ${nom}\nTél: ${telephone}\nEmail: ${email}\nService: ${service}\nMessage: ${message}`
  // });

  res.json({ success: true, message: 'Demande reçue avec succès !' });
});

// ===== Démarrage =====
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur le port ${PORT}`);
  console.log(`🌐 Site disponible sur http://localhost:${PORT}`);
});
