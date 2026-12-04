import Image from "next/image";

export default function Register() {
  return (
    <section className="min-h-screen bg-surface flex flex-col items-center justify-center py-section px-4">
      <div className="theme-card max-w-3xl w-full p-6 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-primary mb-4">
          Global English Language & Computer Academy, Bannu
        </h1>
        <p className="text-body mb-6 text-base md:text-lg">
          Alhamdulillah! Our academy is now{" "}
          <span className="font-semibold text-green-600">officially approved</span> by the{" "}
          <span className="font-semibold text-primary">
            Skill Development Council (SDC) Peshawar
          </span>
         
        </p>

     
        <p className="text-body text-sm mb-8">
          <strong>Validity:</strong> Approved till 31-12-2026
        </p>

        <div className="relative w-full h-auto flex justify-center">
          <Image
            src="/images/register.jpeg" // Replace this with the actual image path
            alt="SDC Approval Letter - Global English Language & Computer Academy Bannu"
            width={600}
            height={850}
            className="rounded-xl shadow-md border"
          />
        </div>

        <p className="mt-6 text-body text-sm italic">
          Verified by Skill Development Council Peshawar under National Training Ordinance 1980 (Amended 2002)
        </p>
      </div>
    </section>
  );
}
