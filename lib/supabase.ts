// Supabase client configuration
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Helper functions for common operations
export const auth = {
  signUp: async (email: string, password: string, metadata?: any) => {
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    })
  },

  signIn: async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({ email, password })
  },

  signOut: async () => {
    return await supabase.auth.signOut()
  },

  getUser: async () => {
    return await supabase.auth.getUser()
  },

  getSession: async () => {
    return await supabase.auth.getSession()
  },

  resetPassword: async (email: string) => {
    return await supabase.auth.resetPasswordForEmail(email)
  }
}

// Database helpers
export const db = {
  // Services
  getServices: async () => {
    return await supabase
      .from('service_tiers')
      .select('*')
      .eq('is_active', true)
      .order('display_order')
  },

  // Products
  getProducts: async (type?: string) => {
    let query = supabase
      .from('digital_products')
      .select('*')
      .eq('is_active', true)
    
    if (type) {
      query = query.eq('product_type', type)
    }

    return await query.order('display_order')
  },

  // Bundles
  getBundles: async () => {
    return await supabase
      .from('product_bundles')
      .select(`
        *,
        bundle_products (
          digital_products (*)
        )
      `)
      .eq('is_active', true)
  },

  // Portfolio
  getPortfolio: async (featured = false) => {
    let query = supabase
      .from('portfolio_projects')
      .select('*')
      .eq('is_active', true)

    if (featured) {
      query = query.eq('is_featured', true)
    }

    return await query.order('display_order')
  },

  // Testimonials
  getTestimonials: async (limit = 6) => {
    return await supabase
      .from('testimonials')
      .select('*')
      .eq('is_approved', true)
      .order('display_order')
      .limit(limit)
  },

  // Contact
  submitContact: async (data: {
    full_name: string
    email: string
    phone?: string
    subject?: string
    message: string
  }) => {
    return await supabase
      .from('contact_messages')
      .insert([data])
  },

  // Newsletter
  subscribeNewsletter: async (email: string, full_name?: string) => {
    return await supabase
      .from('newsletter_subscribers')
      .insert([{ email, full_name }])
  },

  // Service Request
  submitServiceRequest: async (data: {
    full_name: string
    email: string
    phone?: string
    company?: string
    service_tier_id: string
    project_description: string
    budget_range?: string
    timeline?: string
  }) => {
    return await supabase
      .from('service_requests')
      .insert([data])
  }
}
