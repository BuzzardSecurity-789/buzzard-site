import React from "react";
import Image from "next/image";
export default function aboutUs() {
  return (
    <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start justify-center px-6 py-24 md:px-14 md:py-[130px]">
      <Image
        src="/images/major-sab.jpeg"
        alt=""
        height={500}
        width={500}
        className="w-full max-w-[500px] h-auto shrink-0"
      />

      <div className="text-white flex flex-col gap-5 text-base md:text-lg flex-1 min-w-0">
<<<<<<< HEAD
        <h1 className="text-extrabold text-3xl sm:text-4xl md:text-5xl text-white">Message From The CEO</h1>

        <p>
          Protecting People. Securing Assets. Building Trust. Welcome to Buzzard
          Security (Pvt.) Limited. At Buzzard Security, we understand that
          effective security is built on professional people, disciplined
          operations, constant vigilance, and a clear understanding of risk. Our
          responsibility goes beyond simply providing guards—we provide security
          solutions designed to protect people, property, events, and
          organizational interests. We provide armed and unarmed security
          personnel, event security, and executive protection services, tailored
          to the specific requirements of our clients. Every assignment begins
=======
        <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-white">Message From The CEO</h1>

        <p>
          <span className="font-extrabold">Protecting People. Securing Assets. Building Trust.</span> Welcome to Buzzard
          Security (Pvt.) Limited. At Buzzard Security, we understand that
          effective security is built on professional people, disciplined
          operations, constant vigilance, and a clear understanding of risk. Our
          responsibility goes beyond simply providing guards—we provide <span className="font-extrabold">security
          solutions</span> designed to protect people, property, events, and
          organizational interests. We provide armed and unarmed security
          personnel, event security, and executive protection services, tailored
          to the specific requirements of our clients. Every assignment begins 
>>>>>>> develop
          with understanding the environment, identifying potential risks,
          defining responsibilities, and deploying the appropriate level of
          security. Our armed and unarmed guards are deployed for residential,
          commercial, corporate, industrial, and other security requirements.
          Our operational focus includes access control, perimeter security,
          visitor management, surveillance, incident reporting, and maintaining
          a visible and professional security presence.
        </p>

        <p>
          For events and special functions, our teams focus on access
          management, crowd control, perimeter protection, emergency
          coordination, and maintaining a safe and orderly environment for
          guests and organizers. Our executive protection services are designed
          for individuals who require a higher level of personal security.
          Protection is based on advance planning, risk assessment, professional
          conduct, situational awareness, secure movement, and close
          coordination with the client and relevant stakeholders. At Buzzard
<<<<<<< HEAD
          Security, we believe that every client has unique security
          requirements. Our approach is therefore based on risk assessment,
=======
          Security, we believe that every client has <span className="font-extrabold">unique security requirements</span>. Our approach is therefore based on risk assessment,
>>>>>>> develop
          trained personnel, effective supervision, clearly defined SOPs, and
          continuous monitoring. We maintain accountability throughout our
          operations and continuously seek to improve the quality and
          reliability of our services. Security is ultimately about trust. When
          a client entrusts us with the safety of their people, property, or
          reputation, we take that responsibility seriously. Buzzard Security
          (Pvt.) Limited is committed to providing professional, dependable, and
          responsive security services—every day, at every assignment.
        </p>

        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl text-bold">Major Shuakat Ali(R)</h1>
          <h2 className="text-xl md:text-2xl text-bold">Chief Executive Officer Buzzard Security (Pvt.) Limited</h2>
        </div>
      </div>
    </div>
  );
}
