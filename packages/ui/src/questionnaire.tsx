import { Text, View } from '@tarojs/components'
import { useState } from 'react'

import { Button } from './button.js'
import { Checkbox } from './checkbox.js'
import { Progress } from './progress.js'
import { RadioGroup, RadioGroupItem } from './radio-group.js'
import { Textarea } from './input.js'
import { cn } from './cn.js'

export interface QuestionnaireOption {
  label: string
  value: string
}

export interface QuestionnaireQuestion {
  id: string
  title: string
  description?: string
  type: 'single' | 'multiple' | 'text'
  options?: QuestionnaireOption[]
  required?: boolean
  skippable?: boolean
}

export interface QuestionnaireProps {
  questions: QuestionnaireQuestion[]
  onSubmit?: (answers: Record<string, string | string[]>) => void
  className?: string
}

type AnswerMap = Record<string, string | string[]>

/** Questionnaire：多步问卷（单选/多选/文本、必填校验、可跳过、步骤进度、提交汇总） */
export function Questionnaire({ questions, onSubmit, className }: QuestionnaireProps) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const total = questions.length
  const q = questions[step]
  if (!q) return null

  const value = answers[q.id]
  const answered = Array.isArray(value) ? value.length > 0 : !!value
  const canNext = !q.required || answered

  const setAnswer = (v: string | string[]) => setAnswers((prev) => ({ ...prev, [q.id]: v }))

  const submit = () => {
    onSubmit?.(answers)
  }

  const toggleMulti = (optValue: string) => {
    const cur = Array.isArray(value) ? value : []
    setAnswer(cur.includes(optValue) ? cur.filter((x) => x !== optValue) : [...cur, optValue])
  }

  return (
    <View className={cn('flex w-full flex-col gap-3', className)}>
      <View className='flex items-center justify-between'>
        <Text className='text-xs text-muted-foreground'>
          第 {step + 1} / {total} 题
        </Text>
        {q.required ? <Text className='text-xs text-destructive'>* 必填</Text> : null}
      </View>
      <Progress value={((step + 1) / total) * 100} />
      <View className='flex flex-col gap-1'>
        <Text className='text-base font-semibold text-foreground'>{q.title}</Text>
        {q.description ? <Text className='text-sm text-muted-foreground'>{q.description}</Text> : null}
      </View>

      {q.type === 'single' && q.options ? (
        <RadioGroup value={typeof value === 'string' ? value : ''} onValueChange={setAnswer}>
          {q.options.map((o) => (
            <RadioGroupItem key={o.value} value={o.value}>
              {o.label}
            </RadioGroupItem>
          ))}
        </RadioGroup>
      ) : null}

      {q.type === 'multiple' && q.options ? (
        <View className='flex flex-col'>
          {q.options.map((o) => {
            const checked = Array.isArray(value) && value.includes(o.value)
            return (
              <Checkbox key={o.value} checked={checked} onCheckedChange={() => toggleMulti(o.value)}>
                {o.label}
              </Checkbox>
            )
          })}
        </View>
      ) : null}

      {q.type === 'text' ? (
        <Textarea
          value={typeof value === 'string' ? value : ''}
          onValueChange={setAnswer}
          placeholder='请输入你的回答'
        />
      ) : null}

      <View className='mt-1 flex flex-col gap-2'>
        {step < total - 1 ? (
          <Button disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
            下一题
          </Button>
        ) : (
          <Button disabled={!canNext} onClick={submit}>
            提交
          </Button>
        )}
        <View className='flex items-center justify-center gap-2'>
          {step > 0 ? (
            <Button variant='ghost' size='sm' onClick={() => setStep((s) => s - 1)}>
              上一题
            </Button>
          ) : null}
          {q.skippable && step < total - 1 ? (
            <Button variant='ghost' size='sm' onClick={() => setStep((s) => s + 1)}>
              跳过
            </Button>
          ) : null}
        </View>
      </View>
    </View>
  )
}
