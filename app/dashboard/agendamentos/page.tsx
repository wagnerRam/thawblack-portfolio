
"use client";

import { useMemo, useState } from "react";

type Status =
  | "Agendado"
  | "Em andamento"
  | "Concluído"
  | "Cancelado"
  | "Não compareceu";

type Appointment = {
  id: string;
  customer: string;
  phone: string;
  service: string;
  professional: string;
  date: string;
  time: string;
  price: number;
  status: Status;
  notes: string;
};

type PaymentMethod = "cash" | "pix" | "debit" | "credit";

const money = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

function today() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function addDays(date: string, amount: number) {
  const result = new Date(`${date}T12:00:00Z`);
  result.setUTCDate(result.getUTCDate() + amount);
  return result.toISOString().slice(0, 10);
}

function formatDate(date: string) {
  return date.split("-").reverse().join("/");
}

function createDemoAppointments(): Appointment[] {
  const currentDate = today();

  return [
    {
      id: "demo-1",
      customer: "Rafael Martins",
      phone: "(11) 99999-1001",
      service: "Corte masculino",
      professional: "Thaw",
      date: currentDate,
      time: "09:00",
      price: 45,
      status: "Concluído",
      notes: "",
    },
    {
      id: "demo-2",
      customer: "Lucas Ferreira",
      phone: "(11) 99999-1002",
      service: "Corte + Barba",
      professional: "Otávio",
      date: currentDate,
      time: "10:00",
      price: 70,
      status: "Concluído",
      notes: "",
    },
    {
      id: "demo-3",
      customer: "Pedro Henrique",
      phone: "(11) 99999-1003",
      service: "Barba",
      professional: "Thaw",
      date: currentDate,
      time: "11:00",
      price: 30,
      status: "Em andamento",
      notes: "",
    },
    {
      id: "demo-4",
      customer: "Matheus Costa",
      phone: "(11) 99999-1004",
      service: "Corte masculino",
      professional: "Otávio",
      date: currentDate,
      time: "14:00",
      price: 45,
      status: "Agendado",
      notes: "",
    },
    {
      id: "demo-5",
      customer: "Gabriel Souza",
      phone: "(11) 99999-1005",
      service: "Sobrancelha",
      professional: "Thaw",
      date: currentDate,
      time: "15:00",
      price: 15,
      status: "Agendado",
      notes: "",
    },
    {
      id: "demo-6",
      customer: "André Oliveira",
      phone: "(11) 99999-1006",
      service: "Corte + Barba",
      professional: "Otávio",
      date: currentDate,
      time: "16:00",
      price: 70,
      status: "Agendado",
      notes: "",
    },
    {
      id: "demo-7",
      customer: "Bruno Almeida",
      phone: "(11) 99999-1007",
      service: "Corte masculino",
      professional: "Thaw",
      date: addDays(currentDate, 1),
      time: "09:00",
      price: 45,
      status: "Agendado",
      notes: "",
    },
    {
      id: "demo-8",
      customer: "Felipe Santos",
      phone: "(11) 99999-1008",
      service: "Barba",
      professional: "Otávio",
      date: addDays(currentDate, 1),
      time: "10:00",
      price: 30,
      status: "Agendado",
      notes: "",
    },
    {
      id: "demo-9",
      customer: "Thiago Ribeiro",
      phone: "(11) 99999-1009",
      service: "Corte masculino",
      professional: "Thaw",
      date: addDays(currentDate, -1),
      time: "15:00",
      price: 45,
      status: "Não compareceu",
      notes: "",
    },
  ];
}

const statusClass: Record<Status, string> = {
  Agendado: "status-scheduled",
  "Em andamento": "status-scheduled",
  Concluído: "status-done",
  Cancelado: "status-cancelled",
  "Não compareceu": "status-cancelled",
};

