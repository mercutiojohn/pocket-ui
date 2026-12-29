import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CodeBlock } from '../../../components/CodeBlock'
import { behaviorNotes, components, getComponent } from '../../../lib/components-data'
import type { ComponentEntry, PropMember } from '../../../lib/components-data'
import { tokenDesc } from '../../../lib/token-docs'

export const dynamicParams = false

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getComponent(params.slug)
  if (!entry) return { title: '未找到组件' }
  return { title: entry.title, description: entry.description }
}

const TOC = [
  ['preview', '预览'],
  ['install', '安装'],
  ['usage', '用法示例'],
  ['api', 'API'],
  ['gesture', '手势与触控'],
  ['theme-vars', '主题变量'],
  ['source', '源码'],
] as const

function MemberKindChip({ kind }: { kind: PropMember['kind'] }) {
  if (kind === 'event') return <span className='chip outline'>事件</span>
  if (kind === 'slot') return <span className='chip outline'>插槽</span>
  return null
}

function ApiTables({ entry }: { entry: ComponentEntry }) {
  const hasVariants = Object.keys(entry.variants).length > 0
  if (!entry.types.length && !hasVariants) {
    return (
      <div className='callout'>
        该组件为组合式导出或透传子组件，没有独立的 Props 类型声明；可直接查看下方源码了解接受的属性。
      </div>
    )
  }
  const sorted = [...entry.types].sort((a, b) => Number(/Props$/.test(b.name)) - Number(/Props$/.test(a.name)))
  return (
    <div>
      {sorted.map((t) => (
        <div key={t.name} style={{ marginBottom: 20 }}>
          {sorted.length > 1 || !/Props$/.test(t.name) ? <h3 className='sub mono'>{t.name}</h3> : null}
          {t.members.length === 0 ? (
            <div className='muted' style={{ fontSize: 13 }}>无字段</div>
          ) : (
            <div className='table-wrap'>
              <table className='api'>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>必填</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  {t.members.map((m) => (
                    <tr key={m.name}>
                      <td className='name'>{m.name}</td>
                      <td className='type'>{m.type}</td>
                      <td>{m.optional ? <span className='opt'>可选</span> : <span className='req'>必填</span>}</td>
                      <td>
                        <MemberKindChip kind={m.kind} /> {m.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
      {hasVariants ? (
        <div style={{ marginBottom: 20 }}>
          <h3 className='sub mono'>variants（cva）</h3>
          <div className='table-wrap'>
            <table className='api'>
              <thead>
                <tr>
                  <th>变体</th>
                  <th>取值</th>
                  <th>默认</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(entry.variants).map(([name, v]) => (
                  <tr key={name}>
                    <td className='name'>{name}</td>
                    <td>
                      <div className='var-list'>
                        {v.options.map((o) => (
                          <span key={o} className='var-chip'>
                            {o}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className='type'>{v.default ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default function ComponentDocPage({ params }: { params: { slug: string } }) {
  const entry = getComponent(params.slug)
  if (!entry) notFound()
  const notes = behaviorNotes(entry)
  const bp = process.env.NEXT_BASE_PATH || ''
  const previewSrc = `${bp}/playground/index.html#/pages/components/${entry.previewSlug}/index`

  return (
    <div className='doc-with-toc'>
      <article>
        <div className='eyebrow'>
          {entry.category}
          {entry.demo ? ' · 有交互示例' : ''}
        </div>
        <h1 className='page-title'>{entry.title}</h1>
        <p className='page-desc'>{entry.description}</p>

        <h2 id='preview' className='section'>
          预览 <span className='anchor-hint'>#preview</span>
        </h2>
        <div className='preview-shell'>
          <div className='phone'>
            {entry.hasPreview ? (
              <iframe title={`${entry.title} H5 preview`} src={previewSrc} loading='lazy' />
            ) : (
              <div className='card card-pad'>暂无单独示例页</div>
            )}
          </div>
          <div className='preview-meta'>
            <strong>
              <span className='dot' />
              H5 Playground（Taro H5 构建）
            </strong>
            <span>内嵌的是 demo-weapp 的 H5 产物中对应组件示例页；可交互（点击 / 滚动 / 输入）。</span>
            {entry.hasPreview ? (
              <a href={previewSrc} target='_blank' rel='noreferrer' style={{ textDecoration: 'underline' }}>
                在新窗口打开该示例 ↗
              </a>
            ) : null}
            <span>
              真机 / 微信开发者工具预览：<code className='mono'>pnpm preview:weapp</code>（用微信扫码）。
              {entry.previewSlug !== entry.slug ? `该组件演示位于 ${entry.previewSlug} 示例页。` : ''}
            </span>
          </div>
        </div>

        <h2 id='install' className='section'>
          安装 <span className='anchor-hint'>#install</span>
        </h2>
        <CodeBlock code={entry.installCommand} title='bash' />
        {entry.installNote ? (
          <div className='callout' style={{ marginTop: 10 }}>
            {entry.installNote}
          </div>
        ) : (
          <p className='muted' style={{ fontSize: 12.5, marginTop: 8 }}>
            先执行 <code className='mono'>npx @pocket-ui/cli init</code> 注入 tokens / tailwind preset / pressed &amp; motion 样式，
            <code className='mono'>add</code> 会把组件源码连同相对依赖复制到 <code className='mono'>src/components/pocket-ui</code>。
          </p>
        )}

        <h2 id='usage' className='section'>
          用法示例 <span className='anchor-hint'>#usage</span>
        </h2>
        <CodeBlock
          code={entry.usage}
          title={entry.demo ? `tsx · ${entry.slug}（来源：apps/demo-weapp/src/showcase/demos.tsx）` : 'tsx'}
        />

        <h2 id='api' className='section'>
          API <span className='anchor-hint'>#api</span>
        </h2>
        <ApiTables entry={entry} />

        <h2 id='gesture' className='section'>
          手势、触控与无障碍 <span className='anchor-hint'>#gesture</span>
        </h2>
        <ul className='plain'>
          {notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
          <li>无障碍：交互控件保留原生可点击语义（Input/Button/Textarea 等直接渲染 Taro 原生组件），文字与背景对比度按 WCAG AA 4.5:1 门禁校验。</li>
        </ul>

        <h2 id='theme-vars' className='section'>
          主题变量 <span className='anchor-hint'>#theme-vars</span>
        </h2>
        <p className='muted' style={{ fontSize: 13, marginTop: -4 }}>
          该组件消费的 shadcn 语义变量（值由 <code className='mono'>tokens.css</code> 提供，切主题 / 深浅模式时自动切换）：
        </p>
        <div className='var-list'>
          {entry.themeVars.map((v) => (
            <span key={v} className='var-chip'>
              {v}
              {tokenDesc(v) ? <small>{tokenDesc(v)}</small> : null}
            </span>
          ))}
        </div>
        <p className='muted' style={{ fontSize: 12, marginTop: 10 }}>
          完整色板与 CSS 类名契约见 <Link href='/themes/' style={{ textDecoration: 'underline' }}>主题与深浅模式</Link>。
        </p>

        <h2 id='source' className='section'>
          源码 <span className='anchor-hint'>#source</span>
        </h2>
        {entry.source ? (
          <>
            <p className='muted' style={{ fontSize: 13, marginTop: -4 }}>
              {entry.sourcePath ? (
                <code className='mono'>{entry.sourcePath}</code>
              ) : null}{' '}
              {entry.sourceUrl ? (
                <a href={entry.sourceUrl} target='_blank' rel='noreferrer' style={{ textDecoration: 'underline', marginLeft: 6 }}>
                  在 GitHub 查看 ↗
                </a>
              ) : null}
            </p>
            <details className='details card'>
              <summary>展开组件源码（{entry.source.split('\n').length} 行）</summary>
              <CodeBlock code={entry.source} title={entry.sourcePath ?? 'source'} />
            </details>
          </>
        ) : (
          <div className='muted'>该组件源码位于 packages/ui/src/{entry.slug}.tsx</div>
        )}
      </article>

      <aside className='toc'>
        <div className='toc-title'>本页目录</div>
        {TOC.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </aside>
    </div>
  )
}
