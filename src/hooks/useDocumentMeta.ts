// hooks/useDocumentMeta.ts
import { useEffect } from 'react'

interface MetaOptions {
  title: string
  description?: string
}

export function useDocumentMeta({ title, description }: MetaOptions) {
  useEffect(() => {
    document.title = title
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]'
      )
      if (!tag) {
        tag = document.createElement('meta')
        tag.name = 'description'
        document.head.appendChild(tag)
      }
      tag.content = description
    }
  }, [title, description])
}