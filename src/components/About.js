import AboutImg from "../assets/about.png";
import Education from "../assets/education.png";
import Skills from "../assets/skills.png";
import Certification from "../assets/certificate.png";
import Experience from "../assets/experience.png";

export default function About() {
  const config = {
    line1:
      "Hey! I am Elumalai, a self-driven and passionate programmer with a keen interest in software development.",
    line2:
      "I enjoy building scalable web applications and solving real-world problems through programming.",
    line3:
      "I have hands-on experience in developing modern web applications using the MERN stack.",
  };

  return (
    <>
      {/* About Me */}
      <section
        className="flex flex-col md:flex-row bg-secondary px-5"
        id="about"
      >
        <div className="py-5 md:w-1/2">
          <img src={AboutImg} alt="About Me" />
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="flex flex-col justify-center text-white">
            <h1 className="text-4xl border-b-4 border-primary mb-5 w-[170px] font-bold">
              About Me
            </h1>
            <p className="pb-5">{config.line1}</p>
            <p className="pb-5">{config.line2}</p>
            <p className="pb-5">{config.line3}</p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="flex flex-col md:flex-row bg-secondary px-5">
        <div className="py-5 md:w-1/2">
          <img src={Education} alt="Education" />
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="flex flex-col justify-center text-white">
            <h1 className="text-4xl border-b-4 border-primary mb-5 font-bold">
              Education & Training
            </h1>
            <p className="pb-5">
              B.Sc Mathematics - A.M. Jain College, Meenambakkam, Chennai (2021)
            </p>
            <p className="pb-5">
              HSC - Government Higher Secondary School, Anakaputhur, Chennai
              (2012)
            </p>
            <p className="pb-5">
              SSLC - Amarar K. Rathina Sababathi Boys Higher Secondary School,
              Kandachipuram, Villupuram (2010)
            </p>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section
        className="flex flex-col md:flex-row bg-secondary px-5 items-center"
        id="experience"
      >
        <div className="py-5 md:w-1/2 flex justify-center items-center">
          <img
            src={Experience}
            alt="Work Experience"
            className="w-full max-w-lg h-auto object-contain"
          />
        </div>

        <div className="md:w-1/2 flex justify-center py-5">
          <div className="flex flex-col justify-center text-white w-full max-w-xl">
            <h1 className="text-4xl border-b-4 border-primary mb-5 font-bold w-fit">
              Work Experience
            </h1>

            <h2 className="text-xl font-bold pb-2">Software Developer</h2>

            <p className="pb-2">Basis Cloud Solutions Private Limited</p>

            <p className="pb-4 text-primary">
              1.4 Years of Experience | Present
            </p>

            <h3 className="text-xl font-semibold pb-3">
              Project: Symphony - Background Job Monitoring (BGM)
            </h3>

            <ul className="list-disc pl-5 space-y-3 pb-5">
              <li>
                Develop and enhance enterprise web application features using
                React.js, JavaScript and React Bootstrap.
              </li>
              <li>
                Build reusable UI components and manage application state using
                React Hooks and Redux Toolkit.
              </li>
              <li>
                Integrate REST APIs and handle asynchronous operations using
                Axios.
              </li>
              <li>
                Contribute to Scheduled Job, Event History, Event List, Node
                Queue and Template Management modules.
              </li>
              <li>
                Implement search, filtering, pagination and navigation
                enhancements while debugging and resolving application issues.
              </li>
              <li>
                Work with Node.js, Express.js and MongoDB on backend and
                integration-related functionality.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="bg-secondary px-5 py-10 text-white">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl border-b-4 border-primary mb-5 w-fit font-bold">
            Project Highlights
          </h1>

          <p className="leading-7">
            Contributed to background job scheduling and monitoring, SAP
            integration-related features, Event History, Template Management and
            workflow enhancements within the Symphony Background Job Monitoring
            platform.
          </p>
        </div>
      </section>

      {/* Certification */}
      <section className="flex flex-col md:flex-row bg-secondary px-5">
        <div className="py-5 md:w-1/2">
          <img src={Certification} alt="Certification" />
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="flex flex-col justify-center text-white">
            <h1 className="text-4xl border-b-4 border-primary mb-5 font-bold">
              Certification
            </h1>
            <p className="pb-5">
              Zen Full Stack Developer Certification, GUVI, IIT Madras (2023)
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="flex flex-col md:flex-row bg-secondary px-5">
        <div className="py-5 md:w-1/2">
          <img src={Skills} alt="Skills" />
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="flex flex-col justify-center text-white">
            <h1 className="text-4xl border-b-4 border-primary mb-5 font-bold">
              Skills & Expertise
            </h1>
            <p className="pb-5">
              JavaScript, HTML, CSS, React.js, Node.js, Express.js and MongoDB.
            </p>
            <p className="pb-5">
              React Hooks, Redux Toolkit and React Bootstrap.
            </p>
            <p className="pb-5">Git, GitHub and RESTful API integration.</p>
            <p className="pb-5">
              Problem-solving, debugging and application development.
            </p>
            <p className="pb-5">Effective communication and teamwork.</p>
          </div>
        </div>
      </section>
    </>
  );
}
