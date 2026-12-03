
"use client";

import { useRouter } from "next/navigation";
import DashboardStats from "../../components/dashboard/DashboardStats";

type Appointment = {
  id: string;
  client: string;
  professional: string;
  service: string;
  start_at: string;
  status: string;
};

type ServiceStat = {
  name: string;
  count: number;
  percentage: number;
};

type RevenueDay = {
  day: string;
  amount: number;
};

const panel =
  "border-[var(--dashboard-border)] bg-[var(--dashboard-panel)]";

const mutedBorder = "border-[var(--dashboard-border)]";

const money = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

function getDateKey(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function addDays(dateKey: string, amount: number) {
  const date = new Date(`${dateKey}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateLabel(dateKey: string) {
  const [, month, day] = dateKey.split("-");
  return `${day}/${month}`;
}

function formatStatus(status: string) {
  const statuses: Record<string, string> = {
    confirmed: "Confirmado",
    in_progress: "Em andamento",
    completed: "Concluído",
    cancelled: "Cancelado",
    no_show: "Não compareceu",
  };

  return statuses[status] ?? status;
}

export default function DashboardPage() {
  const router = useRouter();

  const todayKey = getDateKey(new Date());

  // Dados fictícios para demonstração do portfólio
  const appointmentsToday = 12;
  const clientsAttended = 8;
  const revenueToday = 485;
  const averageTicket = 60.63;

  const appointments: Appointment[] = [
    {
      id: "demo-1",
      client: "Rafael Martins",
      professional: "Thaw",
      service: "Corte masculino",
      start_at: `${todayKey}T17:00:00-03:00`,
      status: "confirmed",
    },
    {
      id: "demo-2",
      client: "Lucas Ferreira",
      professional: "Otávio",
      service: "Corte + Barba",
      start_at: `${todayKey}T16:00:00-03:00`,
      status: "completed",
    },
    {
      id: "demo-3",
      client: "Pedro Henrique",
      professional: "Thaw",
      service: "Barba",
      start_at: `${todayKey}T15:00:00-03:00`,
      status: "completed",
    },
    {
      id: "demo-4",
      client: "Matheus Costa",
      professional: "Otávio",
      service: "Corte masculino",
      start_at: `${todayKey}T14:00:00-03:00`,
      status: "in_progress",
    },
    {
      id: "demo-5",
      client: "Gabriel Souza",
      professional: "Thaw",
      service: "Sobrancelha",
      start_at: `${todayKey}T13:00:00-03:00`,
      status: "completed",
    },
  ];

  const revenue: RevenueDay[] = Array.from(
    { length: 7 },
    (_, index) => {
      const dateKey = addDays(todayKey, index - 6);
      const amounts = [320, 450, 280, 610, 390, 520, revenueToday];

      return {
        day: formatDateLabel(dateKey),
        amount: amounts[index],
      };
    }
  );

  const services: ServiceStat[] = [
    { name: "Corte masculino", count: 42, percentage: 42 },
    { name: "Corte + Barba", count: 28, percentage: 28 },
    { name: "Barba", count: 18, percentage: 18 },
    { name: "Sobrancelha", count: 8, percentage: 8 },
    { name: "Acabamento", count: 4, percentage: 4 },
  ];

  const navigateTo = (destination: string) => {
    const routes: Record<string, string> = {
      Agendamentos: "/dashboard/agendamentos",
      Clientes: "/dashboard/clientes",
      Serviços: "/dashboard/servicos",
      Profissionais: "/dashboard/profissionais",
      Financeiro: "/dashboard/financeiro",
      Relatórios: "/dashboard/relatorios",
      Configurações: "/dashboard/configuracoes",
    };

    router.push(routes[destination] ?? "/dashboard");
  };

  const maxRevenue = Math.max(
    ...revenue.map((item) => item.amount),
    1
  );

  const serviceGradient = (() => {
    const colors = [
      "#777773",
      "#999993",
      "#B9B9B2",
      "#D2D2CA",
      "#555550",
    ];

    let current = 0;

    const stops = services.map((service, index) => {
      const start = current;
      current += service.percentage;

      return `${colors[index % colors.length]} ${start}% ${current}%`;
    });

    return `conic-gradient(${stops.join(", ")})`;
  })();

  // Calendário do mês atual
  const [year, month] = todayKey.split("-").map(Number);

  const firstWeekday = new Date(
    Date.UTC(year, month - 1, 1)
  ).getUTCDay();

  const daysInMonth = new Date(
    Date.UTC(year, month, 0)
  ).getUTCDate();

  const calendarCells = Array.from(
    { length: Math.ceil((firstWeekday + daysInMonth) / 7) * 7 },
    (_, index) => {
      const day = index - firstWeekday + 1;
      return day >= 1 && day <= daysInMonth ? day : null;
    }
  );

  const monthLabel = new Date(
    Date.UTC(year, month - 1, 1)
  ).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <main className="min-h-screen bg-[var(--dashboard-bg)] text-[var(--dashboard-text)] transition-colors duration-200">
      <div className="p-4 sm:p-5 md:p-8">
        <div className="mb-7">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] opacity-50">
            Visão geral
          </p>

          <h1 className="text-xl font-semibold sm:text-2xl md:text-3xl">
            Olá, administrador!
          </h1>

          <p className="mt-2 text-sm opacity-60">
            Aqui está o resumo da sua barbearia.
          </p>

          <p className="mt-2 text-xs text-amber-600">
            Ambiente demonstrativo · Dados fictícios
          </p>
        </div>

        <DashboardStats
          appointmentsToday={appointmentsToday}
          clientsAttended={clientsAttended}
          revenueToday={revenueToday}
          averageTicket={averageTicket}
        />

        {/* Gráficos */}
        <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-[1.5fr_1fr]">
          <section className={`rounded-xl border p-5 md:p-6 ${panel}`}>
            <div className="mb-6">
              <h2 className="font-semibold">Faturamento</h2>
              <p className="mt-1 text-xs opacity-50">
                Últimos sete dias
              </p>
            </div>

            <div className="flex h-40 items-end justify-around gap-2 border-b border-current/10 pb-2 sm:h-48 sm:gap-3">
              {revenue.map((item) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div
                    className="w-full max-w-12 rounded-t-md bg-[#858580] transition"
                    style={{
                      height:
                        item.amount > 0
                          ? `${Math.max(
                              (item.amount / maxRevenue) * 100,
                              3
                            )}%`
                          : "0%",
                    }}
                    title={`${item.day}: ${money(item.amount)}`}
                  />

                  <span className="text-[10px] opacity-60">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs opacity-50">
              Total no período:{" "}
              {money(
                revenue.reduce(
                  (sum, item) => sum + item.amount,
                  0
                )
              )}
            </p>
          </section>

          <section className={`rounded-xl border p-5 md:p-6 ${panel}`}>
            <h2 className="font-semibold">
              Serviços mais realizados
            </h2>

            <p className="mt-1 text-xs opacity-50">
              Atendimentos concluídos
            </p>

            <div className="my-6 flex justify-center">
              <div
                className="flex size-36 items-center justify-center rounded-full"
                style={{ background: serviceGradient }}
              >
                <div className="flex size-24 flex-col items-center justify-center rounded-full bg-[var(--dashboard-panel)]">
                  <span className="text-xl font-semibold">
                    {services.reduce(
                      (sum, item) => sum + item.count,
                      0
                    )}
                  </span>

                  <span className="text-[10px] opacity-50">
                    Serviços
                  </span>
                </div>
              </div>
            </div>

            <div className="my-6 space-y-3">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="opacity-70">
                    {service.name}
                  </span>

                  <span className="font-medium">
                    {service.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Últimos agendamentos e calendário */}
        <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
          <section className={`overflow-hidden rounded-xl border ${panel}`}>
            <div className="flex items-center justify-between gap-3 p-5">
              <div>
                <h2 className="font-semibold">
                  Últimos agendamentos
                </h2>

                <p className="mt-1 text-xs opacity-50">
                  Acompanhe os atendimentos
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigateTo("Agendamentos")}
                className="text-sm underline underline-offset-4 opacity-70 hover:opacity-100"
              >
                Ver todos
              </button>
            </div>

            {/* Versão para celular */}
            <div className="space-y-3 p-4 md:hidden">
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`rounded-lg border p-3 ${mutedBorder}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {appointment.client}
                      </p>

                      <p className="mt-1 text-xs opacity-60">
                        {formatTime(appointment.start_at)}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full border border-[var(--dashboard-border)] px-2 py-1 text-[10px]">
                      {formatStatus(appointment.status)}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1 text-xs opacity-70">
                    <p>
                      <span className="font-medium">Serviço:</span>{" "}
                      {appointment.service}
                    </p>

                    <p>
                      <span className="font-medium">Profissional:</span>{" "}
                      {appointment.professional}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Versão para computador */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="border-y border-current/10 text-xs opacity-50">
                  <tr>
                    <th className="px-5 py-3 font-medium">Cliente</th>
                    <th className="px-5 py-3 font-medium">Serviço</th>
                    <th className="px-5 py-3 font-medium">Profissional</th>
                    <th className="px-5 py-3 font-medium">Horário</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appointment) => (
                    <tr
                      key={appointment.id}
                      className="border-b border-current/10 last:border-0"
                    >
                      <td className="px-5 py-4 font-medium">
                        {appointment.client}
                      </td>

                      <td className="px-5 py-4 opacity-70">
                        {appointment.service}
                      </td>

                      <td className="px-5 py-4 opacity-70">
                        {appointment.professional}
                      </td>

                      <td className="px-5 py-4 opacity-70">
                        {formatTime(appointment.start_at)}
                      </td>

                      <td className="px-5 py-4">
                        {formatStatus(appointment.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="space-y-5">
            <section className={`rounded-xl border p-5 ${panel}`}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold">Calendário</h2>

                <span className="text-xs capitalize opacity-50">
                  {monthLabel}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-y-3 text-center text-xs">
                {["D", "S", "T", "Q", "Q", "S", "S"].map(
                  (day, index) => (
                    <span
                      key={`${day}-${index}`}
                      className="opacity-50"
                    >
                      {day}
                    </span>
                  )
                )}

                {calendarCells.map((day, index) => (
                  <span
                    key={index}
                    className={`mx-auto flex size-7 items-center justify-center rounded-full ${
                      day === Number(todayKey.slice(8, 10))
                        ? "bg-[var(--dashboard-muted)] font-semibold text-[var(--dashboard-text)]"
                        : day
                          ? ""
                          : "opacity-0"
                    }`}
                  >
                    {day ?? ""}
                  </span>
                ))}
              </div>
            </section>

            {/* Ações rápidas */}
            <section className={`rounded-xl border p-5 ${panel}`}>
              <h2 className="mb-4 font-semibold">
                Ações rápidas
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Novo agendamento",
                  "Cadastrar cliente",
                  "Adicionar serviço",
                  "Ver financeiro",
                ].map((action) => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => {
                      const destination = action.includes("agendamento")
                        ? "Agendamentos"
                        : action.includes("cliente")
                          ? "Clientes"
                          : action.includes("serviço")
                            ? "Serviços"
                            : "Financeiro";

                      navigateTo(destination);
                    }}
                    className="min-h-16 rounded-lg border border-[var(--dashboard-border)] p-3 text-xs transition hover:bg-[var(--dashboard-hover)]"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="py-6 text-center text-xs opacity-40">
          ThawBlack · Barbearia & Escola
        </footer>
      </div>
    </main>
  );
}
