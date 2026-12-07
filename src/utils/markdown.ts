/**
 * Markdown новости -> безопасный HTML.
 * Модуль тяжёлый (marked + DOMPurify), поэтому подключается динамическим import
 * только на странице новости (см. MarkdownContent.vue).
 */
import { Marked } from 'marked'
import DOMPurify from 'dompurify'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const marked = new Marked({
  gfm: true,
  // H1 на странице занят заголовком новости: H1 понижаем до H2, H5-H6 - до H4
  walkTokens(token) {
    if (token.type === 'heading') token.depth = token.depth === 1 ? 2 : Math.min(token.depth, 4)
  },
  renderer: {
    // HTML, вписанный в markdown, не исполняется: выводится как обычный текст
    html(token) {
      const text = escapeHtml(token.text.trim())
      // Блочный HTML - отдельным абзацем, строчный - на своём месте в тексте
      return token.type === 'html' && token.block ? `<p>${text}</p>\n` : text
    },
  },
})

// Разрешено только то, что умеет редактор новостей
const ALLOWED_TAGS = [
  'h2', 'h3', 'h4', 'p', 'br', 'hr', 'strong', 'em', 'del', 'blockquote', 'code', 'pre', 'a',
  'ul', 'ol', 'li', 'input', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img',
]
const ALLOWED_ATTR = ['href', 'title', 'src', 'alt', 'start', 'align', 'type', 'checked', 'disabled']
// Из протоколов - только http(s), почта и телефон; относительные адреса и якоря разрешены.
// DOMPurify проверяет этим же выражением значения прочих атрибутов (type, start, align),
// поэтому вторая половина - стандартная: любое значение без протокола.
const ALLOWED_URI_REGEXP = /^(?:(?:https?|mailto|tel):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i

const purifier = DOMPurify()

function isExternal(href: string): boolean {
  try {
    const url = new URL(href, window.location.href)
    return /^https?:$/.test(url.protocol) && url.origin !== window.location.origin
  } catch {
    return false
  }
}

purifier.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A') {
    const href = node.getAttribute('href')
    // Внешние ссылки - в новой вкладке, без доступа к window.opener
    if (href && isExternal(href)) {
      node.setAttribute('target', '_blank')
      node.setAttribute('rel', 'noopener noreferrer')
    }
  } else if (node.tagName === 'IMG') {
    // Адрес картинки не прошёл проверку - убираем её целиком
    if (!node.getAttribute('src')) return node.remove()
    node.setAttribute('loading', 'lazy')
    node.setAttribute('decoding', 'async')
  } else if (node.tagName === 'INPUT') {
    // Из полей ввода допустим только неактивный флажок чек-листа
    if (node.getAttribute('type') === 'checkbox') node.setAttribute('disabled', '')
    else node.remove()
  }
})

export function renderMarkdown(source: string): string {
  const html = marked.parse(source, { async: false })
  return purifier.sanitize(html, { ALLOWED_TAGS, ALLOWED_ATTR, ALLOWED_URI_REGEXP, ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false })
}
