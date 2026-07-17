import './SecurityBackground.css';
import backgroundVideo from '../assets/background.mp4';

const SecurityBackground = () => {
  return (
    <>
      <div className="security-bg-container">
        <div className="cctv-image-container">
          <video 
            src={backgroundVideo} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="cctv-animated-image" 
          />
        </div>
        <div className="surveillance-overlay"></div>
      </div>
    </>
  );
};

export default SecurityBackground;
