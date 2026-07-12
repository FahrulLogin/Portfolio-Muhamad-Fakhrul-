const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

// Middleware
app.use(cors({
  origin: FRONTEND_URL,
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());

// Mock Projects Data
const projects = [
  {
    id: 1,
    title: "VELO / PERFORMANCE",
    category: "E-commerce / Branding",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDclxhusrsVs1Q29ZpHZ_Yg9Dp4FIl7u9-_qvNoB3ybQPKvVjygBXRlV3gG2zQYLd74taj_Jvq2FAoMpub1gepC20awV5fHcbGrUsAScLnavONrefa9SnhOKZzmfYGCxDkW7bm6jnBNYUGoeR8pRX1Gtp1LDyeIec1qF4Ryd0jQeBLmIrYKmpw-Ma3vtYO54mw8z8QqC7vEqDp-C86kWw7qcuA1J4nCFu-gY401bC8MLxgHg0rfHmswsGloDY6HBOoIwut_OPIGDw",
    alt: "Minimalist product photography shot of a sleek black mountain bike against a stark white background."
  },
  {
    id: 2,
    title: "MUSE / EDITORIAL",
    category: "Digital Design / Content",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCJoVzgc8Th801YPR92_y7fl-ppC-0hMU8krszups9t-2NUwStzjTKwefVA25BObO7kbvQteP3s6x9dGVxXhVsaAHMan6S-DCYbnK1K1oq3WPqbdknb_ggTcHZId3wNAYJk_AB0Y8vn2PBx743y6GITg2PPV7laij7BSta5ctlY2nnVV26JSDxJP8l1AB0wS8CD7tz8bgtCJCCX675xGIVRLffh0FnmBJ5QmthGeuwREaK3HNil7U6ZUerXcFwgqnKSflSmVjoSw",
    alt: "Artistic high-fashion editorial portrait of a model in a vibrant red outfit against a textured grey urban wall."
  },
  {
    id: 3,
    title: "AXIS / ARCHITECTURE",
    category: "Visual Identity / Web",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBS4rtUTAF4D59-3JhWv3dT7HGUsxdZvSIL75nt7qMwHYzEq--bnShMI-uA4Jycfv-78N64ANRSGFZSLHbxNlgFoZHP2nZxlfRTlTx4o8JDcxxt1rQlx4F6bQNS-epPvbAMA74VAn31GCIVaTdKW_wQaKmbb3ThMUCvPcGhBcPQTl_AhKSnuERNKsUfywHivl8X9kGMTwDIxW2Q_zSXSUoQxCN1IIPQNIopfaPLoHaK26kdNs8CCRJJNgJ35c3YzWm0M7dC2baUZw",
    alt: "Wide-angle landscape photograph of a solitary modern architectural structure sitting on a rugged, dark coastline."
  }
];

// Routes
app.get('/', (req, res) => {
  res.json({ message: "Studio_X Portfolio API is running." });
});

// Get Projects List
app.get('/api/projects', (req, res) => {
  res.json(projects);
});

// Contact Form Submission Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!email || !message) {
    return res.status(400).json({ error: "Email and message are required." });
  }

  // Here, you would implement sending email or storing in database
  console.log(`Received contact form from ${name || 'Anonymous'} (${email}): ${message}`);

  res.status(200).json({ 
    success: true, 
    message: "Thank you for reaching out! Your message was received successfully." 
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
