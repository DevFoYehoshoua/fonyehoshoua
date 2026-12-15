import site from './site.json'

export function phoneHref(phone = site.contact.phone) {
  return `tel:${phone.replace(/\s/g, '')}`
}

export function formatPhone(phone = site.contact.phone) {
  const digits = phone.replace(/^\+/, '').replace(/\s/g, '')
  const country = digits.slice(0, 2)
  const rest = digits.slice(2)
  const grouped =
    rest.length === 9
      ? `${rest[0]} ${rest.slice(1).match(/.{1,2}/g).join(' ')}`
      : (rest.match(/.{1,2}/g)?.join(' ') ?? '')
  return `+${country} ${grouped}`.trim()
}

export function paypalDonateUrl(itemName) {
  const params = new URLSearchParams({
    business: site.paypal.business,
    cmd: '_donations',
    item_name: itemName,
    amount: '0',
    currency_code: 'EUR'
  })
  return `https://www.paypal.com/donate?${params.toString()}`
}

export const paypalMeUrl = `https://www.paypal.me/${site.paypal.me}`

export default site
