import {
  CodeBracketIcon,
  CommandLineIcon,
  StarIcon,
} from "@heroicons/react/16/solid";
import profilePicture from "../assets/MyPicture.jpg";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <div className="container px-2 md:px-0 mx-auto py-10 flex-col gap-6">
      <div className="flex flex-col lg:flex-row w-full gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="redPurpleGradient flex-3 px-8 py-10 rounded-2xl min-h-[60vh] lg:min-h-[50vh] text-white flex flex-col justify-end relative"
        >
          <div className="absolute top-6 right-6 text-purple-300 opacity-30 h-30 w-30">
            <CodeBracketIcon />
          </div>
          <div className="flex w-full justify-between">
            <div className="">
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-xl font-bold"
              >
                Hey, I'm Elvis
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-4xl sm:text-6xl font-extrabold"
              >
                A Full Stack Web Developer
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                className="text-sm mt-4 max-w-[400px]"
              >
                I specialize in building modern, responsive, and scalable web
                applications with the MERN stack. I bring ideas and designs to
                life through clean code, reliable backends, and smooth user
                experiences.
              </motion.p>
              <div className="flex my-4 md:hidden">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  viewport={{ once: true }}
                  className="bg-white text-red-800 px-2 min-w-[160px] cursor-pointer text-lg font-extrabold py-1 rounded-full flex justify-center items-center"
                >
                  <p>CONTACT ME</p>
                </motion.div>
              </div>
            </div>
            <div className="hidden md:flex flex-col justify-end items-end">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                viewport={{ once: true }}
                className="bg-white text-red-800 px-2 min-w-[160px] cursor-pointer text-lg font-extrabold py-1 rounded-full flex justify-center items-center"
              >
                <p>CONTACT ME</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="flex-2 text-white bg-[#602f8c] overflow-hidden flex justify-center items-center rounded-2xl min-h-[50vh] max-h-[50vh]"
        >
          <img src={profilePicture} alt="" />
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        viewport={{ once: true }}
      >
        <div className="flex gap-4 justify-center  mt-6 flex-wrap">
          {[
            "JavaScript",
            "TypeScript",
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "Git",
            "GitHub",
            "RESTful APIs",
          ].map((tech) => (
            <div
              key={tech}
              className="bg-[#800080] text-white px-4 py-2 rounded-full text-lg font-semibold"
            >
              {tech}
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="w-full relative bg-purple-900 border-purple-600 border  rounded-2xl mt-10 min-h-[50vh] px-8 py-10 flex gap-4 text-white flex-col justify-between"
      >
        <div className="absolute top-6 right-6 text-purple-300 opacity-30 h-30 w-30">
          <CommandLineIcon />
        </div>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold"
        >
          About Me
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
          className="md:max-w-[60%] text-xl sm:text-2xl text-gray-200"
        >
          I’m a full stack web developer with experience working across both
          frontend and backend, also having experience with modern web
          technologies. I love creating efficient, scalable solutions and
          learning new technologies. I excel at :
        </motion.p>
        <ul>
          {[
            "Turning designs into fully functional web apps",
            "Writing clean, maintainable, and scalable code",
            "Building REST APIs and handling databases",
            "Ensuring apps are responsive, secure, and performant",
          ].map((point, index) => {
            return (
              <motion.li
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                viewport={{ once: true }}
                key={index}
                className="flex gap-2 items-center text-md sm:text-lg font-semibold"
              >
                <StarIcon className="h-4 w-4 text-yellow-500" />
                {point}
              </motion.li>
            );
          })}
        </ul>
        <div>
          <div className="justify-self-end text-end gap-2 mt-6 flex flex-col">
            <p className="sm:text-2xl text-xl font-extrabold">Let's Connect!</p>
            <div className="flex gap-2 flex-wrap justify-end">
              {[
                {
                  name: "LinkedIn",
                  url: "https://www.linkedin.com/in/elvis-ologeh-73bb0336a/",
                },
                { name: "GitHub", url: "https://github.com/ElvistheDuke" },
                { name: "Twitter", url: "https://x.com/cerentcodes" },
                { name: "Email", url: "mailto:ologehelvis@gmail.com" },
              ].map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-500 hover:bg-purple-600 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-semibold"
                >
                  {platform.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default HeroSection;
