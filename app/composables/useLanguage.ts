import { messages } from '~/messages'

export function useLanguage() {
  const locale = useState<'zh' | 'en'>('language', () => 'zh')
  return { locale, t: computed(() => messages[locale.value]) }
}
