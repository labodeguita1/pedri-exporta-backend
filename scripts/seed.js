/**
 * scripts/seed.js
 * Fuerza una resiembra completa desde data/*.json (los datos de fábrica).
 * ¡Cuidado! Esto SOBREESCRIBE lo que haya en el volumen persistente —
 * úsalo solo para configurar un entorno local nuevo, nunca contra producción
 * con datos reales ya cargados (usa el panel admin para esos cambios).
 * Uso: node scripts/seed.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');
const db     = require('../db/database');

const CATEGORIES = require('../data/categories.json');
const PRODUCTS   = require('../data/products.json');
const VARIANTS   = require('../data/variants.json');

async function seed() {
  console.log('🌱 Iniciando seed...\n');

  db.categories.seed(CATEGORIES);
  console.log(`✅ ${CATEGORIES.length} categorías insertadas`);

  db.products.seed(PRODUCTS);
  console.log(`✅ ${PRODUCTS.length} productos insertados`);

  db.variants.seed(VARIANTS);
  console.log(`✅ ${VARIANTS.length} variantes insertadas`);

  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'pedriexporta2026';
  const hash     = await bcrypt.hash(password, 10);
  db.admins.seed([{ id: 1, username, password_hash: hash }]);
  console.log(`✅ Admin creado: ${username} / ${password}`);

  console.log('\n🎉 Seed completado. La base de datos está lista.');
  console.log('   Ejecuta: node server.js  (o npm start)');
}

seed().catch(err => { console.error('❌ Error en seed:', err); process.exit(1); });
