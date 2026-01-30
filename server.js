const express = require('express');
const nodemailer = require('nodemailer');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Configuration de Multer pour les uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    // Nom de fichier unique pour éviter les collisions
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// Limite de taille : 5 Mo par fichier
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

// Middleware pour parser le corps des requêtes POST (x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Servir les fichiers statiques (CSS, JS, Images, HTML)
app.use(express.static(__dirname));

// Configuration de Nodemailer (Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'comptekgs024@gmail.com',
    // App Password fourni
    pass: 'fhqc kehz obsh ptws'
  }
});

// Route pour le formulaire de contact
app.post('/send-contact', (req, res) => {
  const { nom, email, objet, message } = req.query; // Le formulaire GET utilise query, POST utilise body. HTML dit method="get" actuellement, on va changer en POST.
  // Wait, I will change the HTML to POST, so using req.body
  const contactData = req.body.nom ? req.body : req.query; // Fallback temporaire

  const mailOptions = {
    from: 'comptekgs024@gmail.com',
    to: 'emploikgs@kg-security.ci',
    subject: `Nouveau Message Contact KG Security : ${contactData.objet || 'Sans objet'}`,
    text: `
      Nouveau message reçu depuis le site web :
      
      Nom : ${contactData.nom}
      Email : ${contactData.email}
      Objet : ${contactData.objet}
      
      Message :
      ${contactData.message}
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      res.status(500).send("Erreur lors de l'envoi de l'email.");
    } else {
      console.log('Email envoyé : ' + info.response);
      res.send('<script>alert("Votre message a bien été envoyé !"); window.location.href = "/contactez-nous.html";</script>');
    }
  });
});

// Route pour le formulaire de recrutement
// Accepte plusieurs fichiers spécifiques
const cpUpload = upload.fields([
  { name: 'cv', maxCount: 1 },
  { name: 'lettre', maxCount: 1 }
]);

app.post('/send-recruitment', (req, res) => {
  cpUpload(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      // Une erreur Multer s'est produite lors de l'upload (ex: fichier trop lourd)
      console.log(err);
      return res.status(500).send(`<script>alert("Erreur: Vos fichiers sont trop lourds. Maximum 5 Mo par fichier."); window.history.back();</script>`);
    } else if (err) {
      // Une erreur inconnue s'est produite
      console.log(err);
      return res.status(500).send("Une erreur inconnue s'est produite lors de l'envoi.");
    }

    // Si tout va bien, on continue avec l'envoi d'email
    const { nom, prenom, email } = req.body;
    
    // Préparer les pièces jointes
    const attachments = [];
    const files = req.files;

    if(files) {
      for (const key in files) {
        if (files[key] && files[key].length > 0) {
          attachments.push({
            filename: files[key][0].originalname,
            path: files[key][0].path
          });
        }
      }
    }

    const mailOptions = {
      from: 'comptekgs024@gmail.com',
      to: 'emploikgs@kg-security.ci',
      subject: `Nouvelle Candidature KG Security : ${nom} ${prenom}`,
      text: `
        Nouvelle candidature reçue :
        
        Nom : ${nom}
        Prénom : ${prenom}
        Email : ${email}
        
        Veuillez trouver les documents en pièces jointes.
      `,
      attachments: attachments
    };

    transporter.sendMail(mailOptions, (error, info) => {
      // Nettoyage des fichiers temporaires (optionnel, ici on les garde ou on pourrait les supprimer)
      // attachments.forEach(att => fs.unlinkSync(att.path));

      if (error) {
        console.log("Erreur Nodemailer:", error);
        // Gestion spécifique de l'erreur de taille Google
        if (error.responseCode === 552) {
             return res.send('<script>alert("Erreur: Email trop volumineux pour Google (Max 25Mo total). Réduisez la taille de vos fichiers."); window.history.back();</script>');
        }
        return res.status(500).send("Erreur lors de l'envoi de l'email.");
      } else {
        console.log('Email envoyé : ' + info.response);
        res.send('<script>alert("Votre candidature a bien été envoyée !"); window.location.href = "/recrutement.html";</script>');
      }
    });
  });
});

app.listen(port, () => {
  console.log(`Serveur KG Security en écoute sur http://localhost:${port}`);
});
