// ./src/plugins/upload/server/services/providers/s3-custom.js
const AWS = require('aws-sdk');

module.exports = {
  init(providerOptions) {
    const s3 = new AWS.S3({
      accessKeyId: providerOptions.accessKeyId,
      secretAccessKey: providerOptions.secretAccessKey,
    });
    const Bucket = providerOptions.params.Bucket; // Ou providerOptions.s3Options.Bucket se usar a sintaxe mais nova

    return {
      upload(file, customParams = {}) {
        return new Promise((resolve, reject) => {
          const Key = `${file.hash}${file.ext}`;
          s3.upload(
            {
              Key,
              Body: Buffer.from(file.buffer, 'binary'),
              // ACL: 'public-read', // <<<< ESTA LINHA É REMOVIDA/COMENTADA!
              ContentType: file.mime,
              Bucket,
              ...customParams,
            },
            (err, data) => {
              if (err) return reject(err);
              // === IMPORTANTE: Se você tem um CDN, esta linha aponta para ele ===
              // Se você NÃO tem um CDN, remova ou comente esta linha e deixe o Strapi
              // gerar a URL padrão do S3. A URL padrão do S3 JÁ VAI SER PÚBLICA se seu bucket/ACL permitir.
              // file.url = `https://myCDNurl/${Key}`; // Substitua 'https://myCDNurl/' pelo seu domínio CDN

              // === Se você NÃO tem um CDN e quer que o Strapi gere a URL padrão do S3,
              // certifique-se de que a linha acima está comentada/removida.
              // O Strapi internamente já sabe como gerar a URL pública do S3.
              // === Se o problema é APENAS o ACL, e você quer a URL S3 normal:
              file.url = data.Location; // Usa a URL gerada pelo S3
              // ====================================================================

              resolve();
            }
          );
        });
      },
      delete(file, customParams = {}) {
        return new Promise((resolve, reject) => {
          s3.deleteObject(
            {
              Key: `${file.hash}${file.ext}`,
              Bucket,
              ...customParams,
            },
            (err, data) => {
              if (err) return reject(err);
              resolve();
            }
          );
        });
      },
    };
  },
};