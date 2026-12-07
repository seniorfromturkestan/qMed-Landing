<script setup lang="ts">
import { reactive, computed, ref } from 'vue'
import BaseDialog from './BaseDialog.vue'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()

const DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzQbe5bp4JmMjrZ5FUpR7XS1hi3aDqKjT20KZMbWZPy_N6P-q3AB_z3LnqzztPDJLKjVg/exec'
const envUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL || ''
const rawScriptUrl = (!envUrl || envUrl.includes('*')) ? DEFAULT_SCRIPT_URL : envUrl
const scriptUrl = rawScriptUrl.startsWith('http')
  ? rawScriptUrl
  : `https://${rawScriptUrl.replace(/^\/+/, '')}`

const tModal = computed(() => store.t.modal)
type Role = 'clinic' | 'patient'
const roles = computed<{ key: Role; label: string }[]>(() => [
  { key: 'clinic', label: tModal.value.clinicRole },
  { key: 'patient', label: tModal.value.patientRole },
])
const roleLabel = computed(() => roles.value.find((r) => r.key === form.role)?.label ?? '')

const form = reactive({
  role: 'clinic' as Role,
  name: '',
  phone: '',
  context: '',
  consent: false,
})

const isSubmitting = ref(false)
const submitError = ref('')
const isSubmitted = ref(false)
const submittedData = ref<{ organization: string; role: string; phone: string; context: string } | null>(null)

/**
 * Маска +7 (XXX) XXX-XX-XX.
 * Первая 7 или 8 в пустом поле - код страны: показываем «+7 (», дальше цифры идут в номер.
 * Вставка: 8 701…, +7 701…, 7 701… и 701… (10 цифр без кода) дают один и тот же номер.
 */
function formatPhone(value: string, deleting: boolean) {
  const digits = value.replace(/\D/g, '')
  if (!digits) return ''
  let local: string
  if (value.trim().startsWith('+')) local = digits.slice(1) // код уже стоит
  else if (digits.length === 10) local = digits // номер без кода
  else if (/^[78]/.test(digits)) local = digits.slice(1) // начали с 7 или 8
  else local = digits
  local = local.slice(0, 10)
  // Стираем назад и цифр номера не осталось - очищаем поле целиком, иначе «+7 (» не стереть
  if (!local) return deleting ? '' : '+7 ('
  let out = `+7 (${local.slice(0, 3)}`
  if (local.length > 3) out += `) ${local.slice(3, 6)}`
  if (local.length > 6) out += `-${local.slice(6, 8)}`
  if (local.length > 8) out += `-${local.slice(8, 10)}`
  return out
}

function onPhoneInput(e: Event) {
  const input = e.target as HTMLInputElement
  const deleting = (e as InputEvent).inputType?.startsWith('delete') ?? false
  form.phone = formatPhone(input.value, deleting)
  // Поле показывает ровно отформатированное значение, даже если оно не изменилось (ввели букву)
  input.value = form.phone
}

async function submit() {
  if (!form.consent) {
    submitError.value = store.lang === 'KZ'
      ? 'Деректерді өңдеуге келісім беру қажет'
      : store.lang === 'EN'
        ? 'You must consent to personal data processing'
        : 'Необходимо дать согласие на обработку персональных данных'
    return
  }

  const digitsOnly = form.phone.replace(/\D/g, '')
  if (digitsOnly.length !== 11) {
    submitError.value = store.lang === 'KZ'
      ? 'Телефон нөмірін толық енгізіңіз (11 сан)'
      : store.lang === 'EN'
        ? 'Please enter a full phone number (11 digits)'
        : 'Введите полный номер телефона (11 цифр)'
    return
  }

  isSubmitting.value = true
  submitError.value = ''

  const payloadData = {
    organization: form.name.trim(),
    role: roleLabel.value,
    phone: form.phone,
    context: form.context.trim(),
  }

  const payload = new URLSearchParams({
    organization: payloadData.organization,
    role: payloadData.role,
    phone: payloadData.phone.startsWith("'") ? payloadData.phone : `'${payloadData.phone}`,
    context: payloadData.context,
    submittedAt: new Date().toISOString(),
    source: typeof window === 'undefined' ? 'landing-page' : window.location.href,
    userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent,
  })

  try {
    // 1. Отправка в Google Sheets (в фоновом режиме, mode: 'no-cors' предотвращает зависание CORS)
    if (scriptUrl) {
      fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: payload.toString(),
      }).catch((err) => console.warn('Google Sheets submit warning:', err))
    }

    // 2. Отправка в Telegram через Netlify Serverless Function
    const tgResponse = await fetch('/.netlify/functions/telegram', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payloadData),
    })

    if (!tgResponse.ok) {
      const errData = await tgResponse.json().catch(() => ({}))
      console.error('Telegram endpoint error:', errData)
      throw new Error(errData.error || 'Telegram submit failed')
    }

    submittedData.value = payloadData
    isSubmitted.value = true

    // Сброс полей
    form.name = ''
    form.phone = ''
    form.context = ''
    form.consent = false
  } catch (err) {
    console.error('Failed to submit lead:', err)
    submitError.value = tModal.value.error || (store.lang === 'KZ' ? 'Өтінімді жіберу мүмкін болмады. Қайталап көр.' : 'Не удалось отправить заявку. Попробуйте ещё раз.')
  } finally {
    isSubmitting.value = false
  }
}

function handleClose() {
  store.closeDemoModal()
  setTimeout(() => {
    isSubmitted.value = false
    submitError.value = ''
  }, 300)
}
</script>

