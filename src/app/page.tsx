import Image from "next/image";

export default function HomePage() {
  return (
    <div className="container py-16">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Welcome to Bean & Brew
      </h1>

      {/* Featured Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {/* Espresso */}
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/coffee-1.jpg"
            alt="Espresso"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl mb-2">Espresso</h3>
          <p className="text-gray-600">PKR 350</p>
        </div>

        {/* Cappuccino */}
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/coffee-2.jpg"
            alt="Cappuccino"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl mb-2">Cappuccino</h3>
          <p className="text-gray-600">PKR 450</p>
        </div>

        {/* Latte */}
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/coffee-3.jpg"
            alt="Latte"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl mb-2">Latte</h3>
          <p className="text-gray-600">PKR 500</p>
        </div>
      </div>
    </div>
  );
}
