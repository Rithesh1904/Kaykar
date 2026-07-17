import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Camera, Router, ShieldCheck, Zap, ArrowRight, CheckCircle, Sun, MessageSquare, Map, Wrench, Headset, Code, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';
import cctvImg from '../assets/cctv.png';
import networkImg from '../assets/network.png';
import solarCctvImg from '../assets/solar-cctv.png';

const AnimatedCounter = ({ endValue, suffix = '', duration = 2.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      let animationFrameId;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        const easeOut = 1 - Math.pow(1 - progress, 4); // Smooth easing
        setCount(Math.floor(easeOut * endValue));
        
        if (progress < 1) {
          animationFrameId = window.requestAnimationFrame(step);
        }
      };
      animationFrameId = window.requestAnimationFrame(step);
      
      return () => {
        if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      };
    }
  }, [endValue, duration, isInView]);

  return (
    <h3 ref={ref}>
      {count}{suffix}
    </h3>
  );
};

const Home = () => {
  const services = [
    {
      title: "CCTV Installation & Service",
      description: "High-definition security cameras tailored for your home or business. 24/7 monitoring capabilities.",
      icon: <Camera size={36} className="service-icon" />,
      image: cctvImg,
      features: ["IP Cameras", "HD Analog", "Remote Viewing", "Maintenance"]
    },
    {
      title: "Advanced Networking",
      description: "Robust and reliable network infrastructure for seamless connectivity and business operations.",
      icon: <Router size={36} className="service-icon" />,
      image: networkImg,
      features: ["Structured Cabling", "Wi-Fi Setup", "Router Configuration", "Troubleshooting"]
    },
    {
      title: "Solar-Powered CCTV",
      description: "Eco-friendly security solutions for remote locations without power access. Fully autonomous and reliable.",
      icon: <Sun size={36} className="service-icon" />,
      image: solarCctvImg,
      features: ["Standalone Operation", "Battery Backup", "4G/5G Connectivity", "Weatherproof"]
    },
    {
      title: "Web Development",
      description: "Custom, responsive websites and web applications designed to elevate your online presence and drive business growth.",
      icon: <Code size={36} className="service-icon" />,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      features: ["Custom UI/UX", "E-Commerce", "SEO Optimization", "Web Apps"]
    },
    {
      title: "Mobile App Development",
      description: "High-performance iOS and Android applications tailored to your business needs, delivering seamless user experiences.",
      icon: <Smartphone size={36} className="service-icon" />,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
      features: ["iOS & Android", "Cross-Platform", "Intuitive Design", "App Maintenance"]
    }
  ];

  const processSteps = [
    { title: "Consultation & Quote", description: "We discuss your security needs and provide a transparent estimate.", icon: <MessageSquare size={32} /> },
    { title: "Site Survey & Planning", description: "Our experts evaluate your premises to design the optimal setup.", icon: <Map size={32} /> },
    { title: "Professional Installation", description: "Flawless and clean setup by our certified technicians.", icon: <Wrench size={32} /> },
    { title: "Ongoing Support", description: "24/7 maintenance and troubleshooting to keep you secure.", icon: <Headset size={32} /> }
  ];

  const brands = ["HIKVISION", "dahua", "CP PLUS", "TP-Link", "CISCO", "eufy", "D-Link"];


  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="surveillance-overlay"></div>
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <ShieldCheck size={18} /> Top Rated CCTV Provider in Gobi
          </motion.div>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Secure Your Space With <br/><span className="gradient-text">Next-Gen Tech</span>
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ opacity: { duration: 0.6, delay: 0.2 }, y: { duration: 0.6, delay: 0.2 } }}
          >
            Delivering cutting-edge CCTV and advanced networking solutions to keep your business and loved ones safe, connected, and thriving.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to="/contact" className="btn-primary">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats/Highlight Section */}
      <section className="stats-section">
        <motion.div 
          className="stats-container"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="stat-item">
            <AnimatedCounter endValue={10} suffix="+" />
            <p>Years Experience</p>
          </div>
          <div className="stat-item">
            <AnimatedCounter endValue={100} suffix="%" />
            <p>Client Satisfaction</p>
          </div>
          <div className="stat-item">
            <AnimatedCounter endValue={24} suffix="/7" />
            <p>Support Available</p>
          </div>
        </motion.div>
      </section>

      {/* Trusted Brands Section */}
      <section className="brands-section">
        <div className="brands-container">
          <p className="brands-title">Trusted By & Partnered With</p>
          <div className="brands-marquee">
            <div className="brands-track">
              {brands.concat(brands).map((brand, idx) => (
                <div className="brand-item" key={idx}>
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section section">
        <div className="text-center mb-8">
          <h2 className="section-title">Our Premium Services</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            We provide comprehensive security and networking solutions designed for reliability and performance.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              className="service-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="service-image-container">
                <img src={service.image} alt={service.title} className="service-image" />
                <div className="service-icon-overlay">
                  {service.icon}
                </div>
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p className="text-muted">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}><CheckCircle size={18} /> {feature}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Working Process Section */}
      <section className="process-section section">
        <div className="text-center mb-8">
          <h2 className="section-title">Our Working Process</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            A streamlined approach to getting your security system up and running with zero hassle.
          </p>
        </div>
        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <motion.div 
              className="process-step"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="step-number">{index + 1}</div>
              <div className="step-icon-container">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc text-muted">{step.description}</p>
              {index < processSteps.length - 1 && <div className="step-connector"></div>}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to upgrade your security?</h2>
          <p>Contact us today for professional installation and unmatched service quality.</p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/contact" className="btn-primary">
              <Zap size={18} /> Contact Us Now
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
