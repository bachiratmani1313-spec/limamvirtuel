import QRCode from 'qrcode';

const iban = 'BE53063787079253';
const outputPath = 'client/public/iban-qr-code.png';

QRCode.toFile(outputPath, iban, {
  width: 300,
  margin: 2,
  color: {
    dark: '#047857',  // Emerald green
    light: '#FFFFFF'
  }
}, (err) => {
  if (err) {
    console.error('Error generating QR code:', err);
  } else {
    console.log('✅ QR code generated successfully at:', outputPath);
  }
});
