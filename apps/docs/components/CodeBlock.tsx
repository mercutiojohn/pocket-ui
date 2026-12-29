import { CopyButton } from './CopyButton'

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  return (
    <div className='code-card'>
      <div className='code-head'>
        <span className='mono'>{title ?? 'tsx'}</span>
        <CopyButton text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
