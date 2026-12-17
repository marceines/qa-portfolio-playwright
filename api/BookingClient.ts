import { APIRequestContext, expect } from '@playwright/test'

export interface Booking {
  firstname: string
  lastname: string
  totalprice: number
  depositpaid: boolean
  bookingdates: { checkin: string; checkout: string }
  additionalneeds?: string
}

// A booking for "First Last" between two dates, at the default price of 120.
export const bookingFor = (name: string, checkin = '2026-12-01', checkout = '2026-12-05'): Booking => {
  const [firstname, ...rest] = name.split(' ')
  return {
    firstname,
    lastname: rest.join(' '),
    totalprice: 120,
    depositpaid: true,
    bookingdates: { checkin, checkout },
    additionalneeds: 'Breakfast'
  }
}

// The Restful Booker booking API. It remembers the bookings it creates, so a test can delete them when it ends.
export class BookingClient {
  private token?: string
  private readonly created = new Set<number>()

  constructor(private readonly request: APIRequestContext) {}

  async create(booking: Booking) {
    const response = await this.request.post('/booking', { data: booking })
    if (response.ok()) this.created.add((await response.json()).bookingid)
    return response
  }

  get(id: number) {
    return this.request.get(`/booking/${id}`)
  }

  async update(id: number, booking: Booking, { withToken }: { withToken: boolean }) {
    const headers = withToken ? await this.auth() : {}
    return this.request.put(`/booking/${id}`, { data: booking, headers })
  }

  async remove(id: number) {
    const response = await this.request.delete(`/booking/${id}`, { headers: await this.auth() })
    // Restful Booker answers 201 to a successful delete.
    if (response.status() === 201) this.created.delete(id)
    return response
  }

  // Deletes what the test created and did not delete itself. A failed delete fails the test, so nothing is left behind.
  async deleteCreated() {
    for (const id of [...this.created]) {
      expect((await this.remove(id)).status(), `deleting booking ${id}`).toBe(201)
    }
  }

  // Restful Booker takes the token as a cookie. Its demo account is public; set BOOKER_USER and BOOKER_PASSWORD to use another.
  private async auth() {
    if (!this.token) {
      const response = await this.request.post('/auth', {
        data: { username: process.env.BOOKER_USER ?? 'admin', password: process.env.BOOKER_PASSWORD ?? 'password123' }
      })
      const body = await response.json()
      expect(body.token, 'the token from /auth').toBeTruthy()
      this.token = body.token
    }
    return { Cookie: `token=${this.token}` }
  }
}
