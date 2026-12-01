
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '观相 AI',
  description: '中国传统面相学知识库：古籍文献、历史研究与审慎的数字人文教育',
  lang: 'zh-CN',

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          { text: '研究导论', link: '/research/' },
          { text: '古籍典藏', link: '/classics/' },
          { text: '知识体系', link: '/knowledge/' },
          { text: '研究档案', link: '/research-archives/' },
          { text: '项目说明', link: '/about/' }
        ]
      }
    },
    '/en/': {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Research', link: '/en/research/' },
          { text: 'Classics', link: '/en/classics/' },
          { text: 'Knowledge', link: '/en/knowledge/' },
          { text: 'Research Archives', link: '/research-archives/' },
          { text: 'About', link: '/en/about/' }
        ]
      }
    }
  },

  themeConfig: {
    search: {
      provider: 'local'
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/LeonWang720/guanxiang-ai'
      }
    ],
    footer: {
      message: '传统面相学属于历史文化研究范畴，不构成现代科学判断。',
      copyright: '© Guanxiang AI · Chinese Physiognomy Knowledge Base'
    }
  }
})
