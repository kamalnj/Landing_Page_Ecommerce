import { useState } from 'react'
import { products } from '../data/products'
import { ORDER_SHEET_ENDPOINT } from '../data/config'
import { orderMessage, toLatin } from '../utils/whatsapp'

const empty = { name: '', phone: '', quantity: '1', city: '', address: '', notes: '' }

function validate(o) {
  const e = {}
  if (o.name.trim().length < 2) e.name = 'أدخلوا الاسم الكامل.'
  if (!/^(\+212|00212|0)[5-7]\d{8}$/.test(toLatin(o.phone).replace(/[\s.-]/g, ''))) e.phone = 'أدخلوا رقماً مغربياً، مثل 0612345678.'
  if (!o.code) e.code = 'اختاروا المنتج.'
  if (!/^[1-9]\d*$/.test(toLatin(o.quantity))) e.quantity = 'أدخلوا عدداً صحيحاً، 1 أو أكثر.'
  if (!o.city.trim()) e.city = 'أدخلوا المدينة.'
  if (o.address.trim().length < 8) e.address = 'أدخلوا عنوان التوصيل الكامل.'
  return e
}

function Field({ name, label, error, as: Tag = 'input', children, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <Tag id={name} name={name} className="field" aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined} {...props}>{children}</Tag>
      {error && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}

export default function OrderForm({ code, onCodeChange }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const order = { ...form, code }
  const product = products.find((p) => p.code === code)
  const subtotal = product?.price && /^[1-9]\d*$/.test(toLatin(form.quantity)) ? product.price * Number(toLatin(form.quantity)) : null

  const change = ({ target: { name, value } }) => {
    if (name === 'code') onCodeChange(value)
    else setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setSubmitError('')
  }
  const submit = async (event) => {
    event.preventDefault()
    const found = validate(order)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(first).focus()
    if (!ORDER_SHEET_ENDPOINT) {
      setSubmitError('خدمة الطلبات غير مفعّلة بعد. يُرجى المحاولة لاحقاً.')
      return
    }

    setSubmitting(true)
    setSubmitError('')
    try {
      const fields = new URLSearchParams({
        name: order.name.trim(),
        phone: toLatin(order.phone.trim()),
        productCode: product.code,
        product: product.name,
        quantity: toLatin(order.quantity),
        total: subtotal === null ? 'À confirmer' : `${subtotal} MAD`,
        city: order.city.trim(),
        address: order.address.trim(),
        notes: order.notes.trim() || 'Aucune',
        message: orderMessage(order, product),
      })
      await fetch(ORDER_SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: fields,
      })
      setSent({ key: JSON.stringify(order) })
    } catch {
      setSubmitError('تعذر إرسال طلبكم الآن. يُرجى إعادة المحاولة.')
    } finally {
      setSubmitting(false)
    }
  }
  const bind = (name) => ({ name, value: order[name], onChange: change, error: errors[name] })

  return (
    <section id="order" className="section">
      <div className="wrap max-w-3xl">
        <h2 className="title">أتمم طلبكم</h2>
        <p className="mt-4">املؤوا معلوماتكم وأرسلوا طلبكم مباشرة. سنتواصل معكم لتأكيده.</p>
        <form noValidate onSubmit={submit} className="mt-10 grid gap-5 bg-beige p-5 sm:grid-cols-2 sm:p-10">
          <Field label="الاسم الكامل" autoComplete="name" {...bind('name')} />
          <Field label="رقم الهاتف" type="tel" dir="ltr" autoComplete="tel" placeholder="0612345678" {...bind('phone')} />
          <Field label="رقم واسم المنتج" as="select" {...bind('code')}>
            <option value="">اختاروا المنتج</option>
            {products.map((p) => <option key={p.code} value={p.code}>{p.code} - {p.name} {p.price ? `(${p.price} درهم)` : ''}</option>)}
          </Field>
          <Field label="الكمية" inputMode="numeric" {...bind('quantity')} />
          <Field label="المدينة" autoComplete="address-level2" {...bind('city')} />
          <div className="sm:col-span-2"><Field label="عنوان التوصيل الكامل" as="textarea" rows="3" autoComplete="street-address" {...bind('address')} /></div>
          <div className="sm:col-span-2"><Field label="ملاحظات إضافية (اختياري)" as="textarea" rows="2" {...bind('notes')} /></div>
          <div className="flex justify-between border-t border-brown/30 pt-4 sm:col-span-2">
            <span>المجموع (دون التوصيل)</span>
            <strong aria-live="polite">{subtotal === null ? (product ? 'سيتم تأكيده لاحقاً' : 'اختاروا المنتج') : `${subtotal} درهم`}</strong>
          </div>
          <button type="submit" className="btn sm:col-span-2 disabled:cursor-not-allowed disabled:opacity-60" disabled={submitting}>
            {submitting ? 'جاري إرسال طلبكم…' : 'إرسال الطلب'}
          </button>
          <div role="status" className="sm:col-span-2">
            {sent?.key === JSON.stringify(order) && (
              <p className="border border-cocoa bg-ivory p-4">
                <strong>تم إرسال طلبكم بنجاح.</strong> شكراً لثقتكم بـ BeautyHouse. سنتواصل معكم قريباً لتأكيد الطلب.
              </p>
            )}
            {submitError && <p className="border border-red-700 bg-red-50 p-4 text-red-800">{submitError}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
