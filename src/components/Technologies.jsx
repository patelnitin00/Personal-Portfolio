{/*import {RiReactjsLine} from "react-icons/ri"
import {TbBrandNextjs} from "react-icons/tb"
import {SiMongodb} from "react-icons/si"
import {DiRedis} from "react-icons/di"
import {FaNodeJs} from "react-icons/fa"
import {BiLogoPostgresql} from "react-icons/bi"

import { TbBrandCSharp } from "react-icons/tb";

import { SiDotnet } from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";

import { TbBrandKotlin } from "react-icons/tb";
import { SiKotlin } from "react-icons/si";


import { SiSwift } from "react-icons/si";
import { SiTailwindcss } from "react-icons/si";

import { DiMsqlServer } from "react-icons/di";
import { SiMysql } from "react-icons/si";

import { RiFirebaseFill } from "react-icons/ri";


import { SiPostman } from "react-icons/si";
import { SiSwagger } from "react-icons/si";
import { SiRabbitmq } from "react-icons/si";
import { SiKeycloak } from "react-icons/si";

import { FaStripe } from "react-icons/fa6";
import { SiJira } from "react-icons/si";
import { SiOllama } from "react-icons/si";

import { FaGithub } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";

import { VscAzure } from "react-icons/vsc";

import { BiLogoVisualStudio } from "react-icons/bi";
import { SiJetbrains } from "react-icons/si";
import { SiEclipseide } from "react-icons/si";
import { SiAndroidstudio } from "react-icons/si";
import { SiXcode } from "react-icons/si";









import {animate, motion} from "framer-motion"


const iconVariants = (duration) => ({
    initial: {y: -10},
    animate: {
        y: [10, -10],
        transition: {
            duration: duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse",
        }
    }
})


const Technologies = () => {
  return (
    <div className="pb-24">
        <motion.h2 
        whileInView={{ opacity: 1, y: 0 }}
        initial={{opacity: 1, y: -100}}
        transition={{duration: 1.5}}
        className="my-20 text-center text-4xl">Technologies
        </motion.h2>

        <motion.div 
        whileInView={{opacity: 1, x:0}}
        initial={{opacity: 0, x: -100}}
        transition={{duration: 1.5}}
        className="flex flex-wrap items-center justify-center gap-4"> 
            <motion.div
            initial="initial"
            animate="animate"
            variants={iconVariants(2.5)}
            className="flex flex-col items-center">
                <RiReactjsLine className="text-7xl text-cyan-400"/>
                <span 
                className="rounded bg-stone-900 px-3 py-1 
                                text-sm font-medium text-stone-300">
                    React
                 </span>
            </motion.div>
        </motion.div>
    </div>
  )
}

export default Technologies*/}


import { TbBrandCSharp } from "react-icons/tb";
import { SiDotnet } from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { RiReactjsLine } from "react-icons/ri";
import {FaNodeJs} from "react-icons/fa"
import { TbBrandNextjs } from "react-icons/tb";
import { SiTailwindcss } from "react-icons/si";


import { SiKotlin } from "react-icons/si";
import { TbBrandKotlin } from "react-icons/tb";
import { SiSwift } from "react-icons/si";


import {BiLogoPostgresql} from "react-icons/bi"
import { DiMsqlServer } from "react-icons/di";
import { SiMysql } from "react-icons/si";
import { RiFirebaseFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import {DiRedis} from "react-icons/di"

import { SiPostman } from "react-icons/si";
import { SiSwagger } from "react-icons/si";

import { SiRabbitmq } from "react-icons/si";
import { SiKeycloak } from "react-icons/si";

import { FaStripe } from "react-icons/fa6";
import { SiOllama } from "react-icons/si";

import { FaGithub } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";

import { VscAzure } from "react-icons/vsc";
import { SiDocker } from "react-icons/si";


import { BiLogoVisualStudio } from "react-icons/bi";
import { SiJetbrains } from "react-icons/si";
import { SiEclipseide } from "react-icons/si";
import { SiAndroidstudio } from "react-icons/si";
import { SiXcode } from "react-icons/si";
import { SiJira } from "react-icons/si";


import { motion } from "framer-motion";

const floatVariants = (duration) => ({
  animate: {
    y: [0, -4, 0], // smooth float
    transition: {
      duration,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
});

const TechItem = ({ icon: Icon, label, color, duration }) => (
  <div className="flex flex-col items-center gap-3"> 

    <motion.div variants={floatVariants(duration)} animate="animate">
      <Icon className={`text-6xl ${color}`} />
    </motion.div>

    <span className="rounded bg-stone-900 px-3 py-1 text-sm font-medium tracking-medium text-stone-300">
      {label}
    </span>
  </div>
);

const Technologies = () => {
  return (
    <div className="pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        My Technology Stack
      </motion.h2>

      <motion.div 
       whileInView={{opacity: 1, x:0}}
       initial={{opacity: 0, x: -300}}
       transition={{duration: 2}}
      className="flex flex-wrap items-center justify-center gap-10">
        <TechItem icon={TbBrandCSharp} label="C#" color="text-blue-800" duration={2.5} />
        <TechItem icon={SiDotnet} label="ASP.NET" color="text-purple-700" duration={3} />
        <TechItem icon={FaJava} label="Java" color="text-red-500" duration={4} />
        <TechItem icon={SiJavascript} label="JavaScript" color="text-yellow-500" duration={2.5} />
        <TechItem icon={RiReactjsLine} label="React" color="text-cyan-400" duration={5.5} />
        <TechItem icon={FaNodeJs} label="Node.js" color="text-green-500" duration={4} />
        <TechItem icon={SiTailwindcss} label="TailwindCSS" color="text-sky-500" duration={3.5} />
        
        
        <TechItem icon={BiLogoPostgresql} label="PostgreSQL" color="text-blue-600" duration={5} />
        <TechItem icon={DiMsqlServer} label="MS SQL Server" color="text-red-600" duration={2.5} />
        <TechItem icon={SiMysql} label="MySQL" color="blue-500" duration={4} />
        <TechItem icon={SiMongodb} label="MongoDB" color="text-green-600" duration={3} />
        <TechItem icon={RiFirebaseFill} label="Firebase" color="text-orange-400" duration={4.5} />
        <TechItem icon={DiRedis} label="Redis" color="text-red-600" duration={5.5} />
        
        <TechItem icon={SiPostman} label="Postman" color="text-orange-600" duration={3.5} />
        <TechItem icon={SiSwagger} label="Swagger" color="text-teal-500" duration={5} />
        
        <TechItem icon={SiRabbitmq} label="RabbitMQ" color="text-orange-500" duration={2.5} />
        <TechItem icon={SiKeycloak} label="Keycloak" color="text-cyan-500" duration={3.5} />
        <TechItem icon={SiOllama} label="Ollama" color="text-white-900" duration={4.5} />
        
        <TechItem icon={FaGitAlt} label="Git" color="text-orange-700" duration={3} />
        <TechItem icon={FaGithub} label="GitHub" color="text-white" duration={5.5} />

        <TechItem icon={VscAzure} label="Azure" color="text-blue-400" duration={3.5} />
        <TechItem icon={SiDocker} label="Docker" color="text-blue-800" duration={5} />
      </motion.div>
    </div>
  );
};

export default Technologies;


