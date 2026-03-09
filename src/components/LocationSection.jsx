export default function LocationSection() {
  return (
    <section id="location" className="bg-neutral-950 text-white py-16 px-4 text-center">
      <h3 className="text-3xl font-bold mb-2">Dove siamo</h3>
      <p className="mb-12 text-lg text-neutral-200">
          Str. Del Recioto 11, Negrar di Valpolicella (VR)
        </p>

      <div className="max-w-4xl mx-auto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d357783.4993237088!2d10.660659032812493!3d45.52651099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4781e34339df4c89%3A0x76a0194f64cc77ba!2sPizzeria%20Doppio%20Zero!5e0!3m2!1sit!2sit!4v1771719471873!5m2!1sit!2sit" 
          className="w-full h-80 rounded-2xl border"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}