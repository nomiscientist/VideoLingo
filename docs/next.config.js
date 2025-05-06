const withNextra = require('nextra')({
    theme: 'nextra-theme-docs',
    themeConfig: './theme.config.jsx',
})

const nextConfig = {
    images: {
        unoptimized: true
    },
    i18n: {
        locales: ['en-US', 'zh-CN', 'ja'],
        defaultLocale: 'zh-CN'
    }
}

module.exports = withNextra(nextConfig)