<template>
  <BaseDialog :open="store.isDemoModalOpen" :label="tModal.title" @close="handleClose">
    <div class="relative w-full bg-white p-6 pb-8 sm:w-[520px] sm:rounded-plane sm:p-10">
      <button
        type="button"
        class="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-[10px] text-ink/64 transition-colors duration-150 hover:bg-tint hover:text-ink active:bg-ink/10"
        :aria-label="store.t.a11y.close"
        @click="handleClose"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>
      </button>

      <!-- Форма -->
      <div v-if="!isSubmitted">
        <h2 class="t-h2 pr-10">{{ tModal.title }}</h2>
        <p class="t-body t-muted mt-3">{{ tModal.description }}</p>

        <form class="mt-6 flex flex-col gap-4" @submit.prevent="submit">
          <div class="flex gap-2" role="group">
            <button
              v-for="role in roles"
              :key="role.key"
              type="button"
              class="min-h-[48px] flex-1 rounded-field border text-[15px] font-semibold transition-colors duration-150"
              :class="form.role === role.key ? 'border-primary bg-primary text-white' : 'border-ink/20 bg-white text-ink hover:border-primary hover:text-primary active:bg-tint'"
              :aria-pressed="form.role === role.key"
              @click="form.role = role.key"
            >
              {{ role.label }}
            </button>
          </div>

          <!-- Подпись стоит над полем и не исчезает при вводе -->
          <label class="field">
            <span>{{ tModal.namePlaceholder }}</span>
            <input v-model="form.name" type="text" required autocomplete="name" :placeholder="form.role === 'clinic' ? tModal.nameExampleClinic : tModal.nameExamplePatient" />
          </label>
          <label class="field">
            <span>{{ tModal.phonePlaceholder }}</span>
            <input :value="form.phone" type="tel" required autocomplete="tel" inputmode="tel" placeholder="+7 (700) 000-00-00" @input="onPhoneInput" />
          </label>
          <label class="field">
            <span>{{ tModal.contextPlaceholder }}</span>
            <textarea v-model="form.context" rows="3" class="resize-none" :placeholder="tModal.contextExample" />
          </label>

          <label class="flex min-h-[44px] cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-ink/64">
            <input v-model="form.consent" type="checkbox" required class="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-primary" />
            <span>{{ tModal.consentText }}</span>
          </label>

          <p v-if="submitError" role="alert" class="t-small font-semibold text-[#b42318]">{{ submitError }}</p>

          <button type="submit" :disabled="isSubmitting || !form.consent" class="btn btn-primary mt-1 w-full">
            {{ isSubmitting ? tModal.submitting : tModal.submitBtn }}
          </button>
        </form>
      </div>

      <!-- Заявка принята -->
      <div v-else>
        <h2 class="t-h2 pr-10">
          {{ tModal.successTitle || (store.lang === 'KZ' ? 'Өтінім қабылданды!' : 'Заявка принята!') }}
        </h2>
        <p class="t-body t-muted mt-3">
          {{ tModal.successSubtitle || (store.lang === 'KZ' ? 'Өтінішіңізге рақмет. Менеджеріміз жақын арада сізбен хабарласады.' : 'Спасибо за обращение. Наш менеджер свяжется с вами в ближайшее время.') }}
        </p>

        <dl v-if="submittedData" class="plane mt-6 p-5 text-[15px]">
          <dt class="font-semibold">{{ tModal.detailsTitle || (store.lang === 'KZ' ? 'Өтінім мәліметтері:' : 'Детали заявки:') }}</dt>
          <div class="mt-3 flex justify-between gap-4 border-t border-ink/10 pt-3">
            <dt class="text-ink/64">{{ tModal.organizationLabel || (store.lang === 'KZ' ? 'Ұйым' : 'Организация') }}</dt>
            <dd class="text-right font-semibold">{{ submittedData.organization }}</dd>
          </div>
          <div class="mt-2 flex justify-between gap-4">
            <dt class="text-ink/64">{{ tModal.roleLabel || (store.lang === 'KZ' ? 'Рөлі' : 'Роль') }}</dt>
            <dd class="text-right font-semibold">{{ submittedData.role }}</dd>
          </div>
          <div class="mt-2 flex justify-between gap-4">
            <dt class="text-ink/64">{{ tModal.phoneLabel || 'Телефон' }}</dt>
            <dd class="nums text-right font-semibold">{{ submittedData.phone }}</dd>
          </div>
          <div v-if="submittedData.context" class="mt-3 border-t border-ink/10 pt-3">
            <dt class="text-ink/64">{{ tModal.contextLabel || (store.lang === 'KZ' ? 'Сұраным' : 'Запрос') }}</dt>
            <dd class="mt-1">«{{ submittedData.context }}»</dd>
          </div>
        </dl>

        <button type="button" class="btn btn-primary mt-6 w-full" @click="handleClose">
          {{ tModal.closeBtn || (store.lang === 'KZ' ? 'Түсінікті, жабу' : 'Понятно, закрыть') }}
        </button>
      </div>
    </div>
  </BaseDialog>
</template>

<style scoped>
.field {
  @apply flex flex-col gap-1.5;
}
.field > span {
  @apply text-[13px] font-semibold text-ink/64;
}
.field input,
.field textarea {
  @apply w-full rounded-field border border-ink/20 bg-white px-4 py-3 text-base text-ink;
  transition: border-color 160ms ease;
}
.field input:hover,
.field textarea:hover {
  @apply border-ink/40;
}
.field input:focus-visible,
.field textarea:focus-visible {
  @apply border-primary;
}
</style>