export default function AgendamentosPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(
    createDemoAppointments
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [selectedDate, setSelectedDate] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [revenueToday, setRevenueToday] = useState(115);
  const [paymentAppointment, setPaymentAppointment] =
    useState<Appointment | null>(null);

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("pix");

  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return appointments
      .filter((item) => {
        const matchesSearch = [
          item.customer,
          item.phone,
          item.service,
          item.professional,
        ].some((value) => value.toLowerCase().includes(term));

        const matchesStatus =
          filter === "Todos" || item.status === filter;

        const matchesDate =
          !selectedDate || item.date === selectedDate;

        return matchesSearch && matchesStatus && matchesDate;
      })
      .sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(
          `${b.date} ${b.time}`
        )
      );
  }, [appointments, search, filter, selectedDate]);

  const todayAppointments = appointments.filter(
    (item) =>
      item.date === today() && item.status !== "Cancelado"
  );

  const completedToday = appointments.filter(
    (item) =>
      item.date === today() && item.status === "Concluído"
  );

  function changeStatus(id: string, status: Status) {
    setUpdatingId(id);

    setAppointments((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    setNotice("Status atualizado na demonstração.");

    setUpdatingId(null);
  }

  function confirmPaymentAndComplete() {
    if (!paymentAppointment) return;

    const appointment = paymentAppointment;

    setAppointments((current) =>
      current.map((item) =>
        item.id === appointment.id
          ? { ...item, status: "Concluído" }
          : item
      )
    );

    setRevenueToday(
      (current) => current + appointment.price
    );

    setNotice(
      `Pagamento demonstrativo de ${money(appointment.price)} registrado via ${paymentMethod.toUpperCase()}.`
    );

    setPaymentAppointment(null);
  }

  function resetDemo() {
    setAppointments(createDemoAppointments());
    setRevenueToday(115);
    setSearch("");
    setFilter("Todos");
    setSelectedDate("");
    setNotice("Dados demonstrativos restaurados.");
  }

  return (
    <main className="appointments-page">
      <style jsx global>{`
        .appointments-page {
          --page: var(--dashboard-bg, #0a0a0a);
          --surface: var(--dashboard-panel, #171716);
          --surface-hover: var(--dashboard-hover, #2b2b2e);
          --text: var(--dashboard-text, #f1eee3);
          --muted: color-mix(in srgb, var(--dashboard-text, #f1eee3) 60%, transparent);
          --border: var(--dashboard-border, #3b3b3f);
          --input: var(--dashboard-bg, #0a0a0a);
          min-height: 100vh;
          padding: 36px;
          background: var(--page);
          color: var(--text);
          font-family: Arial, Helvetica, sans-serif;
        }

        .appointments-page *,
        .appointments-page *::before,
        .appointments-page *::after {
          box-sizing: border-box;
        }

        .appointments-page .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 28px;
        }

        .appointments-page h1 {
          font-size: clamp(26px, 3vw, 34px);
          letter-spacing: -1px;
          margin: 0 0 8px;
        }

        .appointments-page p { margin-top: 0; }

        .appointments-page .muted {
          color: var(--muted);
          font-size: 14px;
        }

        .appointments-page button,
        .appointments-page input,
        .appointments-page select {
          font: inherit;
        }

        .appointments-page button { cursor: pointer; }

        .appointments-page button:disabled {
          opacity: .5;
          cursor: wait;
        }

        .appointments-page .primary {
          border: 1px solid var(--text);
          border-radius: 9px;
          padding: 12px 17px;
          background: var(--text);
          color: var(--page);
          font-weight: 700;
          transition: opacity .2s ease;
        }

        .appointments-page .primary:hover:not(:disabled) {
          opacity: .86;
        }

        .appointments-page .secondary {
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 8px 10px;
          background: transparent;
          color: var(--text);
          font-size: 13px;
          transition: background .18s ease, border-color .18s ease;
        }

        .appointments-page .secondary:hover:not(:disabled) {
          background: var(--surface-hover);
          border-color: var(--text);
        }

        .appointments-page .metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 26px;
        }

        .appointments-page .metric,
        .appointments-page .panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 13px;
        }

        .appointments-page .metric { padding: 20px; }

        .appointments-page .metric-label {
          color: var(--muted);
          font-size: 13px;
        }

        .appointments-page .metric-value {
          font-size: 27px;
          font-weight: 700;
          margin-top: 12px;
        }

        .appointments-page .panel { overflow: hidden; }

        .appointments-page .filters {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          padding: 18px;
          border-bottom: 1px solid var(--border);
        }

        .appointments-page .control {
          width: 100%;
          min-width: 0;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 11px 12px;
          background: var(--input);
          color: var(--text);
        }

        .appointments-page .control::placeholder {
          color: var(--muted);
        }

        .appointments-page .search { flex: 1 1 230px; }
        .appointments-page .filter-select { flex: 0 1 180px; }
        .appointments-page .date-filter { flex: 0 1 170px; }

        .appointments-page .table-wrap { overflow-x: auto; }

        .appointments-page table {
          width: 100%;
          min-width: 1160px;
          table-layout: fixed;
          border-collapse: collapse;
          text-align: left;
        }

        .appointments-page th {
          color: var(--muted);
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .5px;
          background: var(--surface);
        }

        .appointments-page th,
        .appointments-page td {
          padding: 16px 18px;
          border-bottom: 1px solid var(--border);
        }

        .appointments-page td { font-size: 13px; }

        .appointments-page tbody tr:hover {
          background: var(--surface-hover);
        }

        .appointments-page .customer-name {
          font-weight: 700;
          margin-bottom: 5px;
        }

        .appointments-page .subtext {
          color: var(--muted);
          font-size: 12px;
        }

        .appointments-page .status {
          display: inline-block;
          border-radius: 20px;
          padding: 6px 9px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .appointments-page .status-scheduled {
          color: #f4d779;
          background: #5b491b;
        }

        .appointments-page .status-done {
          color: #a7f3d0;
          background: #174b3b;
        }

        .appointments-page .status-cancelled {
          color: #fecaca;
          background: #542626;
        }

        .appointments-page .actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }

        .appointments-page .actions button {
          white-space: nowrap;
          flex: 0 0 auto;
        }

        .appointments-page .empty {
          text-align: center;
          padding: 48px 20px;
          color: var(--muted);
        }

        .appointments-page .notice {
          margin-top: 16px;
          color: var(--muted);
          font-size: 12px;
        }

        .appointments-page .demo-notice {
          margin: 0 0 20px;
          padding: 11px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--muted);
          font-size: 12px;
        }

        .appointments-page .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 18px;
          background: rgba(0, 0, 0, .72);
        }

        .appointments-page .payment-modal {
          width: min(100%, 460px);
          padding: 24px;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--surface);
          color: var(--text);
          box-shadow: 0 24px 80px rgba(0, 0, 0, .4);
        }

        .appointments-page .payment-modal h2 {
          margin: 0 0 8px;
          font-size: 22px;
        }

        .appointments-page .modal-field {
          display: grid;
          gap: 8px;
          margin-top: 18px;
        }

        .appointments-page .modal-label {
          color: var(--muted);
          font-size: 13px;
          font-weight: 600;
        }

        .appointments-page .payment-value {
          font-size: 26px;
          font-weight: 700;
        }

        .appointments-page .modal-actions {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 24px;
        }

        @media (max-width: 700px) {
          .appointments-page { padding: 22px 14px; }
          .appointments-page .topbar {
            align-items: flex-start;
            flex-direction: column;
          }
          .appointments-page .metrics {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .appointments-page .metric { padding: 16px; }
          .appointments-page .metric-value { font-size: 23px; }
          .appointments-page .filters { align-items: stretch; }
          .appointments-page .search,
          .appointments-page .filter-select,
          .appointments-page .date-filter {
            flex: 1 1 100%;
          }
        }
      `}</style>

      <header className="topbar">
        <div>
          <p className="muted">THAWBLACK / GESTÃO</p>
          <h1>Agendamentos</h1>
          <p className="muted">
            Gerencie os horários e acompanhe os atendimentos da barbearia.
          </p>
        </div>

        <button
          type="button"
          className="primary"
          onClick={resetDemo}
          disabled={updatingId !== null}
        >
          Restaurar demonstração
        </button>
      </header>

      <div className="demo-notice">
        Ambiente demonstrativo. Os agendamentos e pagamentos exibidos são fictícios.
        As alterações ficam apenas nesta sessão e não são enviadas ao banco de dados.
      </div>

      {notice && (
        <p className="demo-notice" role="status">
          {notice}
        </p>
      )}

      <section className="metrics">
        <article className="metric">
          <div className="metric-label">Atendimentos de hoje</div>
          <div className="metric-value">{todayAppointments.length}</div>
        </article>

        <article className="metric">
          <div className="metric-label">Concluídos hoje</div>
          <div className="metric-value">{completedToday.length}</div>
        </article>

        <article className="metric">
          <div className="metric-label">Recebimentos de hoje</div>
          <div className="metric-value">{money(revenueToday)}</div>
        </article>
      </section>

      <section className="panel">
        <div className="filters">
          <div className="search">
            <input
              className="control"
              placeholder="Buscar cliente, serviço ou profissional..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Buscar agendamentos"
            />
          </div>

          <div className="filter-select">
            <select
              className="control"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filtrar por status"
            >
              <option value="Todos">Todos os status</option>
              <option value="Agendado">Agendados</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Concluído">Concluídos</option>
              <option value="Cancelado">Cancelados</option>
              <option value="Não compareceu">Não compareceu</option>
            </select>
          </div>

          <div className="date-filter">
            <input
              className="control"
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              aria-label="Filtrar por data"
            />
          </div>

          {selectedDate && (
            <button
              className="secondary"
              onClick={() => setSelectedDate("")}
            >
              Limpar data
            </button>
          )}
        </div>

        <div className="table-wrap">
          <table>
            <colgroup>
              <col style={{ width: "220px" }} />
              <col style={{ width: "150px" }} />
              <col style={{ width: "180px" }} />
              <col style={{ width: "150px" }} />
              <col style={{ width: "100px" }} />
              <col style={{ width: "140px" }} />
              <col style={{ width: "260px" }} />
            </colgroup>

            <thead>
              <tr>
                <th>Cliente</th>
                <th>Data e hora</th>
                <th>Serviço</th>
                <th>Profissional</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="customer-name">{item.customer}</div>
                    <div className="subtext">{item.phone}</div>
                  </td>

                  <td>
                    <div>{formatDate(item.date)}</div>
                    <div className="subtext">{item.time}</div>
                  </td>

                  <td>{item.service}</td>
                  <td>{item.professional}</td>
                  <td>{money(item.price)}</td>

                  <td>
                    <span className={`status ${statusClass[item.status]}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="actions">
                      {item.status === "Agendado" && (
                        <>
                          <button
                            type="button"
                            className="secondary"
                            disabled={updatingId === item.id}
                            onClick={() =>
                              changeStatus(item.id, "Em andamento")
                            }
                          >
                            Iniciar
                          </button>

                          <button
                            type="button"
                            className="secondary"
                            disabled={updatingId === item.id}
                            onClick={() =>
                              changeStatus(item.id, "Cancelado")
                            }
                          >
                            Cancelar
                          </button>

                          <button
                            type="button"
                            className="secondary"
                            disabled={updatingId === item.id}
                            onClick={() =>
                              changeStatus(item.id, "Não compareceu")
                            }
                          >
                            Não compareceu
                          </button>
                        </>
                      )}

                      {item.status === "Em andamento" && (
                        <button
                          type="button"
                          className="secondary"
                          disabled={updatingId === item.id}
                          onClick={() => setPaymentAppointment(item)}
                        >
                          Concluir
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="empty">
              <p>Nenhum agendamento encontrado.</p>
              <p className="muted">
                Tente alterar os filtros ou restaurar a demonstração.
              </p>
            </div>
          )}
        </div>
      </section>

      {paymentAppointment && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPaymentAppointment(null);
            }
          }}
        >
          <section
            className="payment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
          >
            <h2 id="payment-modal-title">Registrar pagamento</h2>

            <p className="muted">
              Confirme o recebimento para concluir este atendimento demonstrativo.
            </p>

            <div className="modal-field">
              <span className="modal-label">Cliente</span>
              <strong>{paymentAppointment.customer}</strong>
            </div>

            <div className="modal-field">
              <span className="modal-label">Serviço</span>
              <strong>{paymentAppointment.service}</strong>
            </div>

            <div className="modal-field">
              <span className="modal-label">Valor a receber</span>
              <div className="payment-value">
                {money(paymentAppointment.price)}
              </div>
            </div>

            <label className="modal-field">
              <span className="modal-label">Forma de pagamento</span>

              <select
                className="control"
                value={paymentMethod}
                onChange={(event) =>
                  setPaymentMethod(event.target.value as PaymentMethod)
                }
              >
                <option value="cash">Dinheiro</option>
                <option value="pix">Pix</option>
                <option value="debit">Cartão de débito</option>
                <option value="credit">Cartão de crédito</option>
              </select>
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setPaymentAppointment(null)}
              >
                Voltar
              </button>

              <button
                type="button"
                className="primary"
                onClick={confirmPaymentAndComplete}
              >
                Confirmar pagamento
              </button>
            </div>
          </section>
        </div>
      )}

      <p className="notice">
        ThawBlack · Ambiente de demonstração · Dados fictícios
      </p>
    </main>
  );
}
