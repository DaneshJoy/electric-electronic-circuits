import { defineConfig } from 'vitepress'
import { katex } from '@mdit/plugin-katex'
import postcssRtlcss from 'postcss-rtlcss'
import course from '../course.json'

const base = `/courses/${course.id}/`

const faNum = (n: number) =>
  String(n).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

const lessonLink = (lesson: { file: string }) => '/' + lesson.file.replace(/\.md$/, '.html')

const sidebar = [
  {
    text: 'جلسه‌ها',
    items: course.lessons.map((lesson, index) => ({
      text: `${faNum(index + 1)}. ${lesson.title.fa}`,
      link: lessonLink(lesson)
    }))
  }
]

export default defineConfig({
  lang: 'fa-IR',
  dir: 'rtl',
  title: course.title.fa,
  description: course.summary.fa,
  base,
  srcDir: 'docs',
  cleanUrls: false,
  appearance: false,
  // Apply the stored theme and sidebar state before first paint.
  head: [
    ['script', {}, "try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var r=document.documentElement;r.dataset.theme=t;if(t==='dark')r.classList.add('dark')}catch(e){}"],
    ['script', {}, "try{if(localStorage.getItem('vp-sidebar-collapsed')==='1')document.documentElement.classList.add('sidebar-collapsed')}catch(e){}"],
    // The course root is the static card landing (outside VitePress), so the nav
    // title must do a full navigation instead of routing to the VitePress index.
    ['script', {}, "document.addEventListener('click',function(e){if(e.button!==0||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;var a=e.target instanceof Element&&e.target.closest('.VPNavBarTitle a');if(!a||new URL(a.href,location.href).origin!==location.origin)return;e.preventDefault();location.assign(a.href)},true)"]
  ],
  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' },
    codeCopyButtonTitle: 'کپی',
    config(md) {
      // "all" keeps $...$ / $$...$$ and adds the \(...\) / \[...\] form.
      md.use(katex, { throwOnError: true, delimiters: 'all' })
      // @mdit/plugin-katex catches KaTeX ParseError and emits .katex-error, so
      // throwOnError alone never fails the build; turn bad formulas into errors.
      const failOnKatexError = (name) => {
        const rule = md.renderer.rules[name]
        md.renderer.rules[name] = (tokens, idx, options, env, self) => {
          const result = rule(tokens, idx, options, env, self)
          if (result.includes('katex-error')) {
            throw new Error('KaTeX parse error: ' + tokens[idx].content)
          }
          return result
        }
      }
      failOnKatexError('math_inline')
      failOnKatexError('math_block')

      const defaultFence = md.renderer.rules.fence
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim().split(/\s+/)[0] === 'mermaid') {
          return `<Mermaid source="${encodeURIComponent(token.content)}" />`
        }
        return defaultFence(tokens, idx, options, env, self)
      }
    }
  },
  vite: {
    plugins: [
      {
        // KaTeX CSS is positionally exact (absolute/relative margins); rtlcss mirroring
        // shifts math internals, so keep it byte-identical to upstream. enforce:pre is
        // required: normal-enforce plugins run after Vite's core css plugin.
        name: 'rtlcss-ignore-katex-css',
        enforce: 'pre',
        transform(code, id) {
          if (id.includes('katex.min.css')) {
            return `/*rtl:begin:ignore*/\n${code}\n/*rtl:end:ignore*/\n`
          }
        }
      }
    ],
    css: {
      postcss: {
        plugins: [
          postcssRtlcss({
            ltrPrefix: ':where([dir="ltr"])',
            rtlPrefix: ':where([dir="rtl"])'
          })
        ]
      }
    }
  },
  themeConfig: {
    sidebar,
    outline: { label: 'در این صفحه', level: [2, 3] },
    aside: false,
    docFooter: { prev: 'قبلی', next: 'بعدی' },
    darkModeSwitchLabel: 'تم',
    sidebarMenuLabel: 'فهرست',
    returnToTopLabel: 'بازگشت به بالا'
  }
})
