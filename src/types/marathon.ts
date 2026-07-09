export type Continent = 'Europe' | 'Asia' | 'America' | 'Africa' | 'Oceania'

export type Marathon = {
  id: string
  continent: Continent
  name: string
  city: string
  country: string
  date: string
  visaNote: string
  imageUrl: string
  officialUrl: string
}

export type Reminder = {
  marathonId: string
  marathonName: string
  email: string
  reminderDate: string
  createdAt: string
}
