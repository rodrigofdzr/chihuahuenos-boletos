/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverActions: {
            // Para poder subir la identificación (máx. 5 MB)
            bodySizeLimit: '6mb',
        },
    },
};

module.exports = nextConfig;
