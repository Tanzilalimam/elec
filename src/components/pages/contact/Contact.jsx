
import { useState } from "react";
import { Link } from "react-router-dom";

const Contact = function () {
  const [zoom, setZoom] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section className="my-12 md:my-16">
      <div className="container px-4">

        
{/* ================= GOOGLE MAP SECTION ================= */}
<div className="relative h-65 overflow-hidden rounded-xl bg-white1 md:h-77.5">

  <iframe
    src="https://www.google.com/maps?q=Hoboken,+NJ,+USA&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="absolute inset-0"
    title="E-Shop Location"
  />

  <div className="absolute left-3 top-3 flex w-61.25 items-center justify-between gap-3 rounded-xl bg-white p-3.5 shadow-md md:w-[320px] md:p-4">

    <div>
      <h3 className="font-pops text-sm font-bold text-black1">
        E-Shop Headquarter
      </h3>

      <p className="mt-2 font-monts text-[11px] leading-relaxed text-gray-500">
        Hoboken, NJ, USA
      </p>

      <a
        href="https://www.google.com/maps/place/Hoboken,+NJ,+USA/@40.7447182,-74.0496602,14z/data=!3m1!4b1"
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-block font-monts text-[10px] text-orange1 hover:underline"
      >
        View on Google Maps
      </a>
    </div>

  </div>

</div>



        {/* ================= BREADCRUMB ================= */}
        <div className="my-8 flex items-center gap-3 font-monts text-[11px]">
          <Link
            to="/"
            className="text-gray-500 transition hover:text-orange1"
          >
            Home
          </Link>

          <span className="text-gray-400">|</span>

          <span className="font-semibold text-black1">
            Contact
          </span>
        </div>


        {/* ================= CONTACT CONTENT ================= */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10">

          {/* Contact form */}
          <div>

            <h2 className="font-pops text-2xl font-bold text-black1">
              Contact Us
            </h2>

            <p className="mt-2 font-monts text-xs leading-relaxed text-gray-600 md:text-sm">
              Have any questions for us? Don't hesitate to contact us.
            </p>

            <form
              onSubmit={handleSubmit}
              onChange={() => setSubmitted(false)}
              className="mt-7 space-y-4"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-pops text-xs font-semibold text-black1"
                >
                  Name <span className="text-orange1">*</span>
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Amelia Robert Watson"
                  required
                  className="h-10.75 w-full rounded-md border border-gray-300 px-4 font-monts text-xs text-black1 outline-none transition focus:border-orange1"
                />
              </div>


              {/* Phone and Email */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block font-pops text-xs font-semibold text-black1"
                  >
                    Phone Number
                  </label>

                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+123 456 7890"
                    className="h-10.75 w-full rounded-md border border-gray-300 px-4 font-monts text-xs outline-none transition focus:border-orange1"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-pops text-xs font-semibold text-black1"
                  >
                    Email Address <span className="text-orange1">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="amelia.watson@eshop.com"
                    required
                    className="h-10.75 w-full rounded-md border border-gray-300 px-4 font-monts text-xs outline-none transition focus:border-orange1"
                  />
                </div>

              </div>


              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-pops text-xs font-semibold text-black1"
                >
                  Message <span className="text-orange1">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Enter your message ..."
                  required
                  className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 font-monts text-xs outline-none transition focus:border-orange1"
                />
              </div>


              {/* Submit */}
              <button
                type="submit"
                className="rounded-md bg-orange1 px-6 py-3 font-pops text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#e84e3b]"
              >
                Submit
              </button>

              {submitted && (
                <p
                  role="status"
                  className="font-monts text-xs font-medium text-green-600"
                >
                  Your message has been submitted successfully!
                </p>
              )}

            </form>
          </div>


          {/* Contact information */}
          <div className="rounded-2xl bg-[#f5f5f5] p-6 md:p-7">

            <h3 className="font-pops text-base font-bold text-black1">
              Let's Keep in Touch!
            </h3>

            <p className="mt-2 font-monts text-xs leading-relaxed text-gray-500 md:text-sm">
              We would love to hear from you. Contact us for
              any inquiries you might have for us.
            </p>


            {/* Contact details */}
            <div className="mt-6 space-y-3">

              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 font-pops text-[11px] font-semibold text-black1 transition hover:text-orange1"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.19 2.45.56 3.57a1 1 0 01-.25 1.02z" />
                </svg>
                +1 (555) 123-4567
              </a>

              <a
                href="mailto:information@eshop.com"
                className="flex items-center gap-3 font-pops text-[11px] font-semibold text-black1 transition hover:text-orange1"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5z" />
                </svg>
                information@eshop.com
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=123+Main+Street+Anytown+USA"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 font-pops text-[11px] font-semibold leading-relaxed text-black1 transition hover:text-orange1"
              >
                <svg className="mt-0.5 h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
                </svg>
                123 Main Street, Suite 105, Anytown USA
              </a>

            </div>


            {/* Opening hours */}
            <div className="mt-8">

              <h4 className="inline-block border-b-2 border-orange1 pb-1 font-pops text-sm font-bold text-black1">
                Opening Hours
              </h4>

              <div className="mt-4 space-y-2 font-monts text-[10px] text-gray-600">

                <p>
                  <span className="mr-2 font-bold text-black1">
                    MON to FRI:
                  </span>
                  08:00 AM - 04:00 PM
                </p>

                <p>
                  <span className="mr-2 font-bold text-black1">
                    SAT to SUN:
                  </span>
                  09:00 AM - 03:00 PM
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* ================= PROMOTIONAL BANNER ================= */}
        <div className="mt-12 flex min-h-67.5 items-center rounded-2xl bg-[#f5f5f5] px-7 py-12 md:mt-16 md:px-14">

          <div className="max-w-97.5">

            <h2 className="font-pops text-xl font-bold leading-tight text-black1 md:text-2xl">
              Get Up-to-Date
              <br />
              Gadget Technology
            </h2>

            <p className="mt-4 font-monts text-xs leading-relaxed text-gray-600 md:text-sm">
              Browse our wide selection of electronics and
              find the perfect promo for you from newsletter.
            </p>

            <Link
              to="/product"
              className="mt-6 inline-flex rounded-md bg-orange1 px-6 py-3 font-pops text-xs font-semibold text-white transition hover:-translate-y-1 hover:bg-[#e84e3b]"
            >
              Shop Now
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
