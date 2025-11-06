// API client for Edge Functions
const API_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL + '/functions/v1'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Generic fetch wrapper
async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}/${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'API request failed')
    }

    return data
  } catch (error: any) {
    console.error(`API Error [${endpoint}]:`, error)
    return {
      success: false,
      error: error.message || 'Unknown error occurred'
    }
  }
}

// API endpoints
export const api = {
  // Services
  getServices: () => apiFetch('get-services'),

  // Products
  getProducts: (type?: string) => {
    const params = type ? `?type=${type}` : ''
    return apiFetch(`get-products${params}`)
  },

  // Bundles
  getBundles: () => apiFetch('get-bundles'),

  // Portfolio
  getPortfolio: (featured = false) => {
    const params = featured ? '?featured=true' : ''
    return apiFetch(`get-portfolio${params}`)
  },

  // Testimonials
  getTestimonials: (featured = false, limit = 6) => {
    const params = `?featured=${featured}&limit=${limit}`
    return apiFetch(`get-testimonials${params}`)
  },

  // Contact form
  submitContact: (data: {
    full_name: string
    email: string
    phone?: string
    subject?: string
    message: string
  }) => apiFetch('submit-contact', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  // Newsletter subscription
  subscribeNewsletter: (email: string, full_name?: string) =>
    apiFetch('subscribe-newsletter', {
      method: 'POST',
      body: JSON.stringify({ email, full_name }),
    }),

  // Service request
  submitServiceRequest: (data: {
    full_name: string
    email: string
    phone?: string
    company?: string
    service_tier_id: string
    project_description: string
    budget_range?: string
    timeline?: string
  }) => apiFetch('submit-service-request', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  // Orders (authenticated)
  createOrder: (
    token: string,
    data: {
      items: Array<{
        item_type: 'product' | 'bundle' | 'service'
        item_id: string
        quantity: number
      }>
      customer_info: {
        name: string
        email: string
        phone?: string
      }
    }
  ) => apiFetch('create-order', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }),

  // Get user orders
  getMyOrders: (token: string) =>
    apiFetch('my-orders', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    }),

  // Get order details
  getOrderDetails: (token: string, orderId: string) =>
    apiFetch(`order-details/${orderId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    }),
}

// Format currency
export function formatCurrency(amount: number, currency = 'IDR'): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount)
}

// Format date
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

// Validate email
export function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// Validate phone (Indonesia)
export function isValidPhone(phone: string): boolean {
  const regex = /^(\+62|62|0)[0-9]{9,12}$/
  return regex.test(phone.replace(/[\s-]/g, ''))
}
