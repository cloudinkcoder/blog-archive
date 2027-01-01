import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "My Blog Archive",
  description: "A Blog Archive Site",
  base: "/blog-archive/",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      {
        text: "Arch Linux",
        link: "/archlinux/index",
        activeMatch: "/archlinux/",
      },
      {
        text: "更多",
        // 下拉菜单形式
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
        ],
      },
    ],

    sidebar: {
      // 当用户访问 archlinux 下的任何页面, 显示此侧边栏
      "/archlinux/": [
        {
          text: "快速开始",
          // 是否默认折叠
          collapsed: false,
          items: [
            { text: "常用操作", link: "/archlinux/常用操作" },
            { text: "Reference", link: "/archlinux/reference" },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/cloudinkcoder/blog-archive" },
    ],
  },
});
