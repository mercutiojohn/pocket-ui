import { defineConfig, type UserConfigExport } from '@tarojs/cli'
import path from 'node:path'
import tailwindcss from 'tailwindcss'
import type { Plugin } from 'vite'
import { UnifiedViteWeappTailwindcssPlugin as uvtw } from 'weapp-tailwindcss/vite'

import devConfig from './dev'
import prodConfig from './prod'

// https://taro-docs.jd.com/docs/next/config#defineconfig-辅助函数
export default defineConfig<'vite'>(async (merge) => {
  const baseConfig: UserConfigExport<'vite'> = {
    projectName: 'demo-weapp',
    date: '2026-12-29',
    designWidth: 750,
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      375: 2,
      828: 1.81 / 2
    },
    sourceRoot: 'src',
    outputRoot: process.env.PLAYGROUND_BUILD ? 'dist-h5-docs' : 'dist',
    plugins: [
      "@tarojs/plugin-generator"
    ],
    defineConstants: {
    },
    copy: {
      patterns: [
      ],
      options: {
      }
    },
    framework: 'react',
    compiler: {
      type: 'vite',
      vitePlugins: [
        {
          // Taro vite 下 postcss.config.js 不生效，这里把 tailwindcss 内联挂进 postcss；
          // 同时把仓库根加入 vite fs.allow（workspace 包以真实目录拷进 app node_modules，见 scripts/sync-pkgs.mjs）
          name: 'pocket-ui-vite-tweaks',
          config(config: any) {
            if (typeof config.css?.postcss === 'object') {
              config.css?.postcss.plugins?.unshift(tailwindcss())
            }
            config.server = config.server || {}
            config.server.fs = config.server.fs || {}
            const allow: string[] = config.server.fs.allow || []
            const repoRoot = path.resolve(__dirname, '../../..')
            if (!allow.includes(repoRoot)) allow.push(repoRoot)
            config.server.fs.allow = allow
          },
        },
        uvtw({
          rem2rpx: true,
          disabled: process.env.TARO_ENV === 'h5' || process.env.TARO_ENV === 'harmony' || process.env.TARO_ENV === 'rn',
          // Taro vite 默认会裁掉 tailwind 的 css 变量，必须重新注入
          injectAdditionalCssVarScope: true,
        }),
      ] as Plugin[],
    },
    mini: {
      postcss: {
        pxtransform: {
          enable: true,
          config: {

          }
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
    },
    h5: {
      publicPath: process.env.PLAYGROUND_PUBLIC_PATH || (process.env.PLAYGROUND_BUILD ? '/playground/' : '/'),
      staticDirectory: 'static',

      miniCssExtractPluginOption: {
        ignoreOrder: true,
        filename: 'css/[name].[hash].css',
        chunkFilename: 'css/[name].[chunkhash].css'
      },
      postcss: {
        autoprefixer: {
          enable: true,
          config: {}
        },
        cssModules: {
          enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
          config: {
            namingPattern: 'module', // 转换模式，取值为 global/module
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
    },
  }


  if (process.env.NODE_ENV === 'development') {
    // 本地开发构建配置（不混淆压缩）
    return merge({}, baseConfig, devConfig)
  }
  // 生产构建配置（默认开启压缩混淆等）
  return merge({}, baseConfig, prodConfig)
})
