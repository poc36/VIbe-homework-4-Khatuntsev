type DeliveryMethod = 'pickup' | 'courier'

interface Order {
  title: string
  price: number
  quantity: number
  delivery: DeliveryMethod
  urgent: boolean
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity
  const delivery = order.delivery === 'courier' ? 300 : 0
  const urgency = order.urgent ? 500 : 0

  return {
    subtotal: subtotal,
    delivery: delivery,
    urgency: urgency,
    total: subtotal + delivery + urgency,
  }
}

function validateOrder(order: Order): string | null {
  if (order.title.trim() === '') {
    return 'название не должно быть пустым'
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return 'цена должна быть неотрицательным конечным числом'
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return 'количество должно быть целым числом больше 0'
  }
  return null
}

function printOrder(order: Order): void {
  const error = validateOrder(order)
  if (error !== null) {
    console.log(`Ошибка заказа «${order.title}»: ${error}`)
    return
  }
  const result = calculateOrder(order)
  console.log(
    `${order.title} | подытог: ${result.subtotal} | доставка: ${result.delivery} | срочность: ${result.urgency} | итого: ${result.total}`
  )
}

const orders: Order[] = [
  { title: 'Набор стикеров', price: 250, quantity: 4, delivery: 'pickup', urgent: false },
  { title: 'Футболка', price: 1200, quantity: 2, delivery: 'courier', urgent: true },
  { title: 'Значок', price: 150, quantity: 0, delivery: 'pickup', urgent: false },
  { title: 'Плакат', price: -100, quantity: 1, delivery: 'courier', urgent: false },
]

orders.forEach((order) => printOrder(order))