import { EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/16/solid";
import { motion } from "framer-motion";

function ContactSection() {
  return (
    <div className="container mx-auto text-white bg-opacity-25 rounded-2xl flex flex-col lg:flex-row gap-10 lg:gap-0 p-2 lg:p-10 my-8">
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="flex-1 pl-6 lg:pr-6 flex flex-col "
      >
        <p className="text-xl font-bold">Get In Touch</p>
        <p className="text-4xl font-extrabold my-2">
          Let's build something great together!
        </p>
        <p className="text-lg opacity-80">
          I'm currently open to new opportunities and collaborations. Whether
          you have a project in mind or just want to say hello, feel free to
          reach out. I look forward to connecting with you!
        </p>
        <div className="flex items-center gap-2 mt-8 text-lg">
          <EnvelopeIcon className="h-6 w-6 inline-block mt-1 text-green-500" />
          <p>ologehelvis@gmail.com</p>
        </div>
        <div className="flex items-center gap-2 mt-3 text-lg">
          <PhoneIcon className="h-6 w-6 inline-block mt-1 text-blue-500" />
          <p>09078599647</p>
        </div>
        <div className="flex items-center gap-2 mt-3 text-lg">
          <MapPinIcon className="h-6 w-6 inline-block mt-1 text-red-500" />
          <p>Available Worldwide</p>
        </div>
      </motion.div>
      <motion.form
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="flex-1 bg-purple-900 border-purple-600 border rounded-2xl p-6 flex flex-col gap-4"
      >
        <div>
          <p className="text-xl font-extrabold">Send Message</p>
          <div className="flex flex-col gap-4 mt-4">
            <input
              className="bg-purple-600 py-2 px-4 rounded-lg outline-none text-lg border border-transparent focus:border-purple-400 transition"
              type="text"
              placeholder="Your Name"
            />
            <input
              className="bg-purple-600 py-2 px-4 rounded-lg outline-none text-lg border border-transparent focus:border-purple-400 transition"
              type="email"
              placeholder="Your Email"
            />
            <input
              className="bg-purple-600 py-2 px-4 rounded-lg outline-none text-lg border border-transparent focus:border-purple-400 transition"
              type="text"
              placeholder="Subject"
            />
            <textarea
              className="bg-purple-600 py-2 px-4 rounded-lg outline-none text-lg border border-transparent focus:border-purple-400 transition"
              placeholder="Your Message"
              rows={5}
            />
            <button
              className="bg-purple-400 p-3 rounded-lg text-lg font-bold cursor-pointer hover:bg-purple-500 transition"
              type="submit"
            >
              Send Message
            </button>
          </div>
        </div>
      </motion.form>
    </div>
  );
}

export default ContactSection;
