const { pixPayload } = require('pix-payload');

try {
  const payload = pixPayload({
    key: 'b3d7905f-823f-4faa-9d20-ad4915f0695d',
    name: 'William De Jesus De Souza',
    city: 'SAO PAULO',
    transactionId: 'GLOWSZ',
    amount: '25.00',
  });

  console.log(payload);
} catch (e) {
  console.log("Error:", e.message);
}
