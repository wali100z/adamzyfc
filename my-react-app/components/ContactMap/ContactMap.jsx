export function ContactMap() {
  return (
    <div className="w-full h-[220px] bg-gray-200 rounded-lg overflow-hidden">
      <iframe
        title="Klubben Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2249.773064845476!2d12.568337615968447!3d55.67610598052448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4652533c5c803d23%3A0x4dd7edde69467b43!2sNyhavn%2C%20K%C3%B8benhavn!5e0!3m2!1sen!2sdk!4v1637244516789!5m2!1sen!2sdk"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
