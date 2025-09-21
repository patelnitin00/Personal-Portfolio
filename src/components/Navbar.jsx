import {FaGithub, FaLinkedin} from "react-icons/fa"
import logo from "../assets/logo.png"
import {motion} from "framer-motion"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6">
        <div className="flex flex-shrink items-center">
            <a href="/" aria-label="Home">
                <motion.img
                initial={{y: -100, opacity: 0}}
                animate={{y: 0, opacity: 1}}
                transition={{duration: 1, delay: 1.75}}
                src={logo} className="mx-2" width={50} height={33}/>
            </a>
        </div>
        
        <div className="m-8 flex items-center justify-center 
        gap-4 text-2xl">
            <motion.a 
            initial={{y: -100, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{duration: 1, delay: 1.9}}
            href="https://www.linkedin.com" target="_blank" 
            rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
            </motion.a>
            <motion.a 
            initial={{y: -100, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{duration: 1, delay: 2}}
            href="https://www.github.com" target="_blank" 
            rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
            </motion.a>
        </div>
    </nav>
  )
}

export default Navbar