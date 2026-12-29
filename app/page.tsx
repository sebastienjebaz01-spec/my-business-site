import BookingForm from "./BookingForm";

const clinic = {
  name: "Clinique",
  phone: "+91 00000 00000",
  address: "Your street, your city",
};

const services = [
  ["General consultation", "Fever, cough, aches and everyday health concerns."],
  ["Health check-ups", "Blood pressure, sugar and routine screening."],
  ["Follow-up visits", "Review your progress and medicines with the doctor."],
];

const hours = [
  ["Monday to Saturday", "9 am to 1 pm, 5 pm to 8 pm"],
  ["Sunday", "Closed"],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <header className="bg-teal-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-8">
          <p className="text-xl font-semibold">{clinic.name}</p>
          <h1 className="mt-12 max-w-xl text-4xl font-bold sm:text-5xl">
            See a doctor close to home
          </h1>
          <p className="mt-4 max-w-md text-teal-100">
            Book your visit and spend less time waiting.
          </p>
          <a href="#contact" className="mt-8 mb-6 inline-block rounded-md bg-white px-6 py-3 font-semibold text-teal-900">
            Book a visit
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6">
        <section className="py-12">
          <h2 className="text-2xl font-bold text-teal-900">Services</h2>
          {services.map(([title, text]) => (
            <div key={title} className="border-b border-slate-200 py-4">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-slate-600">{text}</p>
            </div>
          ))}
        </section>

        <section className="rounded-lg bg-teal-50 p-6">
          <h2 className="text-2xl font-bold text-teal-900">Opening hours</h2>
          {hours.map(([day, time]) => (
            <p key={day} className="mt-3 flex flex-wrap justify-between gap-2">
              <span className="font-semibold">{day}</span>
              <span>{time}</span>
            </p>
          ))}
        </section>

        <section id="contact" className="py-12">
          <h2 className="text-2xl font-bold text-teal-900">Contact us</h2>
          <p className="mt-3">{clinic.address}</p>
          <a href={`tel:${clinic.phone.replace(/ /g, "")}`} className="mt-2 inline-block text-lg font-semibold text-teal-700 underline">
            Call {clinic.phone}
          </a>
          <BookingForm />
        </section>
      </div>
    </main>
  );
}
