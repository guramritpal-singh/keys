import { About, Chatbot, Contact, Footer, Header, Hero, ServiceBands, ServiceGrid, WhyUs } from './components'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <ServiceGrid />
        <WhyUs />
        <ServiceBands />
        <About />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
