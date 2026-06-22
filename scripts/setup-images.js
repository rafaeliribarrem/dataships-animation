const fs = require('fs');
const https = require('https');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'src', 'images');
const profiles = [
  { file: 'profile-1.png', initials: 'EC', bg: '2563eb' },
  { file: 'profile-2.png', initials: 'JW', bg: '7c3aed' },
  { file: 'profile-3.png', initials: 'LB', bg: '059669' },
  { file: 'profile-4.png', initials: 'SM', bg: 'db2777' },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode !== 200) {
          reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
          return;
        }
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          fs.writeFileSync(dest, Buffer.concat(chunks));
          resolve();
        });
      })
      .on('error', reject);
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const profile of profiles) {
    const dest = path.join(OUT_DIR, profile.file);
    if (fs.existsSync(dest)) {
      console.log(`Skipping ${profile.file} (already exists)`);
      continue;
    }

    const url =
      `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.initials)}` +
      `&size=112&background=${profile.bg}&color=ffffff&bold=true&format=png`;

    await download(url, dest);
    console.log(`Created ${profile.file}`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
