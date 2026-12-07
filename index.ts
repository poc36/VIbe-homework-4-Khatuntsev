type DeliveryMethod = 'pickup' | 'courier'

interface Order {
  title: string
  price: number
  quantity: number
  delivery: DeliveryMethod
  urgent: boolean
}