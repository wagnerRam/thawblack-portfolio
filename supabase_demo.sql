
-- =====================================================
-- THAWBLACK PORTFOLIO DEMO
-- ETAPA 1: ESTRUTURA DO BANCO DE DADOS
-- Projeto independente de demonstração
-- =====================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =====================================================
-- 1. PROFISSIONAIS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.professionals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  photo_url TEXT,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================
-- 2. SERVIÇOS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  duration_minutes INTEGER NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT services_price_check CHECK (price >= 0),
  CONSTRAINT services_duration_check CHECK (duration_minutes > 0)
);

-- =====================================================
-- 3. SERVIÇOS POR PROFISSIONAL
-- =====================================================

CREATE TABLE IF NOT EXISTS public.professional_services (
  professional_id UUID NOT NULL
    REFERENCES public.professionals(id) ON DELETE CASCADE,

  service_id UUID NOT NULL
    REFERENCES public.services(id) ON DELETE CASCADE,

  price NUMERIC(10,2) NOT NULL,
  duration_minutes INTEGER NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (professional_id, service_id),

  CONSTRAINT professional_services_price_check CHECK (price >= 0),
  CONSTRAINT professional_services_duration_check CHECK (duration_minutes > 0)
);

-- =====================================================
-- 4. HORÁRIOS DOS PROFISSIONAIS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.professional_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  professional_id UUID NOT NULL
    REFERENCES public.professionals(id) ON DELETE CASCADE,

  day_of_week INTEGER NOT NULL,
  is_open BOOLEAN NOT NULL DEFAULT TRUE,
  opening_time TIME,
  closing_time TIME,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT professional_schedules_day_check
    CHECK (day_of_week BETWEEN 0 AND 6),

  CONSTRAINT professional_schedules_time_check
    CHECK (
      (is_open = FALSE)
      OR (
        opening_time IS NOT NULL
        AND closing_time IS NOT NULL
        AND opening_time < closing_time
      )
    ),

  UNIQUE (professional_id, day_of_week)
);

-- =====================================================
-- 5. CLIENTES
-- =====================================================

CREATE TABLE IF NOT EXISTS public.clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS clients_phone_normalized_unique
ON public.clients (
  regexp_replace(phone, '\D', '', 'g')
);

-- =====================================================
-- 6. AGENDAMENTOS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  client_id UUID NOT NULL
    REFERENCES public.clients(id),

  professional_id UUID NOT NULL
    REFERENCES public.professionals(id),

  auth_user_id UUID,
  origin TEXT NOT NULL DEFAULT 'website',
  status TEXT NOT NULL DEFAULT 'confirmed',

  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ NOT NULL,

  notes TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT appointments_status_check
    CHECK (
      status IN (
        'confirmed',
        'in_progress',
        'completed',
        'cancelled',
        'no_show'
      )
    ),

  CONSTRAINT appointments_time_check
    CHECK (end_at > start_at)
);

CREATE INDEX IF NOT EXISTS appointments_professional_start_idx
ON public.appointments (professional_id, start_at);

CREATE INDEX IF NOT EXISTS appointments_client_idx
ON public.appointments (client_id);

-- =====================================================
-- 7. SERVIÇOS VINCULADOS AO AGENDAMENTO
-- =====================================================

CREATE TABLE IF NOT EXISTS public.appointment_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  appointment_id UUID NOT NULL
    REFERENCES public.appointments(id) ON DELETE CASCADE,

  service_id UUID NOT NULL
    REFERENCES public.services(id),

  service_name TEXT NOT NULL,
  price_snapshot NUMERIC(10,2) NOT NULL,
  duration_minutes INTEGER NOT NULL,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT appointment_items_price_check
    CHECK (price_snapshot >= 0),

  CONSTRAINT appointment_items_duration_check
    CHECK (duration_minutes > 0)
);

CREATE INDEX IF NOT EXISTS appointment_items_appointment_idx
ON public.appointment_items (appointment_id);

-- =====================================================
-- 8. PAGAMENTOS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  appointment_id UUID NOT NULL UNIQUE
    REFERENCES public.appointments(id),

  amount NUMERIC(10,2) NOT NULL,
  payment_method TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  paid_at TIMESTAMPTZ,
  notes TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT payments_amount_check CHECK (amount >= 0),

  CONSTRAINT payments_status_check
    CHECK (status IN ('pending', 'paid', 'cancelled'))
);

-- =====================================================
-- 9. DESPESAS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  description TEXT NOT NULL,
  category TEXT,
  amount NUMERIC(10,2) NOT NULL,
  expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
  payment_method TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT expenses_amount_check CHECK (amount >= 0)
);

-- =====================================================
-- 10. RECEITAS MANUAIS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.manual_revenues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  description TEXT NOT NULL,
  category TEXT,
  amount NUMERIC(10,2) NOT NULL,
  revenue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  payment_method TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT manual_revenues_amount_check CHECK (amount >= 0)
);

-- =====================================================
-- 11. CAIXA
-- =====================================================

CREATE TABLE IF NOT EXISTS public.cash_registers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opening_balance NUMERIC(10,2) NOT NULL DEFAULT 0,
  closing_balance NUMERIC(10,2),
  opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  closed_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'open',
  notes TEXT,

  CONSTRAINT cash_registers_status_check
    CHECK (status IN ('open', 'closed'))
);

-- =====================================================
-- 12. ÍNDICES AUXILIARES
-- =====================================================

CREATE INDEX IF NOT EXISTS appointments_status_idx
ON public.appointments (status);

CREATE INDEX IF NOT EXISTS payments_status_paid_at_idx
ON public.payments (status, paid_at);

CREATE INDEX IF NOT EXISTS expenses_date_idx
ON public.expenses (expense_date);

CREATE INDEX IF NOT EXISTS manual_revenues_date_idx
ON public.manual_revenues (revenue_date);
